<?php
declare(strict_types=1);

function vendor_balance_sql(): string {
    return "(v.opening_balance
      + COALESCE((SELECT SUM(pu.total) FROM purchases pu WHERE pu.vendor_id = v.id AND pu.status='active'),0)
      - COALESCE((SELECT SUM(vp.amount) FROM vendor_payments vp WHERE vp.vendor_id = v.id AND vp.status='active'),0))";
}

function route_vendors(string $method, ?int $id, string $action): void {
    require_role('manager');
    if ($method === 'GET' && !$id) {
        $bal = vendor_balance_sql();
        respond(all("SELECT v.*, $bal balance,
              COALESCE((SELECT SUM(pu.total) FROM purchases pu WHERE pu.vendor_id = v.id AND pu.status='active'),0) purchases_total,
              COALESCE((SELECT SUM(vp.amount) FROM vendor_payments vp WHERE vp.vendor_id = v.id AND vp.status='active'),0) payments_total
            FROM vendors v ORDER BY v.name"));
    }
    if ($method === 'GET' && $id) {
        $bal = vendor_balance_sql();
        $v = one("SELECT v.*, $bal balance FROM vendors v WHERE v.id = ?", [$id]);
        if (!$v) throw new ApiError('Vendor not found.', 404);
        $v['purchases'] = all("SELECT pu.*, bt.name bottle_name, ec.name category_name FROM purchases pu LEFT JOIN bottle_types bt ON bt.id = pu.bottle_type_id
                               LEFT JOIN expense_categories ec ON ec.id = pu.category_id WHERE pu.vendor_id = ? ORDER BY pu.purchase_date DESC, pu.id DESC", [$id]);
        $v['payments'] = all('SELECT * FROM vendor_payments WHERE vendor_id = ? ORDER BY payment_date DESC, id DESC', [$id]);
        // ledger: credit = purchases (we owe more), debit = payments
        $entries = [];
        foreach ($v['purchases'] as $p) if ($p['status'] === 'active') $entries[] = ['date' => $p['purchase_date'], 'type' => 'Purchase', 'ref' => 'PUR-' . $p['id'], 'description' => $p['qty'] + 0 . ' x ' . $p['item'], 'purchase' => (float)$p['total'], 'payment' => 0.0, 'k' => $p['id']];
        foreach ($v['payments'] as $p) if ($p['status'] === 'active') $entries[] = ['date' => $p['payment_date'], 'type' => 'Payment', 'ref' => $p['voucher_no'], 'description' => $p['method'] . ($p['reference'] ? ' - ' . $p['reference'] : ''), 'purchase' => 0.0, 'payment' => (float)$p['amount'], 'k' => 100000000 + $p['id']];
        usort($entries, fn($a, $b) => [$a['date'], $a['k']] <=> [$b['date'], $b['k']]);
        $run = (float)$v['opening_balance'];
        foreach ($entries as &$e) { $run += $e['purchase'] - $e['payment']; $e['balance'] = money($run); unset($e['k']); }
        $v['ledger'] = $entries;
        respond($v);
    }
    $b = body();
    $row = [
        'name' => s($b['name'] ?? '', 120, true, 'Vendor name'),
        'phone' => phone($b['phone'] ?? '', 'Contact number'),
        'address' => s($b['address'] ?? '', 1000),
        'products' => s($b['products'] ?? '', 255),
        'purchase_price' => num($b['purchase_price'] ?? 0, 'Purchase price'),
        'opening_balance' => num($b['opening_balance'] ?? 0, 'Previous balance', -1e9),
        'status' => enum_($b['status'] ?? '', ['active', 'inactive'], 'Status', 'active'),
        'notes' => s($b['notes'] ?? '', 2000),
    ];
    if ($method === 'POST' && !$id) {
        if (val('SELECT id FROM vendors WHERE name = ?', [$row['name']])) throw new ApiError('A vendor with this name already exists.', 409);
        $nid = insert('vendors', $row); audit('create', 'vendor', $nid, $row); respond(['id' => $nid], 201);
    }
    if ($method === 'PUT' && $id) {
        $old = one('SELECT * FROM vendors WHERE id = ?', [$id]);
        if (!$old) throw new ApiError('Vendor not found.', 404);
        update('vendors', $id, $row); audit('update', 'vendor', $id, ['before' => $old, 'after' => $row]); respond(true);
    }
}

function route_purchases(string $method, ?int $id, string $action): void {
    require_role('manager');
    if ($method === 'GET' && !$id) {
        [$from, $to] = range_from_query();
        respond(all("SELECT pu.*, v.name vendor_name, bt.name bottle_name, ec.name category_name FROM purchases pu JOIN vendors v ON v.id = pu.vendor_id
              LEFT JOIN bottle_types bt ON bt.id = pu.bottle_type_id LEFT JOIN expense_categories ec ON ec.id = pu.category_id
              WHERE pu.purchase_date BETWEEN ? AND ? AND pu.status = 'active' ORDER BY pu.purchase_date DESC, pu.id DESC", [$from, $to]));
    }
    if ($method === 'POST' && !$id) {
        $b = body();
        $vid = id_($b['vendor_id'] ?? null);
        if (!$vid || !one('SELECT id FROM vendors WHERE id = ?', [$vid])) throw new ApiError('Select a vendor.', 422);
        $bt = id_($b['bottle_type_id'] ?? null);
        $qty = num($b['qty'] ?? null, 'Quantity', 0.01, null, true);
        if ($bt && floor($qty) != $qty) throw new ApiError('Quantity must be a whole number for products.', 422);
        $unit = enum_($b['unit'] ?? '', ['pet', 'bottle'], 'Unit', 'pet');
        $pack = $bt ? max(1, (int)val('SELECT pack_size FROM bottle_types WHERE id = ?', [$bt])) : 1;
        $stockBottles = (int)$qty * ($unit === 'pet' ? $pack : 1);
        $price = num($b['unit_price'] ?? null, 'Unit price', 0, null, true);
        $row = [
            'vendor_id' => $vid,
            'purchase_date' => date_($b['purchase_date'] ?? today(), 'Purchase date'),
            'item' => s($b['item'] ?? '', 160, true, 'Item'),
            'bottle_type_id' => $bt,
            'stock_state' => enum_($b['stock_state'] ?? '', ['empty', 'full'], 'Stock state', 'empty'),
            'unit' => $unit,
            'qty' => $qty, 'unit_price' => $price, 'total' => money($qty * $price),
            'category_id' => id_($b['category_id'] ?? null),
            'notes' => s($b['notes'] ?? '', 2000),
            'created_by' => uid(),
        ];
        $nid = tx(function () use ($row, $bt, $stockBottles) {
            $nid = insert('purchases', $row);
            if ($bt) add_movement(['movement_date' => $row['purchase_date'], 'type' => 'purchase', 'bottle_type_id' => $bt, 'purchase_id' => $nid,
                'qty' => $stockBottles, 'notes' => 'Purchased: ' . $row['item']] + movement_deltas('purchase', $stockBottles, 'customer', $row['stock_state']));
            audit('create', 'purchase', $nid, $row);
            return $nid;
        });
        respond(['id' => $nid], 201);
    }
    if ($method === 'POST' && $id && $action === 'void') {
        $p = one('SELECT * FROM purchases WHERE id = ?', [$id]);
        if (!$p || $p['status'] !== 'active') throw new ApiError('Purchase not found.', 404);
        $reason = s(body()['reason'] ?? '', 255, true, 'Reason');
        tx(function () use ($id, $reason, $p) {
            q("UPDATE purchases SET status = 'void', void_reason = ? WHERE id = ?", [$reason, $id]);
            q("UPDATE bottle_movements SET status = 'void', void_reason = ? WHERE purchase_id = ?", ['Purchase voided: ' . $reason, $id]);
            audit('void', 'purchase', $id, ['reason' => $reason, 'purchase' => $p]);
        });
        respond(true);
    }
}

function route_vendor_payments(string $method, ?int $id, string $action): void {
    require_role('manager');
    if ($method === 'GET' && !$id) {
        [$from, $to] = range_from_query();
        respond(all("SELECT vp.*, v.name vendor_name FROM vendor_payments vp JOIN vendors v ON v.id = vp.vendor_id
              WHERE vp.payment_date BETWEEN ? AND ? AND vp.status = 'active' ORDER BY vp.payment_date DESC, vp.id DESC", [$from, $to]));
    }
    if ($method === 'POST' && !$id) {
        $b = body();
        $vid = id_($b['vendor_id'] ?? null);
        if (!$vid || !one('SELECT id FROM vendors WHERE id = ?', [$vid])) throw new ApiError('Select a vendor.', 422);
        $row = [
            'vendor_id' => $vid,
            'payment_date' => date_($b['payment_date'] ?? today(), 'Payment date'),
            'amount' => num($b['amount'] ?? null, 'Amount', 0.01, null, true),
            'method' => enum_($b['method'] ?? '', PAY_METHODS, 'Payment method', 'Cash'),
            'reference' => s($b['reference'] ?? '', 120),
            'notes' => s($b['notes'] ?? '', 2000),
            'created_by' => uid(),
        ];
        $nid = tx(function () use ($row) {
            $row['voucher_no'] = next_number('vendor_payment', 'VP-', 6);
            $nid = insert('vendor_payments', $row);
            audit('create', 'vendor_payment', $nid, $row);
            return $nid;
        });
        respond(['id' => $nid], 201);
    }
    if ($method === 'POST' && $id && $action === 'void') {
        $p = one('SELECT * FROM vendor_payments WHERE id = ?', [$id]);
        if (!$p || $p['status'] !== 'active') throw new ApiError('Payment not found.', 404);
        $reason = s(body()['reason'] ?? '', 255, true, 'Reason');
        q("UPDATE vendor_payments SET status = 'void', void_reason = ? WHERE id = ?", [$reason, $id]);
        audit('void', 'vendor_payment', $id, ['reason' => $reason, 'payment' => $p]);
        respond(true);
    }
}
