<?php
declare(strict_types=1);
require_once __DIR__ . '/auth.php';

function route_lookups(string $method, ?int $id, string $action): void {
    require_login();
    respond([
        'areas' => all('SELECT id, name, active FROM areas ORDER BY name'),
        'bottle_types' => all('SELECT id, name, size_label, default_price, returnable, active FROM bottle_types ORDER BY sort_order, id'),
        'categories' => all('SELECT id, name, is_direct_cost, active FROM expense_categories ORDER BY name'),
        'staff' => all("SELECT id, name, job_role, phone, status FROM staff ORDER BY name"),
        'vendors' => all("SELECT id, name, phone, status FROM vendors ORDER BY name"),
        'pay_methods' => PAY_METHODS,
        'customer_types' => ['Home', 'Shop', 'Office', 'Hotel', 'Restaurant', 'Other'],
    ]);
}

const SETTING_KEYS = ['business_name', 'business_tagline', 'business_phone', 'business_whatsapp', 'business_email', 'business_address',
    'invoice_footer', 'invoice_prefix', 'bottle_alert_days', 'enforce_stock', 'opening_cash', 'opening_bank', 'email_enabled', 'email_from',
    'public_url'];

function route_settings(string $method, ?int $id, string $action): void {
    if ($method === 'GET') {
        require_login();
        $out = [];
        foreach (SETTING_KEYS as $k) $out[$k] = setting($k, '');
        $out['logo'] = setting('logo', '');
        respond($out);
    }
    if ($method === 'POST' && $action === 'logo') {
        require_role('admin');
        $data = (string)(body()['logo'] ?? '');
        if ($data !== '' && !preg_match('#^data:image/(png|jpeg);base64,[A-Za-z0-9+/=]+$#', $data)) throw new ApiError('Logo must be a PNG or JPG image.', 422);
        if (strlen($data) > 700000) throw new ApiError('Logo is too large. Use an image under 500 KB.', 422);
        set_setting('logo', $data);
        audit('update', 'settings', null, ['logo' => $data === '' ? 'removed' : 'changed']);
        respond(true);
    }
    if ($method === 'PUT') {
        require_role('admin');
        $b = body();
        $changed = [];
        foreach (SETTING_KEYS as $k) {
            if (!array_key_exists($k, $b)) continue;
            $v = $b[$k];
            if (in_array($k, ['opening_cash', 'opening_bank'], true)) $v = (string)num($v, $k, -1e12);
            elseif ($k === 'bottle_alert_days') $v = (string)int_($v, 'Bottle alert days', 1);
            elseif (in_array($k, ['enforce_stock', 'email_enabled'], true)) $v = $v ? '1' : '0';
            elseif ($k === 'business_email' || $k === 'email_from') {
                $v = s($v, 160) ?? '';
                if ($v !== '' && !filter_var($v, FILTER_VALIDATE_EMAIL)) throw new ApiError('Email address is not valid.', 422);
            } else $v = s($v, 500) ?? '';
            if ((string)setting($k, '') !== (string)$v) $changed[$k] = $v;
            set_setting($k, $v);
        }
        audit('update', 'settings', null, $changed);
        respond(true);
    }
}

function route_bottle_types(string $method, ?int $id, string $action): void {
    if ($method === 'GET') { require_login(); respond(all('SELECT * FROM bottle_types ORDER BY sort_order, id')); }
    require_role('manager');
    $b = body();
    $row = [
        'name' => s($b['name'] ?? '', 60, true, 'Name'),
        'size_label' => s($b['size_label'] ?? '', 30) ?? '',
        'default_price' => num($b['default_price'] ?? 0, 'Price'),
        'returnable' => !empty($b['returnable']) ? 1 : 0,
        'active' => array_key_exists('active', $b) ? (!empty($b['active']) ? 1 : 0) : 1,
        'sort_order' => int_($b['sort_order'] ?? 0, 'Sort order'),
    ];
    if ($method === 'POST') { $nid = insert('bottle_types', $row); audit('create', 'bottle_type', $nid, $row); respond(['id' => $nid], 201); }
    if ($method === 'PUT' && $id) { update('bottle_types', $id, $row); audit('update', 'bottle_type', $id, $row); respond(true); }
}

function simple_lookup(string $table, string $entity, string $method, ?int $id, bool $direct = false): void {
    if ($method === 'GET') { require_login(); respond(all("SELECT * FROM `$table` ORDER BY name")); }
    require_role('manager');
    $b = body();
    $row = ['name' => s($b['name'] ?? '', 80, true, 'Name'), 'active' => array_key_exists('active', $b) ? (!empty($b['active']) ? 1 : 0) : 1];
    if ($direct) $row['is_direct_cost'] = !empty($b['is_direct_cost']) ? 1 : 0;
    if ($method === 'POST') { $nid = insert($table, $row); audit('create', $entity, $nid, $row); respond(['id' => $nid], 201); }
    if ($method === 'PUT' && $id) { update($table, $id, $row); audit('update', $entity, $id, $row); respond(true); }
}
function route_areas(string $m, ?int $id, string $a): void { simple_lookup('areas', 'area', $m, $id); }
function route_categories(string $m, ?int $id, string $a): void { simple_lookup('expense_categories', 'expense_category', $m, $id, true); }

function route_users(string $method, ?int $id, string $action): void {
    $me = require_role('admin');
    if ($method === 'GET') respond(all('SELECT u.id, u.name, u.username, u.email, u.role, u.staff_id, u.active, u.last_login, st.name staff_name FROM users u LEFT JOIN staff st ON st.id = u.staff_id ORDER BY u.name'));
    $b = body();
    $row = [
        'name' => s($b['name'] ?? '', 120, true, 'Name'),
        'username' => strtolower(s($b['username'] ?? '', 60, true, 'Username')),
        'email' => s($b['email'] ?? '', 160),
        'role' => enum_($b['role'] ?? '', ['admin', 'manager', 'employee'], 'Role'),
        'staff_id' => id_($b['staff_id'] ?? null),
        'active' => array_key_exists('active', $b) ? (!empty($b['active']) ? 1 : 0) : 1,
    ];
    if (!preg_match('/^[a-z0-9._-]{3,60}$/', $row['username'])) throw new ApiError('Username may only use letters, numbers, dot, dash and underscore (min 3).', 422);
    $pw = (string)($b['password'] ?? '');
    if ($method === 'POST') {
        if (strlen($pw) < 8) throw new ApiError('Password must be at least 8 characters.', 422);
        if (val('SELECT id FROM users WHERE username = ?', [$row['username']])) throw new ApiError('That username is already taken.', 409);
        $row['password_hash'] = password_hash($pw, PASSWORD_DEFAULT);
        $nid = insert('users', $row);
        unset($row['password_hash']);
        audit('create', 'user', $nid, $row);
        respond(['id' => $nid], 201);
    }
    if ($method === 'PUT' && $id) {
        if ($id === (int)$me['id'] && ($row['role'] !== 'admin' || !$row['active'])) throw new ApiError('You cannot remove your own admin access.', 422);
        if (val('SELECT id FROM users WHERE username = ? AND id <> ?', [$row['username'], $id])) throw new ApiError('That username is already taken.', 409);
        if ($pw !== '') {
            if (strlen($pw) < 8) throw new ApiError('Password must be at least 8 characters.', 422);
            $row['password_hash'] = password_hash($pw, PASSWORD_DEFAULT);
        }
        update('users', $id, $row);
        unset($row['password_hash']);
        audit('update', 'user', $id, $row + ['password_changed' => $pw !== '']);
        respond(true);
    }
}

function route_audit(string $method, ?int $id, string $action): void {
    require_role('manager');
    $where = '1=1'; $p = [];
    if (!empty($_GET['entity'])) { $where .= ' AND entity = ?'; $p[] = $_GET['entity']; }
    if (!empty($_GET['entity_id'])) { $where .= ' AND entity_id = ?'; $p[] = (int)$_GET['entity_id']; }
    if (!empty($_GET['from'])) { $where .= ' AND created_at >= ?'; $p[] = date_($_GET['from']) . ' 00:00:00'; }
    if (!empty($_GET['to'])) { $where .= ' AND created_at <= ?'; $p[] = date_($_GET['to']) . ' 23:59:59'; }
    respond(all("SELECT * FROM audit_logs WHERE $where ORDER BY id DESC LIMIT 500", $p));
}

const BACKUP_TABLES = ['settings', 'counters', 'staff', 'users', 'areas', 'bottle_types', 'expense_categories', 'customers', 'orders', 'sales',
    'sale_items', 'invoices', 'payments', 'payment_allocations', 'vendors', 'purchases', 'vendor_payments', 'expenses', 'bottle_movements', 'audit_logs'];

function route_backup(string $method, ?int $id, string $action): void {
    require_role('admin');
    if ($method === 'GET') {
        audit('backup', 'database', null);
        $pdo = db();
        $out = "-- Suthra Paani Portal backup " . date('d-m-Y H:i') . " (Asia/Karachi)\nSET NAMES utf8mb4;\nSET FOREIGN_KEY_CHECKS=0;\n";
        foreach (BACKUP_TABLES as $t) {
            $out .= "DELETE FROM `$t`;\n";
            $rows = all("SELECT * FROM `$t`");
            foreach (array_chunk($rows, 200) as $chunk) {
                $cols = '`' . implode('`,`', array_keys($chunk[0])) . '`';
                $vals = [];
                foreach ($chunk as $r) {
                    $vals[] = '(' . implode(',', array_map(fn($v) => $v === null ? 'NULL' : $pdo->quote((string)$v), array_values($r))) . ')';
                }
                $out .= "INSERT INTO `$t` ($cols) VALUES\n" . implode(",\n", $vals) . ";\n";
            }
        }
        $out .= "SET FOREIGN_KEY_CHECKS=1;\n";
        header('Content-Type: application/sql; charset=utf-8');
        header('Content-Disposition: attachment; filename="suthra-paani-backup-' . date('Y-m-d-His') . '.sql"');
        echo $out;
        exit;
    }
    if ($method === 'POST' && $action === 'restore') {
        $b = body();
        if (($b['confirm'] ?? '') !== 'RESTORE') throw new ApiError('Type RESTORE to confirm.', 422);
        $sql = (string)($b['sql'] ?? '');
        if (!str_starts_with($sql, '-- Suthra Paani Portal backup')) throw new ApiError('This is not a Suthra Paani backup file.', 422);
        // Only allow the statement types our own backup writes, on our own tables.
        $stmts = split_sql($sql);
        $allowed = '/^(SET NAMES utf8mb4|SET FOREIGN_KEY_CHECKS=[01]|DELETE FROM `(' . implode('|', BACKUP_TABLES) . ')`|INSERT INTO `(' . implode('|', BACKUP_TABLES) . ')` \()/';
        foreach ($stmts as $st) if (!preg_match($allowed, $st)) throw new ApiError('Backup file contains unexpected statements; restore refused.', 422);
        $pdo = db();
        $pdo->exec('SET FOREIGN_KEY_CHECKS=0');
        $pdo->beginTransaction();
        try {
            foreach ($stmts as $st) $pdo->exec($st);
            $pdo->commit();
        } catch (Throwable $e) {
            $pdo->rollBack();
            $pdo->exec('SET FOREIGN_KEY_CHECKS=1');
            throw new ApiError('Restore failed: ' . $e->getMessage(), 422);
        }
        $pdo->exec('SET FOREIGN_KEY_CHECKS=1');
        audit('restore', 'database', null, ['statements' => count($stmts)]);
        respond(['statements' => count($stmts)]);
    }
}

/** Split our backup SQL into statements, respecting quoted strings. */
function split_sql(string $sql): array {
    $out = []; $buf = ''; $inStr = false; $len = strlen($sql);
    for ($i = 0; $i < $len; $i++) {
        $c = $sql[$i];
        if ($inStr) {
            $buf .= $c;
            if ($c === '\\' && $i + 1 < $len) { $buf .= $sql[++$i]; continue; }
            if ($c === "'") {
                if ($i + 1 < $len && $sql[$i + 1] === "'") { $buf .= $sql[++$i]; continue; }
                $inStr = false;
            }
            continue;
        }
        if ($c === "'") { $inStr = true; $buf .= $c; continue; }
        if ($c === '-' && substr($sql, $i, 2) === '--') { $nl = strpos($sql, "\n", $i); $i = $nl === false ? $len : $nl; continue; }
        if ($c === ';') { $t = trim($buf); if ($t !== '') $out[] = $t; $buf = ''; continue; }
        $buf .= $c;
    }
    $t = trim($buf); if ($t !== '') $out[] = $t;
    return $out;
}

function route_mail(string $method, ?int $id, string $action): void {
    require_login();
    if ($method !== 'POST') throw new ApiError('Not found.', 404);
    require_once __DIR__ . '/sales.php';
    $b = body();
    $to = s($b['to'] ?? '', 160, true, 'Email address');
    if (!filter_var($to, FILTER_VALIDATE_EMAIL)) throw new ApiError('Email address is not valid.', 422);
    $subject = s($b['subject'] ?? '', 200) ?? 'Document';
    send_mail_with_pdf($to, $subject, s($b['message'] ?? '', 5000) ?? '', (string)($b['pdf'] ?? ''),
        preg_replace('/[^A-Za-z0-9_.-]/', '', (string)($b['filename'] ?? 'document.pdf')) ?: 'document.pdf');
    audit('email', s($b['entity'] ?? '', 40) ?? 'document', id_($b['entity_id'] ?? null), ['to' => $to, 'subject' => $subject]);
    respond(true);
}
