<?php
declare(strict_types=1);
require_once __DIR__ . '/accounts.php';
require_once __DIR__ . '/staff.php';
require_once __DIR__ . '/vendors.php';

const REPORTS = [
    'daily-sales' => 'Daily Sales', 'monthly-sales' => 'Monthly Sales', 'yearly-sales' => 'Yearly Sales',
    'daily-expenses' => 'Daily Expenses', 'monthly-expenses' => 'Monthly Expenses', 'net-profit' => 'Net Profit (P&L)',
    'customer-outstanding' => 'Customer Outstanding Balances', 'customer-payments' => 'Customer Payment History',
    'unpaid-invoices' => 'Unpaid Invoices', 'bottle-movements' => 'Product Sales (Pets)', 'bottle-stock' => 'Stock (Pets)',
    'customer-sales' => 'Customer-wise Sales', 'area-sales' => 'Area-wise Sales', 'rider-performance' => 'Rider Performance',
    'vendor-payments' => 'Vendor Payments', 'cash-flow' => 'Cash Flow',
];
const EMPLOYEE_REPORTS = ['daily-sales', 'customer-outstanding', 'unpaid-invoices', 'bottle-movements', 'bottle-stock', 'customer-payments'];

function col(string $key, string $label, string $type = 'text'): array { return ['key' => $key, 'label' => $label, 'type' => $type]; }

function sales_grouped(string $fmt, string $label, string $from, string $to): array {
    $rows = all("SELECT DATE_FORMAT(s.sale_date,'$fmt') period, COUNT(*) invoices,
            SUM((SELECT SUM(IF(unit='pet', qty, 0)) FROM sale_items WHERE sale_id = s.id)) pets,
            SUM((SELECT SUM(bottles) FROM sale_items WHERE sale_id = s.id)) bottles,
            SUM(s.subtotal) subtotal, SUM(s.discount) discount, SUM(s.delivery_charges) delivery, SUM(s.total) total
          FROM sales s WHERE s.status='active' AND s.sale_date BETWEEN ? AND ? GROUP BY period ORDER BY period", [$from, $to]);
    $paid = [];
    foreach (all("SELECT DATE_FORMAT(payment_date,'$fmt') period, SUM(amount) v FROM payments WHERE status='active' AND payment_date BETWEEN ? AND ? GROUP BY period", [$from, $to]) as $r) $paid[$r['period']] = (float)$r['v'];
    foreach ($rows as &$r) $r['collected'] = $paid[$r['period']] ?? 0;
    unset($r);
    return [[col('period', $label, $fmt === '%Y-%m-%d' ? 'date' : 'text'), col('invoices', 'Invoices', 'int'), col('pets', 'Pets', 'int'), col('bottles', 'Total Bottles', 'int'),
        col('subtotal', 'Subtotal', 'money'), col('discount', 'Discount', 'money'), col('delivery', 'Delivery', 'money'),
        col('total', 'Sales Total', 'money'), col('collected', 'Payments Collected', 'money')], $rows];
}

function route_reports(string $method, ?int $id, string $action): void {
    $u = require_login();
    if ($action === '') {
        $list = [];
        foreach (REPORTS as $k => $v) if (ROLE_RANK[$u['role']] >= 2 || in_array($k, EMPLOYEE_REPORTS, true)) $list[] = ['key' => $k, 'title' => $v];
        respond($list);
    }
    if (!isset(REPORTS[$action])) throw new ApiError('Unknown report.', 404);
    if (ROLE_RANK[$u['role']] < 2 && !in_array($action, EMPLOYEE_REPORTS, true)) throw new ApiError('You do not have permission for this report.', 403);
    [$from, $to] = range_from_query();
    $cid = id_($_GET['customer_id'] ?? null);
    $cols = []; $rows = []; $note = '';

    switch ($action) {
        case 'daily-sales': [$cols, $rows] = sales_grouped('%Y-%m-%d', 'Date', $from, $to); break;
        case 'monthly-sales': [$cols, $rows] = sales_grouped('%Y-%m', 'Month', $from, $to); break;
        case 'yearly-sales': [$cols, $rows] = sales_grouped('%Y', 'Year', $from, $to); break;
        case 'daily-expenses':
            $cols = [col('expense_date', 'Date', 'date'), col('title', 'Expense'), col('category', 'Category'), col('paid_to', 'Paid To'), col('method', 'Method'), col('amount', 'Amount', 'money')];
            $rows = all("SELECT e.expense_date, e.title, ec.name category, COALESCE(v.name, st.name, e.paid_to) paid_to, e.method, e.amount
                FROM expenses e JOIN expense_categories ec ON ec.id = e.category_id LEFT JOIN vendors v ON v.id = e.vendor_id LEFT JOIN staff st ON st.id = e.staff_id
                WHERE e.status='active' AND e.expense_date BETWEEN ? AND ? ORDER BY e.expense_date, e.id", [$from, $to]);
            break;
        case 'monthly-expenses':
            $cols = [col('period', 'Month'), col('category', 'Category'), col('entries', 'Entries', 'int'), col('amount', 'Amount', 'money')];
            $rows = all("SELECT DATE_FORMAT(e.expense_date,'%Y-%m') period, ec.name category, COUNT(*) entries, SUM(e.amount) amount
                FROM expenses e JOIN expense_categories ec ON ec.id = e.category_id WHERE e.status='active' AND e.expense_date BETWEEN ? AND ?
                GROUP BY period, ec.name ORDER BY period, amount DESC", [$from, $to]);
            foreach (all("SELECT DATE_FORMAT(purchase_date,'%Y-%m') period, 'Vendor purchases' category, COUNT(*) entries, SUM(total) amount
                FROM purchases WHERE status='active' AND purchase_date BETWEEN ? AND ? GROUP BY period", [$from, $to]) as $r) $rows[] = $r;
            usort($rows, fn($a, $b) => [$a['period'], -$a['amount']] <=> [$b['period'], -$b['amount']]);
            break;
        case 'net-profit':
            $group = in_array($_GET['group'] ?? '', ['day', 'month', 'year'], true) ? $_GET['group'] : 'month';
            $cols = [col('period', ucfirst($group), $group === 'day' ? 'date' : 'text'), col('revenue', 'Revenue (Invoiced)', 'money'), col('expenses', 'Expenses', 'money'),
                col('purchases', 'Vendor Purchases', 'money'), col('net_profit', 'Net Profit', 'money'), col('margin', 'Margin %', 'pct'), col('received', 'Cash Received', 'money')];
            $rows = pnl_series($from, $to, $group);
            $p = pnl($from, $to);
            $note = 'Revenue is counted once, when invoiced. Cash Received shows payments actually collected and is not added to revenue. Gross profit: Rs. '
                . number_format($p['gross_profit'], 0) . ' (after direct costs). Net margin: ' . $p['margin'] . '%.';
            break;
        case 'customer-outstanding':
            $bal = balance_sql();
            $cols = [col('code', 'Code'), col('name', 'Customer'), col('mobile', 'Mobile', 'phone'), col('area', 'Area'), col('billed', 'Total Billed', 'money'),
                col('paid', 'Total Paid', 'money'), col('balance', 'Outstanding', 'money'), col('last_payment', 'Last Payment', 'date')];
            $rows = all("SELECT * FROM (SELECT c.code, c.name, c.mobile, a.name area,
                    c.opening_balance + COALESCE((SELECT SUM(total) FROM sales s WHERE s.customer_id = c.id AND s.status='active'),0) billed,
                    COALESCE((SELECT SUM(amount) FROM payments p WHERE p.customer_id = c.id AND p.status='active'),0) paid, $bal balance,
                    COALESCE((SELECT SUM(d_customer) FROM bottle_movements m WHERE m.customer_id = c.id AND m.status='active'),0) bottles,
                    (SELECT MAX(payment_date) FROM payments p WHERE p.customer_id = c.id AND p.status='active') last_payment
                  FROM customers c LEFT JOIN areas a ON a.id = c.area_id) x WHERE ABS(balance) > 0.004 ORDER BY balance DESC");
            $note = 'Current balances (all time). Negative amounts are advance payments.';
            break;
        case 'customer-payments':
            $cols = [col('payment_date', 'Date', 'date'), col('receipt_no', 'Receipt'), col('customer', 'Customer'), col('invoice_no', 'Invoice'),
                col('method', 'Method'), col('reference', 'Reference'), col('received_by', 'Received By'), col('amount', 'Amount', 'money')];
            $rows = all("SELECT p.payment_date, p.receipt_no, COALESCE(c.name, s.walk_in_name, 'Walk-in') customer, i.invoice_no, p.method, p.reference, st.name received_by, p.amount
                FROM payments p LEFT JOIN customers c ON c.id = p.customer_id LEFT JOIN invoices i ON i.id = p.invoice_id LEFT JOIN sales s ON s.id = p.sale_id
                LEFT JOIN staff st ON st.id = p.received_by
                WHERE p.status='active' AND p.payment_date BETWEEN ? AND ?" . ($cid ? ' AND p.customer_id = ' . $cid : '') . ' ORDER BY p.payment_date, p.id', [$from, $to]);
            break;
        case 'unpaid-invoices':
            $cols = [col('invoice_no', 'Invoice'), col('invoice_date', 'Date', 'date'), col('customer', 'Customer'), col('mobile', 'Mobile', 'phone'),
                col('total', 'Total', 'money'), col('paid_amount', 'Paid', 'money'), col('balance', 'Balance', 'money'), col('status', 'Status'), col('days', 'Days Old', 'int')];
            $rows = all("SELECT i.invoice_no, i.invoice_date, c.name customer, c.mobile, i.total, i.paid_amount, i.balance, i.status, DATEDIFF(?, i.invoice_date) days
                FROM invoices i LEFT JOIN customers c ON c.id = i.customer_id WHERE i.status IN ('unpaid','partial') AND i.invoice_date BETWEEN ? AND ?
                ORDER BY i.invoice_date, i.id", [today(), $from, $to]);
            break;
        case 'bottle-movements':
            $cols = [col('code', 'Code'), col('customer', 'Customer'), col('product', 'Product'), col('pets', 'Pets', 'int'), col('loose', 'Loose Bottles', 'int'),
                col('bottles', 'Total Bottles', 'int'), col('value', 'Sales Value', 'money'), col('last_sale', 'Last Sale', 'date')];
            $rows = all("SELECT COALESCE(c.code, '') code, COALESCE(c.name, 'Walk-in customers') customer, bt.name product,
                    SUM(IF(si.unit='pet', si.qty, 0)) pets, SUM(IF(si.unit='bottle', si.qty, 0)) loose, SUM(si.bottles) bottles,
                    SUM(si.line_total) value, MAX(s.sale_date) last_sale
                FROM sale_items si JOIN sales s ON s.id = si.sale_id JOIN bottle_types bt ON bt.id = si.bottle_type_id LEFT JOIN customers c ON c.id = s.customer_id
                WHERE s.status='active' AND s.sale_date BETWEEN ? AND ?" . ($cid ? ' AND s.customer_id = ' . $cid : '') . "
                GROUP BY c.id, c.code, c.name, bt.id, bt.name ORDER BY bt.sort_order, pets DESC, bottles DESC", [$from, $to]);
            $note = '1 pet = a carton of bottles (pet size is set per product in Settings → Products & prices).';
            break;
        case 'bottle-stock':
            $cols = [col('product', 'Product'), col('pack', 'Bottles / Pet'), col('ready', 'Ready to Sell'), col('ready_bottles', 'Ready (Bottles)', 'int'),
                col('empty', 'Empty Bottles', 'int'), col('damaged', 'Damaged', 'int'), col('lost', 'Lost', 'int'),
                col('purchased', 'Added (Period)'), col('filled', 'Filled (Period)'), col('sold', 'Sold (Period)')];
            foreach (all('SELECT id, name, pack_size FROM bottle_types ORDER BY sort_order, id') as $t) {
                $pk = (int)$t['pack_size'];
                $per = one("SELECT COALESCE(SUM(CASE WHEN type='purchase' THEN qty END),0) purchased, COALESCE(SUM(CASE WHEN type='fill' THEN qty END),0) filled,
                    COALESCE(SUM(CASE WHEN type='delivery' THEN qty END),0) sold
                    FROM bottle_movements WHERE bottle_type_id = ? AND status='active' AND movement_date BETWEEN ? AND ?", [$t['id'], $from, $to]);
                $lv = stock_levels((int)$t['id']);
                $rows[] = ['product' => $t['name'], 'pack' => $pk, 'ready' => fmt_pack($lv['full'], $pk), 'ready_bottles' => $lv['full'], 'empty' => $lv['empty'],
                    'damaged' => $lv['damaged'], 'lost' => $lv['lost'], 'purchased' => fmt_pack((int)$per['purchased'], $pk),
                    'filled' => fmt_pack((int)$per['filled'], $pk), 'sold' => fmt_pack((int)$per['sold'], $pk)];
            }
            $note = 'Stock is counted in bottles and shown as pets + loose bottles. Period columns cover the selected dates.';
            break;
        case 'customer-sales':
            $cols = [col('code', 'Code'), col('customer', 'Customer'), col('area', 'Area'), col('invoices', 'Invoices', 'int'), col('pets', 'Pets', 'int'), col('bottles', 'Total Bottles', 'int'),
                col('total', 'Sales Total', 'money'), col('paid', 'Paid on These', 'money'), col('balance', 'Unpaid on These', 'money')];
            $rows = all("SELECT c.code, COALESCE(c.name, 'Walk-in customers') customer, a.name area, COUNT(*) invoices,
                    SUM((SELECT SUM(IF(unit='pet', qty, 0)) FROM sale_items WHERE sale_id = s.id)) pets,
                    SUM((SELECT SUM(bottles) FROM sale_items WHERE sale_id = s.id)) bottles, SUM(s.total) total, SUM(i.paid_amount) paid, SUM(i.balance) balance
                FROM sales s JOIN invoices i ON i.sale_id = s.id LEFT JOIN customers c ON c.id = s.customer_id LEFT JOIN areas a ON a.id = c.area_id
                WHERE s.status='active' AND s.sale_date BETWEEN ? AND ? GROUP BY c.id, c.code, c.name, a.name ORDER BY total DESC", [$from, $to]);
            break;
        case 'area-sales':
            $cols = [col('area', 'Area / Sector'), col('customers', 'Customers', 'int'), col('invoices', 'Invoices', 'int'), col('pets', 'Pets', 'int'), col('bottles', 'Total Bottles', 'int'), col('total', 'Sales Total', 'money')];
            $rows = all("SELECT COALESCE(a.name, 'Walk-in / No area') area, COUNT(DISTINCT s.customer_id) customers, COUNT(*) invoices,
                    SUM((SELECT SUM(IF(unit='pet', qty, 0)) FROM sale_items WHERE sale_id = s.id)) pets,
                    SUM((SELECT SUM(bottles) FROM sale_items WHERE sale_id = s.id)) bottles, SUM(s.total) total
                FROM sales s LEFT JOIN customers c ON c.id = s.customer_id LEFT JOIN areas a ON a.id = c.area_id
                WHERE s.status='active' AND s.sale_date BETWEEN ? AND ? GROUP BY a.id, a.name ORDER BY total DESC", [$from, $to]);
            break;
        case 'rider-performance':
            $cols = [col('name', 'Staff'), col('job_role', 'Role'), col('active_days', 'Days Active', 'int'), col('sales_count', 'Deliveries', 'int'),
                col('pets_sold', 'Pets Sold', 'int'), col('bottles_delivered', 'Total Bottles', 'int'), col('sales_total', 'Sales Value', 'money'), col('collected', 'Cash Collected', 'money')];
            $rows = rider_performance($from, $to);
            break;
        case 'vendor-payments':
            $cols = [col('payment_date', 'Date', 'date'), col('voucher_no', 'Voucher'), col('vendor', 'Vendor'), col('method', 'Method'), col('reference', 'Reference'), col('amount', 'Amount', 'money')];
            $rows = all("SELECT vp.payment_date, vp.voucher_no, v.name vendor, vp.method, vp.reference, vp.amount FROM vendor_payments vp JOIN vendors v ON v.id = vp.vendor_id
                WHERE vp.status='active' AND vp.payment_date BETWEEN ? AND ? ORDER BY vp.payment_date, vp.id", [$from, $to]);
            $vb = vendor_balance_sql();
            $owed = (float)val("SELECT COALESCE(SUM(CASE WHEN b > 0 THEN b END),0) FROM (SELECT $vb b FROM vendors v) x");
            $note = 'Total currently payable to vendors: Rs. ' . number_format($owed, 0) . '.';
            break;
        case 'cash-flow':
            $cols = [col('date', 'Date', 'date'), col('inflow', 'Customer Payments In', 'money'), col('expenses', 'Expenses Out', 'money'),
                col('vendor', 'Vendor Payments Out', 'money'), col('net', 'Net Cash Flow', 'money'), col('position', 'Cash + Bank', 'money')];
            $b = [];
            $add = function (string $sql, string $k) use (&$b, $from, $to) { foreach (all($sql, [$from, $to]) as $r) $b[$r['d']][$k] = (float)$r['v']; };
            $add("SELECT payment_date d, SUM(amount) v FROM payments WHERE status='active' AND payment_date BETWEEN ? AND ? GROUP BY d", 'inflow');
            $add("SELECT expense_date d, SUM(amount) v FROM expenses WHERE status='active' AND expense_date BETWEEN ? AND ? GROUP BY d", 'expenses');
            $add("SELECT payment_date d, SUM(amount) v FROM vendor_payments WHERE status='active' AND payment_date BETWEEN ? AND ? GROUP BY d", 'vendor');
            ksort($b);
            $start = cash_position(date('Y-m-d', strtotime($from . ' -1 day')));
            $pos = $start['cash_in_hand'] + $start['bank_balance'];
            foreach ($b as $d => $v) {
                $net = ($v['inflow'] ?? 0) - ($v['expenses'] ?? 0) - ($v['vendor'] ?? 0);
                $pos += $net;
                $rows[] = ['date' => $d, 'inflow' => $v['inflow'] ?? 0, 'expenses' => $v['expenses'] ?? 0, 'vendor' => $v['vendor'] ?? 0, 'net' => money($net), 'position' => money($pos)];
            }
            $end = cash_position($to);
            $note = 'Opening cash + bank: Rs. ' . number_format($start['cash_in_hand'] + $start['bank_balance'], 0) . '. Closing cash in hand: Rs. '
                . number_format($end['cash_in_hand'], 0) . ', bank/digital: Rs. ' . number_format($end['bank_balance'], 0) . '. Unpaid invoices are not counted as cash.';
            break;
    }

    $totals = [];
    foreach ($cols as $c) {
        if (in_array($c['type'], ['money', 'int'], true) && !in_array($c['key'], ['position', 'days'], true)) {
            $totals[$c['key']] = array_sum(array_map(fn($r) => (float)($r[$c['key']] ?? 0), $rows));
        }
    }
    respond(['key' => $action, 'title' => REPORTS[$action], 'from' => $from, 'to' => $to, 'columns' => $cols, 'rows' => $rows, 'totals' => $totals, 'note' => $note]);
}
