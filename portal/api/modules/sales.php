<?php
declare(strict_types=1);
require_once __DIR__ . '/auth.php';

/** Validate a sale payload and compute amounts. */
function parse_sale(array $b): array {
    $walk = !empty($b['is_walk_in']);
    $cid = $walk ? null : id_($b['customer_id'] ?? null);
    if (!$walk && !$cid) throw new ApiError('Select a customer, or mark this as a walk-in sale.', 422);
    if ($cid) {
        $c = one('SELECT id, status FROM customers WHERE id = ?', [$cid]);
        if (!$c) throw new ApiError('Customer not found.', 422);
    }
    $items = [];
    foreach ((array)($b['items'] ?? []) as $i => $it) {
        $n = $i + 1;
        $bt = id_($it['bottle_type_id'] ?? null);
        $type = $bt ? one('SELECT * FROM bottle_types WHERE id = ?', [$bt]) : null;
        if ($bt && !$type) throw new ApiError("Item $n: product not found.", 422);
        $pack = $type ? max(1, (int)$type['pack_size']) : 1;
        // product lines are sold per pet (carton) or per loose bottle; custom lines are single items
        $unit = !$type ? 'item' : enum_($it['unit'] ?? '', ['pet', 'bottle'], "Item $n unit", $pack > 1 ? 'pet' : 'bottle');
        if ($type && $pack === 1) $unit = 'bottle';
        $qty = int_($it['qty'] ?? null, "Item $n quantity", 1, true);
        $price = num($it['unit_price'] ?? null, "Item $n price", 0, null, true);
        $name = $type ? $type['name'] . ($type['size_label'] && stripos($type['name'], $type['size_label']) === false ? ' (' . $type['size_label'] . ')' : '') : null;
        $desc = $type ? ($unit === 'pet' ? "$name — Pet of $pack" : "$name — Loose bottle") : s($it['description'] ?? '', 160);
        if (!$desc) throw new ApiError("Item $n: enter a product name or choose a product.", 422);
        $returnable = $type ? (int)$type['returnable'] : 0;
        $empties = $returnable ? int_($it['empties_collected'] ?? 0, "Item $n empty bottles collected") : 0;
        $items[] = ['bottle_type_id' => $bt, 'description' => $desc, 'unit' => $unit, 'pack_size' => $unit === 'pet' ? $pack : 1, 'qty' => $qty,
            'bottles' => $unit === 'pet' ? $qty * $pack : $qty, 'unit_price' => $price,
            'line_total' => money($qty * $price), 'returnable' => $returnable, 'empties_collected' => $empties];
    }
    if (!$items) throw new ApiError('Add at least one product to the sale.', 422);
    $subtotal = money(array_sum(array_column($items, 'line_total')));
    $discount = num($b['discount'] ?? 0, 'Discount');
    $delivery = num($b['delivery_charges'] ?? 0, 'Delivery charges');
    if ($discount > $subtotal + $delivery) throw new ApiError('Discount cannot be more than the sale amount.', 422);
    $total = money($subtotal - $discount + $delivery);
    $received = num($b['amount_received'] ?? 0, 'Amount received');
    $method = enum_($b['payment_method'] ?? '', PAY_METHODS, 'Payment method', 'Cash');
    if ($walk && abs($received - $total) > EPS) {
        throw new ApiError('Walk-in sales must be paid in full (Rs. ' . number_format($total, 2) . ') because there is no customer account to carry a balance.', 422);
    }
    return [
        'sale' => [
            'customer_id' => $cid,
            'is_walk_in' => $walk ? 1 : 0,
            'walk_in_name' => $walk ? (s($b['walk_in_name'] ?? '', 120) ?? 'Walk-in customer') : null,
            'walk_in_phone' => $walk ? phone($b['walk_in_phone'] ?? '', 'Phone') : null,
            'sale_date' => date_($b['sale_date'] ?? today(), 'Sale date'),
            'subtotal' => $subtotal, 'discount' => $discount, 'delivery_charges' => $delivery, 'total' => $total,
            'rider_id' => id_($b['rider_id'] ?? null),
            'order_id' => id_($b['order_id'] ?? null),
            'notes' => s($b['notes'] ?? '', 2000),
        ],
        'items' => $items,
        'received' => $received,
        'method' => $method,
        'reference' => s($b['payment_reference'] ?? '', 120),
    ];
}

/** Create bottle delivery/return movements for a sale (after voiding any old ones). Returns warnings. */
function write_sale_movements(int $saleId, array $sale, array $items, bool $forceReturn = false): array {
    q("UPDATE bottle_movements SET status = 'void', void_reason = 'Sale edited/cancelled' WHERE sale_id = ? AND status = 'active'", [$saleId]);
    $warn = [];
    $byType = [];
    foreach ($items as $it) {
        if (!$it['bottle_type_id']) continue; // custom items are not stocked
        $t = (int)$it['bottle_type_id'];
        $byType[$t] = $byType[$t] ?? ['qty' => 0, 'empties' => 0, 'returnable' => (bool)$it['returnable']];
        $byType[$t]['qty'] += $it['bottles'];
        $byType[$t]['empties'] += $it['empties_collected'];
    }
    foreach ($byType as $t => $v) {
        if ($w = stock_warning($t, 'full', $v['qty'])) $warn[] = $w;
        $base = ['movement_date' => $sale['sale_date'], 'bottle_type_id' => $t, 'customer_id' => $sale['customer_id'], 'sale_id' => $saleId, 'staff_id' => $sale['rider_id']];
        add_movement($base + ['type' => 'delivery', 'qty' => $v['qty']] + movement_deltas('delivery', $v['qty'], 'customer', 'empty', $v['returnable']));
        if ($v['returnable'] && $v['empties'] > 0) {
            $holding = $sale['customer_id'] ? customer_bottles((int)$sale['customer_id'], $t) : 0; // includes this delivery
            if (!$sale['customer_id']) $holding = $v['qty'];
            if ($v['empties'] > $holding) {
                $name = val('SELECT name FROM bottle_types WHERE id = ?', [$t]);
                throw new ApiError("Customer only has $holding \"$name\" bottles (including this delivery), so {$v['empties']} empties cannot be returned.", 422);
            }
            add_movement($base + ['type' => 'return', 'qty' => $v['empties'], 'notes' => 'Collected with sale'] + movement_deltas('return', $v['empties']));
        }
    }
    return $warn;
}

function route_sales(string $method, ?int $id, string $action): void {
    if ($method === 'GET' && !$id) {
        require_login();
        [$from, $to] = range_from_query(date('Y-m-d', strtotime('-30 days')), today());
        $w = ['s.sale_date BETWEEN ? AND ?']; $p = [$from, $to];
        if (!empty($_GET['customer_id'])) { $w[] = 's.customer_id = ?'; $p[] = (int)$_GET['customer_id']; }
        if (!empty($_GET['rider_id'])) { $w[] = 's.rider_id = ?'; $p[] = (int)$_GET['rider_id']; }
        if (!empty($_GET['status'])) { $w[] = 's.status = ?'; $p[] = $_GET['status']; }
        if (!empty($_GET['pay_status'])) { $w[] = 'i.status = ?'; $p[] = $_GET['pay_status']; }
        if (!empty($_GET['area_id'])) { $w[] = 'c.area_id = ?'; $p[] = (int)$_GET['area_id']; }
        if (!empty($_GET['q'])) { $t = '%' . $_GET['q'] . '%'; $w[] = '(i.invoice_no LIKE ? OR c.name LIKE ? OR s.walk_in_name LIKE ?)'; array_push($p, $t, $t, $t); }
        $rows = all("SELECT s.*, i.id invoice_id, i.invoice_no, i.paid_amount, i.balance, i.status pay_status,
                COALESCE(c.name, s.walk_in_name) customer_name, c.mobile customer_mobile, a.name area_name, st.name rider_name,
                (SELECT SUM(IF(unit='pet', qty, 0)) FROM sale_items WHERE sale_id = s.id) pets,
                (SELECT SUM(IF(unit='bottle', qty, 0)) FROM sale_items WHERE sale_id = s.id) loose,
                (SELECT SUM(bottles) FROM sale_items WHERE sale_id = s.id) bottles,
                (SELECT SUM(empties_collected) FROM sale_items WHERE sale_id = s.id) empties,
                (SELECT GROUP_CONCAT(CONCAT(qty,' × ',description) SEPARATOR ', ') FROM sale_items WHERE sale_id = s.id) items_text
              FROM sales s JOIN invoices i ON i.sale_id = s.id LEFT JOIN customers c ON c.id = s.customer_id
              LEFT JOIN areas a ON a.id = c.area_id LEFT JOIN staff st ON st.id = s.rider_id
              WHERE " . implode(' AND ', $w) . ' ORDER BY s.sale_date DESC, s.id DESC LIMIT 3000', $p);
        respond($rows);
    }
    if ($method === 'GET' && $id) { require_login(); respond(sale_detail($id)); }

    if ($method === 'POST' && !$id) {
        require_login();
        $b = body();
        $d = parse_sale($b);
        $result = tx(function () use ($d) {
            $sale = $d['sale'];
            $prev = $sale['customer_id'] ? customer_balance((int)$sale['customer_id']) : 0.0;
            $sale['created_by'] = uid();
            $sid = insert('sales', $sale);
            foreach ($d['items'] as $it) insert('sale_items', $it + ['sale_id' => $sid]);
            $prefix = setting('invoice_prefix', 'ZAHH-') ?: 'ZAHH-';
            $invNo = next_number('invoice', $prefix, 6);
            $iid = insert('invoices', ['invoice_no' => $invNo, 'sale_id' => $sid, 'customer_id' => $sale['customer_id'], 'invoice_date' => $sale['sale_date'],
                'total' => $sale['total'], 'previous_balance' => $prev, 'public_token' => bin2hex(random_bytes(16))]);
            $warn = write_sale_movements($sid, $sale, $d['items']);
            if ($d['received'] > 0) {
                $amount = $sale['is_walk_in'] ? $sale['total'] : $d['received'];
                insert('payments', ['receipt_no' => next_number('receipt', 'RCP-', 6), 'customer_id' => $sale['customer_id'], 'invoice_id' => $iid,
                    'sale_id' => $sid, 'payment_date' => $sale['sale_date'], 'amount' => $amount, 'method' => $d['method'], 'reference' => $d['reference'],
                    'received_by' => $sale['rider_id'], 'notes' => 'Received with sale ' . $invNo, 'created_by' => uid()]);
            }
            if ($sale['order_id']) q("UPDATE orders SET status = 'delivered', sale_id = ? WHERE id = ?", [$sid, $sale['order_id']]);
            reallocate_for_sale($sid);
            audit('create', 'sale', $sid, ['invoice_no' => $invNo] + $sale + ['items' => $d['items'], 'received' => $d['received']]);
            return ['id' => $sid, 'invoice_id' => $iid, 'invoice_no' => $invNo, 'warnings' => $warn];
        });
        respond($result, 201);
    }

    if ($method === 'PUT' && $id) {
        require_role('manager');
        $old = sale_detail($id);
        if ($old['status'] === 'cancelled') throw new ApiError('Cancelled sales cannot be edited.', 422);
        $b = body();
        $d = parse_sale($b);
        $result = tx(function () use ($id, $d, $old) {
            $sale = $d['sale'];
            update('sales', $id, $sale);
            q('DELETE FROM sale_items WHERE sale_id = ?', [$id]);
            foreach ($d['items'] as $it) insert('sale_items', $it + ['sale_id' => $id]);
            $iid = (int)$old['invoice']['id'];
            q('UPDATE invoices SET customer_id = ?, invoice_date = ?, total = ? WHERE id = ?', [$sale['customer_id'], $sale['sale_date'], $sale['total'], $iid]);
            $warn = write_sale_movements($id, $sale, $d['items']);
            // Payment taken at the time of sale follows the edited "amount received"
            $sp = one("SELECT * FROM payments WHERE sale_id = ? AND status = 'active' ORDER BY id LIMIT 1", [$id]);
            $amount = $sale['is_walk_in'] ? $sale['total'] : $d['received'];
            if ($sp && $amount > 0) {
                q('UPDATE payments SET customer_id = ?, amount = ?, method = ?, reference = ?, payment_date = ?, received_by = ? WHERE id = ?',
                    [$sale['customer_id'], $amount, $d['method'], $d['reference'], $sale['sale_date'], $sale['rider_id'], $sp['id']]);
            } elseif ($sp) {
                q("UPDATE payments SET status = 'void', void_reason = 'Removed when sale was edited' WHERE id = ?", [$sp['id']]);
            } elseif ($amount > 0) {
                insert('payments', ['receipt_no' => next_number('receipt', 'RCP-', 6), 'customer_id' => $sale['customer_id'], 'invoice_id' => $iid,
                    'sale_id' => $id, 'payment_date' => $sale['sale_date'], 'amount' => $amount, 'method' => $d['method'], 'reference' => $d['reference'],
                    'received_by' => $sale['rider_id'], 'notes' => 'Received with sale ' . $old['invoice']['invoice_no'], 'created_by' => uid()]);
            }
            // Later payments recorded against this invoice move with the customer
            q('UPDATE payments SET customer_id = ? WHERE invoice_id = ? AND (sale_id IS NULL OR sale_id <> ?)', [$sale['customer_id'], $iid, $id]);
            if ($old['customer_id'] && (int)$old['customer_id'] !== (int)$sale['customer_id']) reallocate_customer((int)$old['customer_id']);
            reallocate_for_sale($id);
            audit('update', 'sale', $id, ['before' => strip_detail($old), 'after' => $sale + ['items' => $d['items'], 'received' => $d['received']]]);
            return ['id' => $id, 'warnings' => $warn];
        });
        respond($result);
    }

    if ($method === 'POST' && $id && $action === 'cancel') {
        require_role('manager');
        $old = sale_detail($id);
        if ($old['status'] === 'cancelled') throw new ApiError('Sale is already cancelled.', 422);
        $b = body();
        $reason = s($b['reason'] ?? '', 255, true, 'Cancel reason');
        $refund = !array_key_exists('refund_payments', $b) || !empty($b['refund_payments']) || $old['is_walk_in'];
        tx(function () use ($id, $old, $reason, $refund) {
            q("UPDATE sales SET status = 'cancelled', cancel_reason = ?, cancelled_at = NOW(), cancelled_by = ? WHERE id = ?", [$reason, uid(), $id]);
            q("UPDATE bottle_movements SET status = 'void', void_reason = ? WHERE sale_id = ? AND status = 'active'", ['Sale cancelled: ' . $reason, $id]);
            if ($refund) {
                q("UPDATE payments SET status = 'void', void_reason = ? WHERE sale_id = ? AND status = 'active'", ['Sale cancelled, payment returned: ' . $reason, $id]);
            }
            q('UPDATE payments SET invoice_id = NULL WHERE invoice_id = ? AND status = \'active\'', [$old['invoice']['id']]);
            q("UPDATE orders SET status = 'pending', sale_id = NULL WHERE sale_id = ?", [$id]);
            reallocate_for_sale($id);
            audit('cancel', 'sale', $id, ['reason' => $reason, 'payments_refunded' => $refund, 'sale' => strip_detail($old)]);
        });
        respond(true);
    }
}

function strip_detail(array $d): array {
    unset($d['business'], $d['history'], $d['allocations']);
    return $d;
}

function sale_detail(int $id): array {
    $s = one("SELECT s.*, st.name rider_name, u.name created_by_name FROM sales s LEFT JOIN staff st ON st.id = s.rider_id
              LEFT JOIN users u ON u.id = s.created_by WHERE s.id = ?", [$id]);
    if (!$s) throw new ApiError('Sale not found.', 404);
    $s['items'] = all('SELECT si.*, bt.name bottle_name, bt.size_label, bt.pack_size product_pack FROM sale_items si LEFT JOIN bottle_types bt ON bt.id = si.bottle_type_id WHERE sale_id = ? ORDER BY si.id', [$id]);
    $s['invoice'] = one('SELECT * FROM invoices WHERE sale_id = ?', [$id]);
    $s['customer'] = $s['customer_id'] ? one('SELECT c.*, a.name area_name FROM customers c LEFT JOIN areas a ON a.id = c.area_id WHERE c.id = ?', [$s['customer_id']]) : null;
    if ($s['customer']) {
        $s['customer']['balance'] = customer_balance((int)$s['customer_id']);
        $s['customer']['bottles_held'] = customer_bottles((int)$s['customer_id']);
    }
    $s['sale_payment'] = one("SELECT * FROM payments WHERE sale_id = ? AND status = 'active' ORDER BY id LIMIT 1", [$id]);
    $s['allocations'] = all('SELECT pa.amount, p.receipt_no, p.payment_date, p.method, p.reference, p.id payment_id FROM payment_allocations pa
                             JOIN payments p ON p.id = pa.payment_id WHERE pa.invoice_id = ? ORDER BY p.payment_date, p.id', [$s['invoice']['id']]);
    $s['received_at_sale'] = (float)val("SELECT COALESCE(SUM(amount),0) FROM payments WHERE sale_id = ? AND status = 'active'", [$id]);
    $s['history'] = all("SELECT id, action, user_name, created_at, details FROM audit_logs WHERE entity = 'sale' AND entity_id = ? ORDER BY id", [$id]);
    $s['business'] = business_info();
    return $s;
}

function route_invoices(string $method, ?int $id, string $action): void {
    if ($method === 'GET' && !$id) {
        require_login();
        $w = ['1=1']; $p = [];
        if (!empty($_GET['from'])) { $w[] = 'i.invoice_date >= ?'; $p[] = date_($_GET['from']); }
        if (!empty($_GET['to'])) { $w[] = 'i.invoice_date <= ?'; $p[] = date_($_GET['to']); }
        if (!empty($_GET['status'])) {
            if ($_GET['status'] === 'open') $w[] = "i.status IN ('unpaid','partial')";
            else { $w[] = 'i.status = ?'; $p[] = $_GET['status']; }
        }
        if (!empty($_GET['customer_id'])) { $w[] = 'i.customer_id = ?'; $p[] = (int)$_GET['customer_id']; }
        if (!empty($_GET['q'])) { $t = '%' . $_GET['q'] . '%'; $w[] = '(i.invoice_no LIKE ? OR c.name LIKE ? OR s.walk_in_name LIKE ?)'; array_push($p, $t, $t, $t); }
        respond(all("SELECT i.*, s.id sale_id, COALESCE(c.name, s.walk_in_name) customer_name, c.mobile customer_mobile, c.whatsapp customer_whatsapp,
                (SELECT SUM(IF(unit='pet', qty, 0)) FROM sale_items WHERE sale_id = s.id) pets,
                (SELECT SUM(bottles) FROM sale_items WHERE sale_id = s.id) bottles
              FROM invoices i JOIN sales s ON s.id = i.sale_id LEFT JOIN customers c ON c.id = i.customer_id
              WHERE " . implode(' AND ', $w) . ' ORDER BY i.invoice_date DESC, i.id DESC LIMIT 3000', $p));
    }
    if ($method === 'GET' && $id) {
        require_login();
        $sid = (int)val('SELECT sale_id FROM invoices WHERE id = ?', [$id]);
        if (!$sid) throw new ApiError('Invoice not found.', 404);
        respond(sale_detail($sid));
    }
    if ($method === 'POST' && $id && $action === 'email') {
        require_login();
        $b = body();
        $to = s($b['to'] ?? '', 160, true, 'Email address');
        if (!filter_var($to, FILTER_VALIDATE_EMAIL)) throw new ApiError('Email address is not valid.', 422);
        $pdf = (string)($b['pdf'] ?? '');
        $filename = preg_replace('/[^A-Za-z0-9_.-]/', '', (string)($b['filename'] ?? 'document.pdf')) ?: 'document.pdf';
        $subject = s($b['subject'] ?? '', 200) ?? 'Your invoice';
        $message = s($b['message'] ?? '', 5000) ?? '';
        send_mail_with_pdf($to, $subject, $message, $pdf, $filename);
        audit('email', 'invoice', $id, ['to' => $to, 'subject' => $subject]);
        respond(true);
    }
}

function send_mail_with_pdf(string $to, string $subject, string $message, string $pdfBase64, string $filename): void {
    if (setting('email_enabled', '0') !== '1') throw new ApiError('Email is not set up. An admin can turn it on in Settings → Email.', 422);
    $from = setting('email_from', '') ?: setting('business_email', '');
    if (!$from) throw new ApiError('Set a "From" email address in Settings first.', 422);
    $pdf = base64_decode(preg_replace('#^data:application/pdf;[^,]*,#', '', $pdfBase64), true);
    if ($pdf === false || !str_starts_with($pdf, '%PDF')) throw new ApiError('PDF attachment is invalid.', 422);
    if (strlen($pdf) > 5000000) throw new ApiError('PDF is too large to email.', 422);
    $name = str_replace(["\r", "\n", '"'], '', (string)setting('business_name', 'ZAHH'));
    $boundary = 'b' . bin2hex(random_bytes(12));
    $headers = "From: \"$name\" <$from>\r\nReply-To: $from\r\nMIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=\"$boundary\"";
    $bodyTxt = "--$boundary\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n$message\r\n"
        . "--$boundary\r\nContent-Type: application/pdf; name=\"$filename\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"$filename\"\r\n\r\n"
        . chunk_split(base64_encode($pdf)) . "--$boundary--";
    $subj = '=?UTF-8?B?' . base64_encode(str_replace(["\r", "\n"], ' ', $subject)) . '?=';
    if (!@mail($to, $subj, $bodyTxt, $headers, '-f' . $from)) throw new ApiError('The server could not send the email. Check that email sending is enabled on your hosting.', 502);
}
