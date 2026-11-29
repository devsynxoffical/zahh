<?php
// Ledger rules: customer balances, payment allocation, invoice status, bottle stock.
declare(strict_types=1);

const EPS = 0.005;

/** Customer outstanding = opening balance + active invoices - active payments. Negative = advance. */
function customer_balance(int $cid): float {
    $r = one(
        "SELECT c.opening_balance
           + COALESCE((SELECT SUM(total) FROM sales WHERE customer_id = c.id AND status = 'active'), 0)
           - COALESCE((SELECT SUM(amount) FROM payments WHERE customer_id = c.id AND status = 'active'), 0) AS bal
         FROM customers c WHERE c.id = ?",
        [$cid]
    );
    return $r ? money((float)$r['bal']) : 0.0;
}

/** SQL expression giving each customer's balance (for lists). Alias c = customers. */
function balance_sql(): string {
    return "(c.opening_balance
        + COALESCE((SELECT SUM(s.total) FROM sales s WHERE s.customer_id = c.id AND s.status = 'active'), 0)
        - COALESCE((SELECT SUM(p.amount) FROM payments p WHERE p.customer_id = c.id AND p.status = 'active'), 0))";
}

/** Bottles currently held by a customer (all types, or one type). */
function customer_bottles(int $cid, ?int $btype = null, ?int $excludeSale = null): int {
    $sql = "SELECT COALESCE(SUM(d_customer), 0) FROM bottle_movements WHERE customer_id = ? AND status = 'active'";
    $p = [$cid];
    if ($btype) { $sql .= ' AND bottle_type_id = ?'; $p[] = $btype; }
    if ($excludeSale) { $sql .= ' AND (sale_id IS NULL OR sale_id <> ?)'; $p[] = $excludeSale; }
    return (int)val($sql, $p);
}

function stock_levels(?int $btype = null): array {
    $sql = "SELECT COALESCE(SUM(d_full),0) full, COALESCE(SUM(d_empty),0) empty, COALESCE(SUM(d_customer),0) customer,
                   COALESCE(SUM(d_damaged),0) damaged, COALESCE(SUM(d_lost),0) lost
            FROM bottle_movements WHERE status = 'active'";
    $p = [];
    if ($btype) { $sql .= ' AND bottle_type_id = ?'; $p[] = $btype; }
    $r = one($sql, $p);
    return array_map('intval', $r);
}

/** Recompute how a customer's payments are applied and refresh invoice paid/balance/status.
 *  Order: payment's own invoice first, then opening balance, then oldest invoices (FIFO).
 *  Anything left is an advance and is applied automatically to future invoices.
 *  An invoice is only "paid" when its full amount is covered by real payments. */
function reallocate_customer(int $cid): void {
    tx(function () use ($cid) {
        $cust = one('SELECT opening_balance FROM customers WHERE id = ? FOR UPDATE', [$cid]);
        if (!$cust) return;
        q('DELETE FROM payment_allocations WHERE customer_id = ?', [$cid]);

        $invoices = all("SELECT i.id, i.total FROM invoices i JOIN sales s ON s.id = i.sale_id
                         WHERE i.customer_id = ? AND s.status = 'active' ORDER BY i.invoice_date, i.id", [$cid]);
        $rem = [];
        foreach ($invoices as $inv) $rem[(int)$inv['id']] = (float)$inv['total'];
        $paid = array_fill_keys(array_keys($rem), 0.0);

        $opening = (float)$cust['opening_balance'];
        $openingRem = max($opening, 0.0);
        $allocs = [];

        $apply = function (?int $pid, float $amount, ?int $target) use (&$rem, &$paid, &$openingRem, &$allocs, $cid) {
            if ($target !== null && isset($rem[$target]) && $rem[$target] > EPS) {
                $a = min($amount, $rem[$target]);
                $rem[$target] -= $a; $paid[$target] += $a; $amount -= $a;
                $allocs[] = [$cid, $pid, $target, $a];
            }
            if ($amount > EPS && $openingRem > EPS) {
                $a = min($amount, $openingRem);
                $openingRem -= $a; $amount -= $a;
                $allocs[] = [$cid, $pid, null, $a];
            }
            foreach ($rem as $iid => $r) {
                if ($amount <= EPS) break;
                if ($r <= EPS) continue;
                $a = min($amount, $r);
                $rem[$iid] -= $a; $paid[$iid] += $a; $amount -= $a;
                $allocs[] = [$cid, $pid, $iid, $a];
            }
        };

        if ($opening < -EPS) $apply(null, -$opening, null); // opening advance acts as credit
        $pays = all("SELECT id, amount, invoice_id FROM payments WHERE customer_id = ? AND status = 'active' ORDER BY payment_date, id", [$cid]);
        foreach ($pays as $p) $apply((int)$p['id'], (float)$p['amount'], $p['invoice_id'] ? (int)$p['invoice_id'] : null);

        foreach ($allocs as [$c, $pid, $iid, $a]) {
            if ($a > EPS) insert('payment_allocations', ['customer_id' => $c, 'payment_id' => $pid, 'invoice_id' => $iid, 'amount' => money($a)]);
        }
        foreach ($invoices as $inv) {
            $iid = (int)$inv['id'];
            refresh_invoice_row($iid, (float)$inv['total'], $paid[$iid]);
        }
        q("UPDATE invoices i JOIN sales s ON s.id = i.sale_id SET i.status = 'cancelled', i.paid_amount = 0, i.balance = 0
           WHERE i.customer_id = ? AND s.status = 'cancelled'", [$cid]);
    });
}

/** Walk-in invoices: only their own payments count. */
function reallocate_walkin(int $invoiceId): void {
    tx(function () use ($invoiceId) {
        $inv = one('SELECT i.id, i.total, s.status FROM invoices i JOIN sales s ON s.id = i.sale_id WHERE i.id = ?', [$invoiceId]);
        if (!$inv) return;
        q('DELETE FROM payment_allocations WHERE invoice_id = ?', [$invoiceId]);
        if ($inv['status'] === 'cancelled') {
            q("UPDATE invoices SET status = 'cancelled', paid_amount = 0, balance = 0 WHERE id = ?", [$invoiceId]);
            return;
        }
        $paid = 0.0;
        foreach (all("SELECT id, amount FROM payments WHERE invoice_id = ? AND status = 'active'", [$invoiceId]) as $p) {
            insert('payment_allocations', ['customer_id' => null, 'payment_id' => $p['id'], 'invoice_id' => $invoiceId, 'amount' => $p['amount']]);
            $paid += (float)$p['amount'];
        }
        refresh_invoice_row($invoiceId, (float)$inv['total'], min($paid, (float)$inv['total']));
    });
}

function refresh_invoice_row(int $iid, float $total, float $paid): void {
    $paid = money($paid);
    $bal = money($total - $paid);
    if ($bal <= EPS) { $status = 'paid'; $bal = 0.0; }
    elseif ($paid > EPS) $status = 'partial';
    else $status = 'unpaid';
    q('UPDATE invoices SET paid_amount = ?, balance = ?, status = ? WHERE id = ?', [$paid, $bal, $status, $iid]);
}

function reallocate_for_sale(int $saleId): void {
    $s = one('SELECT s.customer_id, i.id invoice_id FROM sales s JOIN invoices i ON i.sale_id = s.id WHERE s.id = ?', [$saleId]);
    if (!$s) return;
    if ($s['customer_id']) reallocate_customer((int)$s['customer_id']);
    else reallocate_walkin((int)$s['invoice_id']);
}

// ---------- bottle movements ----------
/** Build the state deltas for a movement type. */
/** Stock is counted in bottles. Only refillable (returnable) products stay "with the customer" after a sale. */
function movement_deltas(string $type, int $qty, string $from = 'customer', string $state = 'empty', bool $returnable = false): array {
    $d = ['d_full' => 0, 'd_empty' => 0, 'd_customer' => 0, 'd_damaged' => 0, 'd_lost' => 0];
    switch ($type) {
        case 'purchase': $d[$state === 'full' ? 'd_full' : 'd_empty'] = $qty; break;
        case 'fill': $d['d_empty'] = -$qty; $d['d_full'] = $qty; break;
        case 'delivery': $d['d_full'] = -$qty; if ($returnable) $d['d_customer'] = $qty; break;
        case 'return': $d['d_customer'] = -$qty; $d['d_empty'] = $qty; break;
        case 'customer_opening': $d['d_customer'] = $qty; break;
        case 'damage':
        case 'lost':
            $d['d_' . $from] = -$qty;
            $d[$type === 'damage' ? 'd_damaged' : 'd_lost'] = $qty;
            break;
    }
    return $d;
}

function add_movement(array $m): int {
    return insert('bottle_movements', $m + ['created_by' => uid(), 'status' => 'active']);
}

function stock_warning(int $btype, string $field, int $needed): ?string {
    $lvl = stock_levels($btype);
    $have = $lvl[$field];
    if ($have - $needed < 0) {
        $t = one('SELECT name, pack_size FROM bottle_types WHERE id = ?', [$btype]);
        $label = $field === 'full' ? 'ready to sell' : $field;
        $msg = "Only " . fmt_pack($have, (int)$t['pack_size']) . " of {$t['name']} $label in stock (needed " . fmt_pack($needed, (int)$t['pack_size']) . ").";
        if (setting('enforce_stock', '0') === '1') throw new ApiError($msg . ' Record a fill or purchase first.', 422);
        return $msg;
    }
    return null;
}

/** 64 bottles with pack 6 → "10 pets + 4 bottles" */
function fmt_pack(int $bottles, int $pack): string {
    if ($pack <= 1) return $bottles . ' bottle' . (abs($bottles) === 1 ? '' : 's');
    $sign = $bottles < 0 ? '-' : '';
    $b = abs($bottles);
    $pets = intdiv($b, $pack); $rest = $b % $pack;
    $out = [];
    if ($pets || !$rest) $out[] = $pets . ' pet' . ($pets === 1 ? '' : 's');
    if ($rest) $out[] = $rest . ' bottle' . ($rest === 1 ? '' : 's');
    return $sign . implode(' + ', $out);
}
