<?php
declare(strict_types=1);

function order_row(array $b): array {
    $cid = id_($b['customer_id'] ?? null);
    if (!$cid || !one("SELECT id FROM customers WHERE id = ?", [$cid])) throw new ApiError('Select a customer.', 422);
    return [
        'customer_id' => $cid,
        'order_date' => date_($b['order_date'] ?? today(), 'Delivery date'),
        'bottle_type_id' => id_($b['bottle_type_id'] ?? null),
        'qty' => int_($b['qty'] ?? 1, 'Quantity', 1, true),
        'unit' => enum_($b['unit'] ?? '', ['pet', 'bottle'], 'Unit', 'pet'),
        'rider_id' => id_($b['rider_id'] ?? null),
        'notes' => s($b['notes'] ?? '', 1000),
    ];
}

function scheduled_customers(string $date): array {
    $dow = date('D', strtotime($date)); // Mon..Sun
    return all("SELECT c.id, c.code, c.name, c.mobile, c.address, a.name area_name, c.bottle_type_id, bt.name bottle_name, c.bottle_price
        FROM customers c LEFT JOIN areas a ON a.id = c.area_id LEFT JOIN bottle_types bt ON bt.id = c.bottle_type_id
        WHERE c.status = 'active' AND FIND_IN_SET(?, c.delivery_days)
          AND NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.order_date = ? AND o.status <> 'cancelled')
          AND NOT EXISTS (SELECT 1 FROM sales s WHERE s.customer_id = c.id AND s.sale_date = ? AND s.status = 'active')
        ORDER BY a.name, c.name", [$dow, $date, $date]);
}

function route_orders(string $method, ?int $id, string $action): void {
    require_login();
    if ($method === 'GET' && !$id) {
        $date = date_($_GET['date'] ?? today(), 'Date');
        $w = 'o.order_date = ?'; $p = [$date];
        if (!empty($_GET['rider_id'])) { $w .= ' AND o.rider_id = ?'; $p[] = (int)$_GET['rider_id']; }
        $orders = all("SELECT o.*, c.name customer_name, c.code customer_code, c.mobile, c.address, a.name area_name, bt.name bottle_name,
                st.name rider_name, i.invoice_no, s.total sale_total
              FROM orders o JOIN customers c ON c.id = o.customer_id LEFT JOIN areas a ON a.id = c.area_id
              LEFT JOIN bottle_types bt ON bt.id = o.bottle_type_id LEFT JOIN staff st ON st.id = o.rider_id
              LEFT JOIN sales s ON s.id = o.sale_id LEFT JOIN invoices i ON i.sale_id = o.sale_id
              WHERE $w ORDER BY o.status = 'pending' DESC, a.name, c.name", $p);
        $delivered = all("SELECT s.id, s.total, i.invoice_no, COALESCE(c.name, s.walk_in_name) customer_name, st.name rider_name,
                (SELECT SUM(IF(unit='pet', qty, 0)) FROM sale_items WHERE sale_id = s.id) pets,
                (SELECT SUM(bottles) FROM sale_items WHERE sale_id = s.id) bottles
              FROM sales s JOIN invoices i ON i.sale_id = s.id LEFT JOIN customers c ON c.id = s.customer_id LEFT JOIN staff st ON st.id = s.rider_id
              WHERE s.sale_date = ? AND s.status = 'active' ORDER BY s.id DESC", [$date]);
        respond(['date' => $date, 'weekday' => date('l', strtotime($date)), 'orders' => $orders, 'suggested' => scheduled_customers($date), 'sales' => $delivered]);
    }
    if ($method === 'POST' && $action === 'generate') {
        $date = date_(body()['date'] ?? today(), 'Date');
        $rider = id_(body()['rider_id'] ?? null);
        $n = tx(function () use ($date, $rider) {
            $n = 0;
            foreach (scheduled_customers($date) as $c) {
                insert('orders', ['customer_id' => $c['id'], 'order_date' => $date, 'bottle_type_id' => $c['bottle_type_id'], 'qty' => 1, 'rider_id' => $rider,
                    'notes' => 'From weekly schedule', 'created_by' => uid()]);
                $n++;
            }
            audit('generate', 'orders', null, ['date' => $date, 'count' => $n]);
            return $n;
        });
        respond(['created' => $n]);
    }
    if ($method === 'POST' && !$id) {
        $row = order_row(body());
        $row['created_by'] = uid();
        $nid = insert('orders', $row);
        audit('create', 'order', $nid, $row);
        respond(['id' => $nid], 201);
    }
    if ($method === 'PUT' && $id) {
        $old = one('SELECT * FROM orders WHERE id = ?', [$id]);
        if (!$old) throw new ApiError('Order not found.', 404);
        $b = body();
        if (($b['status'] ?? '') === 'cancelled') {
            if ($old['status'] === 'delivered') throw new ApiError('This order is already delivered. Cancel the sale instead.', 422);
            q("UPDATE orders SET status = 'cancelled' WHERE id = ?", [$id]);
            audit('cancel', 'order', $id, $old);
            respond(true);
        }
        if ($old['status'] !== 'pending') throw new ApiError('Only pending orders can be changed.', 422);
        $row = order_row($b + $old);
        update('orders', $id, $row);
        audit('update', 'order', $id, ['before' => $old, 'after' => $row]);
        respond(true);
    }
}
