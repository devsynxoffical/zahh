<?php
declare(strict_types=1);
require_once __DIR__ . '/accounts.php';

function route_dashboard(string $method, ?int $id, string $action): void {
    $u = require_login();
    $full = ROLE_RANK[$u['role']] >= ROLE_RANK['manager'];
    $t = today();
    $m0 = date('Y-m-01');
    $month = pnl($m0, $t);
    $stock = stock_levels();
    $rc = receivables();

    $mv = one("SELECT COALESCE(SUM(CASE WHEN type='delivery' THEN qty END),0) delivered, COALESCE(SUM(CASE WHEN type='return' THEN qty END),0) returned
               FROM bottle_movements WHERE status='active' AND movement_date BETWEEN ? AND ?", [$m0, $t]);
    $mvToday = one("SELECT COALESCE(SUM(CASE WHEN type='delivery' THEN qty END),0) delivered, COALESCE(SUM(CASE WHEN type='return' THEN qty END),0) returned
               FROM bottle_movements WHERE status='active' AND movement_date = ?", [$t]);
    $alertDays = (int)setting('bottle_alert_days', '7');
    $hasReturnable = (bool)val('SELECT COUNT(*) FROM bottle_types WHERE returnable = 1 AND active = 1');
    $products = all("SELECT bt.id, bt.name, bt.size_label, bt.pack_size,
            COALESCE(SUM(IF(s.sale_date = ? AND si.unit='pet', si.qty, 0)),0) pets_today,
            COALESCE(SUM(IF(s.sale_date = ? AND si.unit='bottle', si.qty, 0)),0) loose_today,
            COALESCE(SUM(IF(s.sale_date = ?, si.bottles, 0)),0) bottles_today,
            COALESCE(SUM(IF(si.unit='pet', si.qty, 0)),0) pets_month,
            COALESCE(SUM(IF(si.unit='bottle', si.qty, 0)),0) loose_month,
            COALESCE(SUM(si.bottles),0) bottles_month,
            COALESCE(SUM(si.line_total),0) value_month
        FROM bottle_types bt
        LEFT JOIN sale_items si ON si.bottle_type_id = bt.id AND si.sale_id IN (SELECT id FROM sales WHERE status='active' AND sale_date BETWEEN ? AND ?)
        LEFT JOIN sales s ON s.id = si.sale_id
        WHERE bt.active = 1 GROUP BY bt.id, bt.name, bt.size_label, bt.pack_size ORDER BY bt.sort_order, bt.id", [$t, $t, $t, $m0, $t]);
    foreach ($products as &$pr) $pr['stock'] = stock_levels((int)$pr['id']);
    unset($pr);

    $cards = [
        'sales_today' => (float)val("SELECT COALESCE(SUM(total),0) FROM sales WHERE status='active' AND sale_date = ?", [$t]),
        'sales_month' => $month['revenue'],
        'orders_today' => (int)val("SELECT COUNT(*) FROM sales WHERE status='active' AND sale_date = ?", [$t]),
        'pending_orders_today' => (int)val("SELECT COUNT(*) FROM orders WHERE status='pending' AND order_date = ?", [$t]),
        'payments_today' => (float)val("SELECT COALESCE(SUM(amount),0) FROM payments WHERE status='active' AND payment_date = ?", [$t]),
        'payments_month' => (float)val("SELECT COALESCE(SUM(amount),0) FROM payments WHERE status='active' AND payment_date BETWEEN ? AND ?", [$m0, $t]),
        'outstanding' => $rc['receivables'],
        'debtors' => $rc['debtors'],
        'delivered_month' => (int)$mv['delivered'], 'returned_month' => (int)$mv['returned'],
        'delivered_today' => (int)$mvToday['delivered'], 'returned_today' => (int)$mvToday['returned'],
        'stock_full' => $stock['full'], 'stock_empty' => $stock['empty'], 'with_customers' => $stock['customer'],
        'damaged' => $stock['damaged'], 'lost' => $stock['lost'],
        'pets_today' => array_sum(array_map(fn($x) => (int)$x['pets_today'], $products)),
        'pets_month' => array_sum(array_map(fn($x) => (int)$x['pets_month'], $products)),
        'active_customers' => (int)val("SELECT COUNT(*) FROM customers WHERE status='active'"),
        'bottle_alerts' => (int)val("SELECT COUNT(*) FROM (SELECT m.customer_id, SUM(m.d_customer) held,
                COALESCE(MAX(CASE WHEN m.type = 'return' THEN m.movement_date END), MIN(CASE WHEN m.type IN ('delivery','customer_opening') THEN m.movement_date END)) ref
              FROM bottle_movements m WHERE m.status='active' AND m.customer_id IS NOT NULL GROUP BY m.customer_id
              HAVING held > 0 AND ref <= ?) x", [date('Y-m-d', strtotime("-$alertDays days"))]),
    ];
    if ($full) {
        $cards += ['expenses_month' => $month['total_costs'], 'profit_month' => $month['net_profit'], 'margin_month' => $month['margin']];
    }

    // 7-day revenue
    $d7 = [];
    for ($i = 6; $i >= 0; $i--) $d7[date('Y-m-d', strtotime("-$i days"))] = ['revenue' => 0.0, 'received' => 0.0];
    $s7 = date('Y-m-d', strtotime('-6 days'));
    foreach (all("SELECT sale_date d, SUM(total) v FROM sales WHERE status='active' AND sale_date BETWEEN ? AND ? GROUP BY sale_date", [$s7, $t]) as $r) $d7[$r['d']]['revenue'] = (float)$r['v'];
    foreach (all("SELECT payment_date d, SUM(amount) v FROM payments WHERE status='active' AND payment_date BETWEEN ? AND ? GROUP BY payment_date", [$s7, $t]) as $r) $d7[$r['d']]['received'] = (float)$r['v'];
    $daily = [];
    foreach ($d7 as $d => $v) $daily[] = ['date' => $d] + $v;

    // weekday average deliveries over last 8 weeks
    $s56 = date('Y-m-d', strtotime('-55 days'));
    $wk = array_fill_keys(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], 0);
    foreach (all("SELECT m.movement_date d, SUM(m.qty / bt.pack_size) v FROM bottle_movements m JOIN bottle_types bt ON bt.id = m.bottle_type_id
                  WHERE m.status='active' AND m.type='delivery' AND m.movement_date BETWEEN ? AND ? GROUP BY m.movement_date", [$s56, $t]) as $r) {
        $wk[date('D', strtotime($r['d']))] += (float)$r['v'];
    }
    $weekday = [];
    foreach ($wk as $k => $v) $weekday[] = ['day' => $k, 'avg' => round($v / 8, 1)];

    $topCustomers = all("SELECT c.name, SUM(s.total) total, SUM((SELECT SUM(IF(unit='pet', qty, 0)) FROM sale_items WHERE sale_id = s.id)) qty
        FROM sales s JOIN customers c ON c.id = s.customer_id WHERE s.status='active' AND s.sale_date BETWEEN ? AND ?
        GROUP BY c.id, c.name ORDER BY total DESC LIMIT 6", [$m0, $t]);
    $areas = all("SELECT COALESCE(a.name, IF(s.is_walk_in = 1, 'Walk-in', 'No area')) name, SUM(s.total) total
        FROM sales s LEFT JOIN customers c ON c.id = s.customer_id LEFT JOIN areas a ON a.id = c.area_id
        WHERE s.status='active' AND s.sale_date BETWEEN ? AND ? GROUP BY name ORDER BY total DESC LIMIT 8", [$m0, $t]);
    $bottleBreakdown = all("SELECT si.description name, si.unit, si.unit_price price, SUM(si.qty) qty, SUM(si.line_total) total
        FROM sale_items si JOIN sales s ON s.id = si.sale_id WHERE s.status='active' AND s.sale_date BETWEEN ? AND ?
        GROUP BY si.description, si.unit, si.unit_price ORDER BY total DESC LIMIT 10", [$m0, $t]);

    // last 12 months
    $m12 = date('Y-m-01', strtotime('-11 months', strtotime($m0)));
    $months = pnl_series($m12, $t, 'month');
    $byM = [];
    foreach ($months as $r) $byM[$r['period']] = $r;
    $monthly = [];
    for ($i = 11; $i >= 0; $i--) {
        $k = date('Y-m', strtotime("-$i months", strtotime($m0)));
        $monthly[] = $byM[$k] ?? ['period' => $k, 'revenue' => 0, 'expenses' => 0, 'purchases' => 0, 'net_profit' => 0, 'margin' => 0, 'received' => 0];
    }
    $bottlesMonthly = [];
    $bm = [];
    foreach (all("SELECT DATE_FORMAT(m.movement_date,'%Y-%m') g, SUM(CASE WHEN m.type='delivery' THEN m.qty / bt.pack_size ELSE 0 END) delivered,
                  SUM(CASE WHEN m.type='return' THEN m.qty / bt.pack_size ELSE 0 END) returned FROM bottle_movements m JOIN bottle_types bt ON bt.id = m.bottle_type_id
                  WHERE m.status='active' AND m.movement_date BETWEEN ? AND ? GROUP BY g", [date('Y-m-01', strtotime('-5 months', strtotime($m0))), $t]) as $r) $bm[$r['g']] = $r;
    for ($i = 5; $i >= 0; $i--) {
        $k = date('Y-m', strtotime("-$i months", strtotime($m0)));
        $bottlesMonthly[] = ['period' => $k, 'delivered' => round((float)($bm[$k]['delivered'] ?? 0), 1), 'returned' => round((float)($bm[$k]['returned'] ?? 0), 1)];
    }

    $out = [
        'cards' => $cards, 'daily' => $daily, 'weekday' => $weekday, 'top_customers' => $topCustomers, 'areas' => $areas,
        'bottle_breakdown' => $bottleBreakdown, 'bottles_monthly' => $bottlesMonthly, 'full' => $full,
        'products' => $products, 'has_returnable' => $hasReturnable,
        'recent_sales' => all("SELECT s.id, s.sale_date, s.total, i.invoice_no, i.status pay_status, COALESCE(c.name, s.walk_in_name) customer_name
             FROM sales s JOIN invoices i ON i.sale_id = s.id LEFT JOIN customers c ON c.id = s.customer_id WHERE s.status='active' ORDER BY s.id DESC LIMIT 6"),
    ];
    if ($full) {
        $out['monthly'] = $monthly;
        $out['expense_categories'] = all("SELECT ec.name, SUM(e.amount) total FROM expenses e JOIN expense_categories ec ON ec.id = e.category_id
            WHERE e.status='active' AND e.expense_date BETWEEN ? AND ? GROUP BY ec.id, ec.name ORDER BY total DESC", [$m0, $t]);
        $pur = (float)val("SELECT COALESCE(SUM(total),0) FROM purchases WHERE status='active' AND purchase_date BETWEEN ? AND ?", [$m0, $t]);
        if ($pur > 0) $out['expense_categories'][] = ['name' => 'Vendor purchases', 'total' => $pur];
    } else {
        $out['monthly'] = array_map(fn($r) => ['period' => $r['period'], 'revenue' => $r['revenue'], 'received' => $r['received']], $monthly);
    }
    respond($out);
}
