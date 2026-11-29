<?php
// Automatic, one-time database upgrades. Runs on the first request after new files are uploaded.
// Before changing anything it writes a full SQL backup into api/uploads/ (web access is blocked there).
declare(strict_types=1);

const SCHEMA_VERSION = 2;

function column_exists(string $table, string $col): bool {
    return (bool)val('SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?', [$table, $col]);
}

function run_migrations(): void {
    $v = (int)setting('schema_version', '1');
    if ($v >= SCHEMA_VERSION) return;
    // only one request may upgrade; others wait up to 30 s
    if ((int)val("SELECT GET_LOCK('zahh_migrate', 30)") !== 1) throw new ApiError('The portal is upgrading. Please refresh in a moment.', 503);
    try {
        $v = (int)val("SELECT v FROM settings WHERE k = 'schema_version'") ?: 1;
        if ($v >= SCHEMA_VERSION) return;
        require_once __DIR__ . '/backup.php';
        $dir = __DIR__ . '/../uploads';
        if (!is_dir($dir)) mkdir($dir, 0755, true);
        $file = $dir . '/backup-before-upgrade-v' . $v . '-to-v' . SCHEMA_VERSION . '-' . date('Y-m-d-His') . '.sql';
        if (@file_put_contents($file, build_backup_sql()) === false) {
            throw new ApiError('Upgrade stopped: could not save a safety backup in api/uploads. Check folder permissions.', 503);
        }
        if ($v < 2) migrate_to_v2();
        set_setting('schema_version', (string)SCHEMA_VERSION);
        insert('audit_logs', ['user_name' => 'system', 'action' => 'upgrade', 'entity' => 'database', 'details' => json_encode(['from' => $v, 'to' => SCHEMA_VERSION, 'backup' => basename($file)])]);
    } finally {
        q("SELECT RELEASE_LOCK('zahh_migrate')");
    }
}

/** v2: products are sold in pets (cartons) or loose bottles. Stock is counted in bottles.
 *  Old quantities were entered as pets, so they are kept and converted to bottles for stock only. */
function migrate_to_v2(): void {
    // 1. new columns (structure changes cannot be rolled back, so each is checked first)
    if (!column_exists('bottle_types', 'pack_size')) q("ALTER TABLE bottle_types ADD COLUMN pack_size INT NOT NULL DEFAULT 1 AFTER size_label");
    if (!column_exists('bottle_types', 'bottle_price')) q("ALTER TABLE bottle_types ADD COLUMN bottle_price DECIMAL(12,2) NOT NULL DEFAULT 0 AFTER default_price");
    if (!column_exists('sale_items', 'unit')) q("ALTER TABLE sale_items ADD COLUMN unit ENUM('pet','bottle','item') NOT NULL DEFAULT 'pet' AFTER description");
    if (!column_exists('sale_items', 'pack_size')) q("ALTER TABLE sale_items ADD COLUMN pack_size INT NOT NULL DEFAULT 1 AFTER unit");
    if (!column_exists('sale_items', 'bottles')) q("ALTER TABLE sale_items ADD COLUMN bottles INT NOT NULL DEFAULT 0 AFTER qty");
    if (!column_exists('purchases', 'unit')) q("ALTER TABLE purchases ADD COLUMN unit ENUM('pet','bottle') NOT NULL DEFAULT 'pet' AFTER stock_state");
    if (!column_exists('orders', 'unit')) q("ALTER TABLE orders ADD COLUMN unit ENUM('pet','bottle') NOT NULL DEFAULT 'pet' AFTER qty");

    // 2. data (all or nothing)
    tx(function () {
        // pet size from the product name/size: 500 ml → 12 bottles, 1.5 L → 6 bottles (editable in Settings)
        foreach (all('SELECT id, name, size_label, default_price, pack_size FROM bottle_types') as $t) {
            $label = strtolower($t['name'] . ' ' . $t['size_label']);
            $pack = (int)$t['pack_size'];
            if ($pack <= 1) {
                if (preg_match('/\b500\s*(ml|m\.l)?\b|half\s*lit/', $label)) $pack = 12;
                elseif (preg_match('/1[.,]5\s*(l|lit|ltr)?|1\s*½/', $label)) $pack = 6;
                else $pack = 1;
            }
            $bottlePrice = $pack > 1 ? round((float)$t['default_price'] / $pack, 2) : (float)$t['default_price'];
            q('UPDATE bottle_types SET pack_size = ?, bottle_price = IF(bottle_price > 0, bottle_price, ?), returnable = 0 WHERE id = ?', [$pack, $bottlePrice, $t['id']]);
        }
        // sale lines: old quantities were pets
        q("UPDATE sale_items si LEFT JOIN bottle_types bt ON bt.id = si.bottle_type_id
           SET si.unit = IF(si.bottle_type_id IS NULL, 'item', 'pet'),
               si.pack_size = IF(si.bottle_type_id IS NULL, 1, bt.pack_size),
               si.bottles = si.qty * IF(si.bottle_type_id IS NULL, 1, bt.pack_size),
               si.returnable = 0, si.empties_collected = 0");
        // stock movements: pets → bottles
        q("UPDATE bottle_movements m JOIN bottle_types bt ON bt.id = m.bottle_type_id
           SET m.qty = m.qty * bt.pack_size, m.d_full = m.d_full * bt.pack_size, m.d_empty = m.d_empty * bt.pack_size,
               m.d_customer = m.d_customer * bt.pack_size, m.d_damaged = m.d_damaged * bt.pack_size, m.d_lost = m.d_lost * bt.pack_size");
        // PET bottles are not returned: sold bottles leave stock instead of staying "with the customer"
        q("UPDATE bottle_movements SET d_customer = 0 WHERE type = 'delivery'");
        q("UPDATE bottle_movements SET status = 'void', void_reason = 'PET bottles are not returned (upgrade v2)'
           WHERE status = 'active' AND (type IN ('return', 'customer_opening') OR (type IN ('damage', 'lost') AND d_customer <> 0))");
        // sales that used to create no stock movement (non-returnable products) now reduce stock
        $missing = all("SELECT s.id sale_id, s.sale_date, s.customer_id, s.rider_id, si.bottle_type_id, SUM(si.bottles) bottles
            FROM sales s JOIN sale_items si ON si.sale_id = s.id
            WHERE s.status = 'active' AND si.bottle_type_id IS NOT NULL
              AND NOT EXISTS (SELECT 1 FROM bottle_movements m WHERE m.sale_id = s.id AND m.bottle_type_id = si.bottle_type_id AND m.type = 'delivery' AND m.status = 'active')
            GROUP BY s.id, s.sale_date, s.customer_id, s.rider_id, si.bottle_type_id");
        foreach ($missing as $r) {
            insert('bottle_movements', ['movement_date' => $r['sale_date'], 'type' => 'delivery', 'bottle_type_id' => $r['bottle_type_id'], 'customer_id' => $r['customer_id'],
                'sale_id' => $r['sale_id'], 'staff_id' => $r['rider_id'], 'qty' => (int)$r['bottles'], 'd_full' => -(int)$r['bottles'], 'notes' => 'Added by upgrade v2', 'status' => 'active']);
        }
        q("UPDATE purchases SET unit = 'pet'");
        q("UPDATE customers SET opening_bottles = 0");
    });
}
