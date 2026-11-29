<?php
declare(strict_types=1);

function route_bottles(string $method, ?int $id, string $action): void {
    $sub = $action;
    if ($method === 'GET' && $sub === 'inventory') {
        require_login();
        [$from, $to] = range_from_query();
        $types = all('SELECT * FROM bottle_types ORDER BY sort_order, id');
        foreach ($types as &$t) {
            $t['stock'] = stock_levels((int)$t['id']);
            $t['period'] = array_map('intval', one("SELECT
                COALESCE(SUM(CASE WHEN type='purchase' THEN qty END),0) purchased,
                COALESCE(SUM(CASE WHEN type='fill' THEN qty END),0) filled,
                COALESCE(SUM(CASE WHEN type='delivery' THEN qty END),0) delivered,
                COALESCE(SUM(CASE WHEN type='return' THEN qty END),0) returned,
                COALESCE(SUM(CASE WHEN type='damage' THEN qty END),0) damaged,
                COALESCE(SUM(CASE WHEN type='lost' THEN qty END),0) lost
              FROM bottle_movements WHERE bottle_type_id = ? AND status='active' AND movement_date BETWEEN ? AND ?", [$t['id'], $from, $to]));
        }
        unset($t);
        respond(['types' => $types, 'totals' => stock_levels(), 'from' => $from, 'to' => $to]);
    }
    if ($method === 'GET' && $sub === 'movements') {
        require_login();
        [$from, $to] = range_from_query(date('Y-m-d', strtotime('-30 days')), today());
        $w = ['m.movement_date BETWEEN ? AND ?']; $p = [$from, $to];
        if (!empty($_GET['type'])) { $w[] = 'm.type = ?'; $p[] = $_GET['type']; }
        if (!empty($_GET['customer_id'])) { $w[] = 'm.customer_id = ?'; $p[] = (int)$_GET['customer_id']; }
        if (!empty($_GET['bottle_type_id'])) { $w[] = 'm.bottle_type_id = ?'; $p[] = (int)$_GET['bottle_type_id']; }
        if (($_GET['status'] ?? '') !== 'all') $w[] = "m.status = 'active'";
        respond(all("SELECT m.*, bt.name bottle_name, bt.pack_size, c.name customer_name, c.code customer_code, st.name staff_name, i.invoice_no
              FROM bottle_movements m JOIN bottle_types bt ON bt.id = m.bottle_type_id LEFT JOIN customers c ON c.id = m.customer_id
              LEFT JOIN staff st ON st.id = m.staff_id LEFT JOIN invoices i ON i.sale_id = m.sale_id
              WHERE " . implode(' AND ', $w) . ' ORDER BY m.movement_date DESC, m.id DESC LIMIT 3000', $p));
    }
    if ($method === 'GET' && $sub === 'alerts') {
        require_login();
        $days = (int)setting('bottle_alert_days', '7');
        $rows = all("SELECT c.id, c.code, c.name, c.mobile, c.whatsapp, a.name area_name,
                SUM(m.d_customer) held,
                MAX(CASE WHEN m.type='delivery' THEN m.movement_date END) last_delivery,
                MAX(CASE WHEN m.type='return' THEN m.movement_date END) last_return,
                MIN(CASE WHEN m.type IN ('delivery','customer_opening') THEN m.movement_date END) first_out
              FROM bottle_movements m JOIN customers c ON c.id = m.customer_id LEFT JOIN areas a ON a.id = c.area_id
              WHERE m.status = 'active' GROUP BY c.id, c.code, c.name, c.mobile, c.whatsapp, a.name HAVING held > 0 ORDER BY held DESC");
        $todayTs = strtotime(today());
        foreach ($rows as &$r) {
            // Overdue = holding bottles and no return for N days (counted from first delivery if never returned)
            $ref = $r['last_return'] ?: $r['first_out'];
            $r['days_since_return'] = $ref ? (int)round(($todayTs - strtotime($ref)) / 86400) : 0;
            $r['overdue'] = $r['days_since_return'] >= $days;
            $r['held'] = (int)$r['held'];
        }
        unset($r);
        respond(['alert_days' => $days, 'customers' => $rows]);
    }
    if ($method === 'POST' && $sub === 'return') {
        require_login();
        $b = body();
        $cid = id_($b['customer_id'] ?? null);
        if (!$cid || !one('SELECT id FROM customers WHERE id = ?', [$cid])) throw new ApiError('Select the customer returning bottles.', 422);
        $bt = id_($b['bottle_type_id'] ?? null);
        if (!$bt || !one('SELECT id FROM bottle_types WHERE id = ? AND returnable = 1', [$bt])) throw new ApiError('Select a returnable bottle size.', 422);
        $qty = int_($b['qty'] ?? null, 'Bottles returned', 1, true);
        $date = date_($b['movement_date'] ?? today(), 'Return date');
        $condition = enum_($b['condition'] ?? '', ['good', 'damaged'], 'Condition', 'good');
        $res = tx(function () use ($cid, $bt, $qty, $date, $b, $condition) {
            q('SELECT id FROM customers WHERE id = ? FOR UPDATE', [$cid]); // serialise returns for this customer
            if (empty($b['force'])) {
                $dup = one("SELECT id FROM bottle_movements WHERE customer_id = ? AND bottle_type_id = ? AND type = 'return' AND qty = ? AND movement_date = ? AND status = 'active' AND sale_id IS NULL",
                    [$cid, $bt, $qty, $date]);
                if ($dup) throw new ApiError("A return of $qty bottles for this customer on this date is already recorded. Is this a second return?", 409, ['code' => 'duplicate']);
            }
            $held = customer_bottles($cid, $bt);
            if ($qty > $held) {
                $name = val('SELECT name FROM bottle_types WHERE id = ?', [$bt]);
                throw new ApiError("This customer only has $held \"$name\" bottles, so $qty cannot be returned.", 422);
            }
            $base = ['movement_date' => $date, 'bottle_type_id' => $bt, 'customer_id' => $cid, 'staff_id' => id_($b['staff_id'] ?? null), 'notes' => s($b['notes'] ?? '', 255)];
            $mid = add_movement($base + ['type' => 'return', 'qty' => $qty] + movement_deltas('return', $qty));
            if ($condition === 'damaged') add_movement($base + ['type' => 'damage', 'qty' => $qty, 'notes' => 'Returned damaged'] + movement_deltas('damage', $qty, 'empty'));
            audit('create', 'bottle_return', $mid, ['customer_id' => $cid, 'bottle_type_id' => $bt, 'qty' => $qty, 'date' => $date, 'condition' => $condition]);
            return ['id' => $mid, 'held_before' => $held, 'held_after' => $held - $qty];
        });
        respond($res, 201);
    }
    if ($method === 'POST' && $sub === 'movements') {
        require_role('manager');
        $b = body();
        $type = enum_($b['type'] ?? '', ['opening', 'purchase', 'fill', 'damage', 'lost', 'adjust'], 'Movement type');
        $bt = id_($b['bottle_type_id'] ?? null);
        $pk = $bt ? (int)val('SELECT pack_size FROM bottle_types WHERE id = ?', [$bt]) : 0;
        if (!$pk) throw new ApiError('Select a product.', 422);
        $date = date_($b['movement_date'] ?? today(), 'Date');
        $notes = s($b['notes'] ?? '', 255);
        $m = ['movement_date' => $date, 'type' => $type, 'bottle_type_id' => $bt, 'staff_id' => id_($b['staff_id'] ?? null), 'notes' => $notes];
        if ($type === 'opening' || $type === 'adjust') {
            $df = (int)($b['d_full'] ?? 0); $de = (int)($b['d_empty'] ?? 0);
            if (!$df && !$de) throw new ApiError('Enter the ready (filled) stock and/or empty bottles.', 422);
            if ($type === 'adjust' && !$notes) throw new ApiError('Write a note explaining the adjustment.', 422);
            if ($type === 'opening' && ($df < 0 || $de < 0)) throw new ApiError('Opening stock cannot be negative.', 422);
            $m += ['qty' => abs($df) + abs($de), 'd_full' => $df, 'd_empty' => $de];
        } else {
            $qty = int_($b['qty'] ?? null, 'Quantity', 1, true);
            $from = 'empty';
            if (in_array($type, ['damage', 'lost'], true)) {
                $from = enum_($b['from'] ?? '', ['full', 'empty', 'customer'], 'From', 'empty');
                if ($from === 'customer') {
                    $cid = id_($b['customer_id'] ?? null);
                    if (!$cid) throw new ApiError('Select the customer.', 422);
                    $held = customer_bottles($cid, $bt);
                    if ($qty > $held) throw new ApiError("Customer only has $held of these bottles.", 422);
                    $m['customer_id'] = $cid;
                } else {
                    $lvl = stock_levels($bt);
                    if ($qty > $lvl[$from]) throw new ApiError('Only ' . fmt_pack($lvl[$from], $from === 'full' ? $pk : 1) . ($from === 'full' ? ' ready' : ' empty') . ' in stock.', 422);
                }
            }
            if ($type === 'fill') {
                $lvl = stock_levels($bt);
                if ($qty > $lvl['empty'] && setting('enforce_stock', '0') === '1') throw new ApiError("Only {$lvl['empty']} empty bottles in stock to fill.", 422);
                if ($qty <= 0) throw new ApiError('Enter how many were filled.', 422);
            }
            $m += ['qty' => $qty] + movement_deltas($type, $qty, $from, enum_($b['stock_state'] ?? '', ['empty', 'full'], 'Stock state', 'empty'));
            if ($type === 'fill') {
                // filling uses up recorded empty bottles; if empties are not tracked, it never pushes them below zero
                $m['d_empty'] = -max(0, min($qty, stock_levels($bt)['empty']));
            }
        }
        $mid = add_movement($m);
        audit('create', 'bottle_movement', $mid, $m);
        respond(['id' => $mid], 201);
    }
    if ($method === 'POST' && $sub === 'void-movement') {
        require_role('manager');
        $mid = (int)(body()['id'] ?? 0);
        $m = one('SELECT * FROM bottle_movements WHERE id = ?', [$mid]);
        if (!$m || $m['status'] !== 'active') throw new ApiError('Entry not found.', 404);
        if ($m['sale_id'] || $m['purchase_id']) throw new ApiError('This entry belongs to a sale or purchase. Edit or cancel that record instead.', 422);
        if ($m['type'] === 'customer_opening') throw new ApiError("Change the customer's opening bottles on their profile instead.", 422);
        $reason = s(body()['reason'] ?? '', 255, true, 'Reason');
        q("UPDATE bottle_movements SET status = 'void', void_reason = ? WHERE id = ?", [$reason, $mid]);
        audit('void', 'bottle_movement', $mid, ['reason' => $reason, 'movement' => $m]);
        respond(true);
    }
}
