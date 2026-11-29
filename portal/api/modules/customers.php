<?php
declare(strict_types=1);

function customer_row(array $b): array {
    $btype = id_($b['bottle_type_id'] ?? null);
    $days = $b['delivery_days'] ?? [];
    if (is_string($days)) $days = $days === '' ? [] : explode(',', $days);
    $valid = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    $days = array_values(array_intersect($valid, array_map('strval', (array)$days)));
    return [
        'name' => s($b['name'] ?? '', 120, true, 'Customer name'),
        'mobile' => phone($b['mobile'] ?? '', 'Mobile number'),
        'whatsapp' => phone($b['whatsapp'] ?? '', 'WhatsApp number'),
        'address' => s($b['address'] ?? '', 1000),
        'area_id' => id_($b['area_id'] ?? null),
        'customer_type' => enum_($b['customer_type'] ?? '', ['Home', 'Shop', 'Office', 'Hotel', 'Restaurant', 'Other'], 'Customer type', 'Home'),
        'bottle_type_id' => $btype,
        'bottle_price' => num($b['bottle_price'] ?? 0, 'Bottle price'),
        'opening_balance' => num($b['opening_balance'] ?? 0, 'Opening balance', -1e9),
        'opening_bottles' => int_($b['opening_bottles'] ?? 0, 'Opening bottles with customer'),
        'security_deposit' => num($b['security_deposit'] ?? 0, 'Security deposit'),
        'delivery_days' => implode(',', $days),
        'notes' => s($b['notes'] ?? '', 2000),
        'status' => enum_($b['status'] ?? '', ['active', 'inactive'], 'Status', 'active'),
    ];
}

function sync_customer_opening_bottles(int $cid, array $row): void {
    $mv = one("SELECT id, qty, bottle_type_id FROM bottle_movements WHERE customer_id = ? AND type = 'customer_opening' AND status = 'active'", [$cid]);
    $qty = (int)$row['opening_bottles'];
    $bt = $row['bottle_type_id'];
    if ($mv && ((int)$mv['qty'] === $qty && (int)$mv['bottle_type_id'] === (int)$bt)) return;
    if ($mv) q("UPDATE bottle_movements SET status = 'void', void_reason = 'Opening bottles changed' WHERE id = ?", [$mv['id']]);
    if ($qty > 0) {
        if (!$bt) throw new ApiError('Select a bottle size for the opening bottles.', 422);
        add_movement(['movement_date' => today(), 'type' => 'customer_opening', 'bottle_type_id' => $bt, 'customer_id' => $cid, 'qty' => $qty,
            'notes' => 'Bottles already with customer when added'] + movement_deltas('customer_opening', $qty));
    }
}

function route_customers(string $method, ?int $id, string $action): void {
    if ($method === 'GET' && !$id && $action === '') {
        require_login();
        $where = ['1=1']; $p = [];
        if (!empty($_GET['q'])) {
            $t = '%' . trim((string)$_GET['q']) . '%';
            $digits = preg_replace('/\D/', '', (string)$_GET['q']);
            $where[] = '(c.name LIKE ? OR c.code LIKE ? OR c.address LIKE ?' . ($digits !== '' ? ' OR c.mobile LIKE ? OR c.whatsapp LIKE ?' : '') . ')';
            array_push($p, $t, $t, $t);
            if ($digits !== '') { $dd = '%' . ltrim($digits, '0') . '%'; array_push($p, $dd, $dd); }
        }
        if (!empty($_GET['area_id'])) { $where[] = 'c.area_id = ?'; $p[] = (int)$_GET['area_id']; }
        if (!empty($_GET['status'])) { $where[] = 'c.status = ?'; $p[] = $_GET['status']; }
        if (!empty($_GET['type'])) { $where[] = 'c.customer_type = ?'; $p[] = $_GET['type']; }
        $bal = balance_sql();
        $having = '';
        if (($_GET['balance'] ?? '') === 'outstanding') $having = 'HAVING balance > 0.004';
        if (($_GET['balance'] ?? '') === 'advance') $having = 'HAVING balance < -0.004';
        if (($_GET['balance'] ?? '') === 'clear') $having = 'HAVING ABS(balance) <= 0.004';
        if (($_GET['bottles'] ?? '') === 'holding') $having = ($having ? $having . ' AND' : 'HAVING') . ' bottles_held > 0';
        $rows = all("SELECT c.*, a.name area_name, bt.name bottle_name, $bal balance,
                 COALESCE((SELECT SUM(m.d_customer) FROM bottle_movements m WHERE m.customer_id = c.id AND m.status='active'),0) bottles_held,
                 (SELECT MAX(sale_date) FROM sales s WHERE s.customer_id = c.id AND s.status='active') last_sale
               FROM customers c LEFT JOIN areas a ON a.id = c.area_id LEFT JOIN bottle_types bt ON bt.id = c.bottle_type_id
               WHERE " . implode(' AND ', $where) . " $having ORDER BY c.name LIMIT 2000", $p);
        respond($rows);
    }

    if ($method === 'GET' && $id && $action === '') {
        require_login();
        $c = one('SELECT c.*, a.name area_name, bt.name bottle_name FROM customers c LEFT JOIN areas a ON a.id = c.area_id
                  LEFT JOIN bottle_types bt ON bt.id = c.bottle_type_id WHERE c.id = ?', [$id]);
        if (!$c) throw new ApiError('Customer not found.', 404);
        $c['balance'] = customer_balance($id);
        // what the customer bought, per product (pets + loose bottles); return figures only matter for refillable products
        $c['products'] = all("SELECT bt.id, bt.name, bt.pack_size, SUM(IF(si.unit='pet', si.qty, 0)) pets, SUM(IF(si.unit='bottle', si.qty, 0)) loose,
                SUM(si.bottles) bottles, MAX(s.sale_date) last_sale
              FROM sale_items si JOIN sales s ON s.id = si.sale_id JOIN bottle_types bt ON bt.id = si.bottle_type_id
              WHERE s.customer_id = ? AND s.status = 'active' GROUP BY bt.id, bt.name, bt.pack_size ORDER BY bt.sort_order, bt.id", [$id]);
        $c['bottles'] = all("SELECT bt.id, bt.name, bt.pack_size, bt.returnable,
                SUM(CASE WHEN m.type='delivery' THEN m.qty ELSE 0 END) delivered,
                SUM(CASE WHEN m.type='return' THEN m.qty ELSE 0 END) returned,
                SUM(CASE WHEN m.type='customer_opening' THEN m.qty ELSE 0 END) opening,
                SUM(CASE WHEN m.type IN ('damage','lost') AND m.d_customer < 0 THEN m.qty ELSE 0 END) written_off,
                SUM(m.d_customer) held,
                MAX(CASE WHEN m.type='delivery' THEN m.movement_date END) last_delivery,
                MAX(CASE WHEN m.type='return' THEN m.movement_date END) last_return
              FROM bottle_movements m JOIN bottle_types bt ON bt.id = m.bottle_type_id
              WHERE m.customer_id = ? AND m.status = 'active' AND bt.returnable = 1 GROUP BY bt.id, bt.name, bt.pack_size, bt.returnable", [$id]);
        $c['totals'] = one("SELECT COUNT(*) sales_count, COALESCE(SUM(total),0) sales_total FROM sales WHERE customer_id = ? AND status='active'", [$id]);
        $c['totals']['paid_total'] = (float)val("SELECT COALESCE(SUM(amount),0) FROM payments WHERE customer_id = ? AND status='active'", [$id]);
        $c['sales'] = all("SELECT s.id, s.sale_date, s.total, s.status, i.invoice_no, i.id invoice_id, i.paid_amount, i.balance, i.status pay_status,
                (SELECT SUM(IF(unit='pet', qty, 0)) FROM sale_items WHERE sale_id = s.id) pets,
                (SELECT SUM(bottles) FROM sale_items WHERE sale_id = s.id) bottles
              FROM sales s JOIN invoices i ON i.sale_id = s.id WHERE s.customer_id = ? ORDER BY s.sale_date DESC, s.id DESC", [$id]);
        $c['payments'] = all("SELECT p.*, i.invoice_no FROM payments p LEFT JOIN invoices i ON i.id = p.invoice_id WHERE p.customer_id = ? ORDER BY p.payment_date DESC, p.id DESC", [$id]);
        $c['movements'] = all("SELECT m.*, bt.name bottle_name FROM bottle_movements m JOIN bottle_types bt ON bt.id = m.bottle_type_id
              WHERE m.customer_id = ? ORDER BY m.movement_date DESC, m.id DESC", [$id]);
        respond($c);
    }

    if ($method === 'GET' && $id && $action === 'statement') {
        require_login();
        [$from, $to] = range_from_query('2000-01-01', today());
        respond(customer_statement($id, $from, $to));
    }

    if ($method === 'POST' && !$id) {
        require_login();
        $b = body();
        $row = customer_row($b);
        check_customer_duplicate($row, null, !empty($b['force']));
        $nid = tx(function () use ($row) {
            $row['code'] = next_number('customer', 'C-', 4);
            $row['created_by'] = uid();
            $nid = insert('customers', $row);
            sync_customer_opening_bottles($nid, $row);
            reallocate_customer($nid);
            audit('create', 'customer', $nid, $row);
            return $nid;
        });
        respond(['id' => $nid], 201);
    }

    if ($method === 'PUT' && $id) {
        require_login();
        $old = one('SELECT * FROM customers WHERE id = ?', [$id]);
        if (!$old) throw new ApiError('Customer not found.', 404);
        $b = body();
        $row = customer_row($b);
        if ($row['status'] !== $old['status']) require_role('manager');
        if ((float)$row['opening_balance'] != (float)$old['opening_balance']) require_role('manager');
        check_customer_duplicate($row, $id, !empty($b['force']));
        tx(function () use ($id, $row, $old) {
            update('customers', $id, $row);
            sync_customer_opening_bottles($id, $row);
            reallocate_customer($id);
            audit('update', 'customer', $id, ['before' => $old, 'after' => $row]);
        });
        respond(true);
    }

    if ($method === 'DELETE' && $id) {
        require_role('manager');
        $old = one('SELECT * FROM customers WHERE id = ?', [$id]);
        if (!$old) throw new ApiError('Customer not found.', 404);
        $used = (int)val('SELECT COUNT(*) FROM sales WHERE customer_id = ?', [$id])
              + (int)val('SELECT COUNT(*) FROM payments WHERE customer_id = ?', [$id])
              + (int)val("SELECT COUNT(*) FROM bottle_movements WHERE customer_id = ? AND type <> 'customer_opening'", [$id])
              + (int)val('SELECT COUNT(*) FROM orders WHERE customer_id = ?', [$id]);
        if ($used > 0) {
            q("UPDATE customers SET status = 'inactive' WHERE id = ?", [$id]);
            audit('deactivate', 'customer', $id, ['reason' => 'Delete requested; customer has history so was deactivated']);
            respond(['deactivated' => true, 'message' => 'This customer has sales, payments or bottle history, so they were deactivated instead of deleted. Their records are kept.']);
        }
        tx(function () use ($id, $old) {
            q('DELETE FROM payment_allocations WHERE customer_id = ?', [$id]);
            q('DELETE FROM bottle_movements WHERE customer_id = ?', [$id]);
            q('DELETE FROM customers WHERE id = ?', [$id]);
            audit('delete', 'customer', $id, $old);
        });
        respond(['deleted' => true]);
    }
}

function check_customer_duplicate(array $row, ?int $id, bool $force): void {
    if ($force) return;
    foreach (['mobile', 'whatsapp'] as $f) {
        if (!$row[$f]) continue;
        $dup = one('SELECT id, name, code FROM customers WHERE (mobile = ? OR whatsapp = ?) AND id <> ?', [$row[$f], $row[$f], $id ?? 0]);
        if ($dup) throw new ApiError("A customer with this number already exists: {$dup['name']} ({$dup['code']}). Save anyway?", 409, ['code' => 'duplicate', 'duplicate_id' => (int)$dup['id']]);
    }
}

/** Ledger with running balance. Debit = invoices (customer owes more), credit = payments. */
function customer_statement(int $cid, string $from, string $to): array {
    $c = one('SELECT c.*, a.name area_name FROM customers c LEFT JOIN areas a ON a.id = c.area_id WHERE c.id = ?', [$cid]);
    if (!$c) throw new ApiError('Customer not found.', 404);
    $before = (float)$c['opening_balance']
        + (float)val("SELECT COALESCE(SUM(total),0) FROM sales WHERE customer_id = ? AND status='active' AND sale_date < ?", [$cid, $from])
        - (float)val("SELECT COALESCE(SUM(amount),0) FROM payments WHERE customer_id = ? AND status='active' AND payment_date < ?", [$cid, $from]);
    $entries = [];
    foreach (all("SELECT s.id, s.sale_date d, s.total, i.invoice_no, (SELECT GROUP_CONCAT(CONCAT(qty,' x ',description) SEPARATOR ', ') FROM sale_items WHERE sale_id = s.id) items
                  FROM sales s JOIN invoices i ON i.sale_id = s.id WHERE s.customer_id = ? AND s.status='active' AND s.sale_date BETWEEN ? AND ?", [$cid, $from, $to]) as $s) {
        $entries[] = ['date' => $s['d'], 'type' => 'Invoice', 'ref' => $s['invoice_no'], 'description' => $s['items'], 'debit' => (float)$s['total'], 'credit' => 0.0, 'k' => 's' . $s['id']];
    }
    foreach (all("SELECT id, payment_date d, amount, receipt_no, method, reference FROM payments WHERE customer_id = ? AND status='active' AND payment_date BETWEEN ? AND ?", [$cid, $from, $to]) as $p) {
        $entries[] = ['date' => $p['d'], 'type' => 'Payment', 'ref' => $p['receipt_no'], 'description' => $p['method'] . ($p['reference'] ? ' - ' . $p['reference'] : ''), 'debit' => 0.0, 'credit' => (float)$p['amount'], 'k' => 'p' . $p['id']];
    }
    usort($entries, fn($a, $b) => [$a['date'], $a['type'] === 'Payment' ? 1 : 0, $a['k']] <=> [$b['date'], $b['type'] === 'Payment' ? 1 : 0, $b['k']]);
    $run = $before;
    foreach ($entries as &$e) { $run += $e['debit'] - $e['credit']; $e['balance'] = money($run); unset($e['k']); }
    unset($e);
    $bottles = one("SELECT COALESCE(SUM(CASE WHEN type='delivery' AND movement_date BETWEEN ? AND ? THEN qty END),0) delivered,
                           (SELECT COALESCE(SUM(IF(si.unit='pet', si.qty, 0)),0) FROM sale_items si JOIN sales s ON s.id = si.sale_id
                              WHERE s.customer_id = $cid AND s.status='active' AND s.sale_date BETWEEN '$from' AND '$to') pets,
                           COALESCE(SUM(CASE WHEN type='return' AND movement_date BETWEEN ? AND ? THEN qty END),0) returned,
                           COALESCE(SUM(d_customer),0) held
                    FROM bottle_movements WHERE customer_id = ? AND status='active'", [$from, $to, $from, $to, $cid]);
    return [
        'customer' => $c, 'from' => $from, 'to' => $to, 'opening' => money($before), 'entries' => $entries,
        'total_debit' => money(array_sum(array_column($entries, 'debit'))), 'total_credit' => money(array_sum(array_column($entries, 'credit'))),
        'closing' => money($run), 'bottles' => array_map('intval', $bottles),
    ];
}
