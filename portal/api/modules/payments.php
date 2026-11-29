<?php
declare(strict_types=1);
require_once __DIR__ . '/auth.php';

/** Customer balance just before a given payment (by date, then id). */
function balance_before_payment(array $p): float {
    $cid = (int)$p['customer_id'];
    return money((float)val('SELECT opening_balance FROM customers WHERE id = ?', [$cid])
        + (float)val("SELECT COALESCE(SUM(total),0) FROM sales WHERE customer_id = ? AND status='active' AND sale_date <= ?", [$cid, $p['payment_date']])
        - (float)val("SELECT COALESCE(SUM(amount),0) FROM payments WHERE customer_id = ? AND status='active' AND (payment_date < ? OR (payment_date = ? AND id < ?))",
            [$cid, $p['payment_date'], $p['payment_date'], $p['id']]));
}

function payment_detail(int $id): array {
    $p = one("SELECT p.*, i.invoice_no, st.name received_by_name, u.name created_by_name FROM payments p LEFT JOIN invoices i ON i.id = p.invoice_id
              LEFT JOIN staff st ON st.id = p.received_by LEFT JOIN users u ON u.id = p.created_by WHERE p.id = ?", [$id]);
    if (!$p) throw new ApiError('Payment not found.', 404);
    $p['customer'] = $p['customer_id'] ? one('SELECT c.*, a.name area_name FROM customers c LEFT JOIN areas a ON a.id = c.area_id WHERE c.id = ?', [$p['customer_id']]) : null;
    $p['allocations'] = all('SELECT pa.amount, pa.invoice_id, i.invoice_no, i.invoice_date, i.total, i.balance FROM payment_allocations pa
                             LEFT JOIN invoices i ON i.id = pa.invoice_id WHERE pa.payment_id = ? ORDER BY pa.id', [$id]);
    $p['unallocated'] = money((float)$p['amount'] - array_sum(array_map(fn($a) => (float)$a['amount'], $p['allocations'])));
    if ($p['customer_id'] && $p['status'] === 'active') {
        $p['balance_before'] = balance_before_payment($p);
        $p['balance_after'] = money($p['balance_before'] - (float)$p['amount']);
        $p['current_balance'] = customer_balance((int)$p['customer_id']);
    }
    $p['business'] = business_info();
    return $p;
}

function route_payments(string $method, ?int $id, string $action): void {
    if ($method === 'GET' && $action === 'status-lists') {
        require_login();
        $bal = balance_sql();
        $rows = all("SELECT c.id, c.code, c.name, c.mobile, c.whatsapp, a.name area_name, $bal balance,
                COALESCE((SELECT SUM(p.amount) FROM payments p WHERE p.customer_id = c.id AND p.status='active'),0) paid_total,
                COALESCE((SELECT SUM(s.total) FROM sales s WHERE s.customer_id = c.id AND s.status='active'),0) + c.opening_balance billed_total,
                (SELECT MAX(payment_date) FROM payments p WHERE p.customer_id = c.id AND p.status='active') last_payment
              FROM customers c LEFT JOIN areas a ON a.id = c.area_id ORDER BY c.name");
        $out = ['unpaid' => [], 'partial' => [], 'paid' => [], 'advance' => []];
        foreach ($rows as $r) {
            $b = (float)$r['balance'];
            if ((float)$r['billed_total'] <= EPS && (float)$r['paid_total'] <= EPS) continue; // no activity yet
            if ($b < -EPS) $out['advance'][] = $r;
            if ($b <= EPS) $out['paid'][] = $r;
            elseif ((float)$r['paid_total'] > EPS) $out['partial'][] = $r;
            else $out['unpaid'][] = $r;
        }
        respond($out);
    }
    if ($method === 'GET' && !$id) {
        require_login();
        [$from, $to] = range_from_query(date('Y-m-d', strtotime('-30 days')), today());
        $w = ['p.payment_date BETWEEN ? AND ?']; $pr = [$from, $to];
        if (!empty($_GET['customer_id'])) { $w[] = 'p.customer_id = ?'; $pr[] = (int)$_GET['customer_id']; }
        if (!empty($_GET['method'])) { $w[] = 'p.method = ?'; $pr[] = $_GET['method']; }
        if (!empty($_GET['received_by'])) { $w[] = 'p.received_by = ?'; $pr[] = (int)$_GET['received_by']; }
        $w[] = 'p.status = ?'; $pr[] = ($_GET['status'] ?? '') === 'void' ? 'void' : 'active';
        if (!empty($_GET['q'])) { $t = '%' . $_GET['q'] . '%'; $w[] = '(p.receipt_no LIKE ? OR c.name LIKE ? OR p.reference LIKE ?)'; array_push($pr, $t, $t, $t); }
        respond(all("SELECT p.*, COALESCE(c.name, s.walk_in_name, 'Walk-in') customer_name, c.mobile customer_mobile, i.invoice_no, st.name received_by_name
              FROM payments p LEFT JOIN customers c ON c.id = p.customer_id LEFT JOIN invoices i ON i.id = p.invoice_id
              LEFT JOIN sales s ON s.id = p.sale_id LEFT JOIN staff st ON st.id = p.received_by
              WHERE " . implode(' AND ', $w) . ' ORDER BY p.payment_date DESC, p.id DESC LIMIT 3000', $pr));
    }
    if ($method === 'GET' && $id) { require_login(); respond(payment_detail($id)); }

    if ($method === 'POST' && !$id) {
        require_login();
        $b = body();
        $cid = id_($b['customer_id'] ?? null);
        if (!$cid || !one('SELECT id FROM customers WHERE id = ?', [$cid])) throw new ApiError('Select the customer who paid.', 422);
        $iid = id_($b['invoice_id'] ?? null);
        if ($iid) {
            $inv = one('SELECT id, customer_id, status FROM invoices WHERE id = ?', [$iid]);
            if (!$inv || (int)$inv['customer_id'] !== $cid) throw new ApiError('That invoice does not belong to this customer.', 422);
            if ($inv['status'] === 'cancelled') throw new ApiError('That invoice is cancelled.', 422);
        }
        $row = [
            'customer_id' => $cid, 'invoice_id' => $iid,
            'payment_date' => date_($b['payment_date'] ?? today(), 'Payment date'),
            'amount' => num($b['amount'] ?? null, 'Payment amount', 0.01, null, true),
            'method' => enum_($b['method'] ?? '', PAY_METHODS, 'Payment method', 'Cash'),
            'reference' => s($b['reference'] ?? '', 120),
            'received_by' => id_($b['received_by'] ?? null),
            'notes' => s($b['notes'] ?? '', 2000),
        ];
        if (empty($b['force'])) {
            $dup = one("SELECT receipt_no FROM payments WHERE customer_id = ? AND payment_date = ? AND amount = ? AND status = 'active' AND created_at > (NOW() - INTERVAL 10 MINUTE)",
                [$cid, $row['payment_date'], $row['amount']]);
            if ($dup) throw new ApiError("An identical payment ({$dup['receipt_no']}) was just recorded. Record it again?", 409, ['code' => 'duplicate']);
        }
        $res = tx(function () use ($row, $cid) {
            $before = customer_balance($cid);
            $row['receipt_no'] = next_number('receipt', 'RCP-', 6);
            $row['created_by'] = uid();
            $pid = insert('payments', $row);
            reallocate_customer($cid);
            $after = customer_balance($cid);
            audit('create', 'payment', $pid, $row + ['balance_before' => $before, 'balance_after' => $after]);
            return ['id' => $pid, 'receipt_no' => $row['receipt_no'], 'balance_before' => $before, 'balance_after' => $after];
        });
        respond($res, 201);
    }

    if ($method === 'POST' && $id && $action === 'void') {
        require_role('manager');
        $p = one('SELECT * FROM payments WHERE id = ?', [$id]);
        if (!$p) throw new ApiError('Payment not found.', 404);
        if ($p['status'] === 'void') throw new ApiError('Payment is already void.', 422);
        $reason = s(body()['reason'] ?? '', 255, true, 'Reason');
        tx(function () use ($p, $id, $reason) {
            q("UPDATE payments SET status = 'void', void_reason = ? WHERE id = ?", [$reason, $id]);
            if ($p['customer_id']) reallocate_customer((int)$p['customer_id']);
            elseif ($p['invoice_id']) reallocate_walkin((int)$p['invoice_id']);
            audit('void', 'payment', $id, ['reason' => $reason, 'payment' => $p]);
        });
        respond(true);
    }

    if ($method === 'POST' && $id && $action === 'email') {
        require_login();
        require_once __DIR__ . '/sales.php';
        $b = body();
        $to = s($b['to'] ?? '', 160, true, 'Email address');
        if (!filter_var($to, FILTER_VALIDATE_EMAIL)) throw new ApiError('Email address is not valid.', 422);
        send_mail_with_pdf($to, s($b['subject'] ?? '', 200) ?? 'Payment receipt', s($b['message'] ?? '', 5000) ?? '', (string)($b['pdf'] ?? ''),
            preg_replace('/[^A-Za-z0-9_.-]/', '', (string)($b['filename'] ?? 'receipt.pdf')) ?: 'receipt.pdf');
        audit('email', 'payment', $id, ['to' => $to]);
        respond(true);
    }
}
