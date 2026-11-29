<?php
declare(strict_types=1);

const CASH_METHODS = "('Cash','Other')";
const BANK_METHODS = "('Bank Transfer','JazzCash','Easypaisa')";

/** Profit & loss figures for a period. Revenue is booked when invoiced (once);
 *  cash is counted only when a payment is actually received. */
function pnl(string $from, string $to): array {
    $rev = (float)val("SELECT COALESCE(SUM(total),0) FROM sales WHERE status='active' AND sale_date BETWEEN ? AND ?", [$from, $to]);
    $exp = (float)val("SELECT COALESCE(SUM(amount),0) FROM expenses WHERE status='active' AND expense_date BETWEEN ? AND ?", [$from, $to]);
    $dexp = (float)val("SELECT COALESCE(SUM(e.amount),0) FROM expenses e JOIN expense_categories ec ON ec.id = e.category_id
                        WHERE e.status='active' AND ec.is_direct_cost = 1 AND e.expense_date BETWEEN ? AND ?", [$from, $to]);
    $pur = (float)val("SELECT COALESCE(SUM(total),0) FROM purchases WHERE status='active' AND purchase_date BETWEEN ? AND ?", [$from, $to]);
    $direct = $dexp + $pur;
    $costs = $exp + $pur;
    return [
        'revenue' => money($rev), 'expenses' => money($exp), 'purchases' => money($pur), 'direct_costs' => money($direct),
        'total_costs' => money($costs), 'gross_profit' => money($rev - $direct), 'net_profit' => money($rev - $costs),
        'margin' => $rev > 0 ? round(($rev - $costs) / $rev * 100, 1) : 0.0,
    ];
}

function cash_position(string $asOf): array {
    $in = fn($m) => (float)val("SELECT COALESCE(SUM(amount),0) FROM payments WHERE status='active' AND payment_date <= ? AND method IN $m", [$asOf]);
    $exp = fn($m) => (float)val("SELECT COALESCE(SUM(amount),0) FROM expenses WHERE status='active' AND expense_date <= ? AND method IN $m", [$asOf]);
    $vp = fn($m) => (float)val("SELECT COALESCE(SUM(amount),0) FROM vendor_payments WHERE status='active' AND payment_date <= ? AND method IN $m", [$asOf]);
    $cash = (float)setting('opening_cash', '0') + $in(CASH_METHODS) - $exp(CASH_METHODS) - $vp(CASH_METHODS);
    $bank = (float)setting('opening_bank', '0') + $in(BANK_METHODS) - $exp(BANK_METHODS) - $vp(BANK_METHODS);
    return ['cash_in_hand' => money($cash), 'bank_balance' => money($bank)];
}

function receivables(): array {
    $bal = balance_sql();
    $r = one("SELECT COALESCE(SUM(CASE WHEN b > 0.004 THEN b END),0) receivable, COALESCE(SUM(CASE WHEN b < -0.004 THEN -b END),0) advance,
                     SUM(CASE WHEN b > 0.004 THEN 1 ELSE 0 END) debtors
              FROM (SELECT $bal b FROM customers c) x");
    require_once __DIR__ . '/vendors.php';
    $vb = vendor_balance_sql();
    $pay = (float)val("SELECT COALESCE(SUM(CASE WHEN b > 0.004 THEN b END),0) FROM (SELECT $vb b FROM vendors v) x");
    $open = one("SELECT COUNT(*) n, COALESCE(SUM(balance),0) amt FROM invoices WHERE status IN ('unpaid','partial')");
    return ['receivables' => money((float)$r['receivable']), 'advances' => money((float)$r['advance']), 'debtors' => (int)$r['debtors'],
        'payables' => money($pay), 'unpaid_invoices' => (int)$open['n'], 'unpaid_amount' => money((float)$open['amt'])];
}

/** P&L grouped by day / month / year. */
function pnl_series(string $from, string $to, string $group): array {
    $fmt = ['day' => '%Y-%m-%d', 'month' => '%Y-%m', 'year' => '%Y'][$group] ?? '%Y-%m';
    $buckets = [];
    $add = function (string $sql, string $key) use (&$buckets, $from, $to) {
        foreach (all($sql, [$from, $to]) as $r) { $buckets[$r['g']][$key] = ($buckets[$r['g']][$key] ?? 0) + (float)$r['v']; }
    };
    $add("SELECT DATE_FORMAT(sale_date,'$fmt') g, SUM(total) v FROM sales WHERE status='active' AND sale_date BETWEEN ? AND ? GROUP BY g", 'revenue');
    $add("SELECT DATE_FORMAT(expense_date,'$fmt') g, SUM(amount) v FROM expenses WHERE status='active' AND expense_date BETWEEN ? AND ? GROUP BY g", 'expenses');
    $add("SELECT DATE_FORMAT(purchase_date,'$fmt') g, SUM(total) v FROM purchases WHERE status='active' AND purchase_date BETWEEN ? AND ? GROUP BY g", 'purchases');
    $add("SELECT DATE_FORMAT(payment_date,'$fmt') g, SUM(amount) v FROM payments WHERE status='active' AND payment_date BETWEEN ? AND ? GROUP BY g", 'received');
    ksort($buckets);
    $rows = [];
    foreach ($buckets as $g => $b) {
        $rev = $b['revenue'] ?? 0; $exp = $b['expenses'] ?? 0; $pur = $b['purchases'] ?? 0;
        $rows[] = ['period' => $g, 'revenue' => money($rev), 'expenses' => money($exp), 'purchases' => money($pur),
            'net_profit' => money($rev - $exp - $pur), 'margin' => $rev > 0 ? round(($rev - $exp - $pur) / $rev * 100, 1) : 0.0,
            'received' => money($b['received'] ?? 0)];
    }
    return $rows;
}

function route_accounts(string $method, ?int $id, string $action): void {
    require_role('manager');
    [$from, $to] = range_from_query();
    if ($action === '' || $action === 'summary') {
        $received = (float)val("SELECT COALESCE(SUM(amount),0) FROM payments WHERE status='active' AND payment_date BETWEEN ? AND ?", [$from, $to]);
        $vpaid = (float)val("SELECT COALESCE(SUM(amount),0) FROM vendor_payments WHERE status='active' AND payment_date BETWEEN ? AND ?", [$from, $to]);
        $methods = all("SELECT method, SUM(amount) amount FROM payments WHERE status='active' AND payment_date BETWEEN ? AND ? GROUP BY method", [$from, $to]);
        respond(['from' => $from, 'to' => $to] + pnl($from, $to) + cash_position($to) + receivables() + [
            'payments_received' => money($received), 'vendor_payments' => money($vpaid), 'by_method' => $methods,
            'today' => pnl(today(), today()), 'month' => pnl(date('Y-m-01'), today()), 'year' => pnl(date('Y-01-01'), today()),
        ]);
    }
    if ($action === 'pnl') respond(pnl_series($from, $to, (string)($_GET['group'] ?? 'month')));
}
