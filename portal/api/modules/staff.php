<?php
declare(strict_types=1);

function route_staff(string $method, ?int $id, string $action): void {
    if ($method === 'GET' && $action === 'performance') {
        require_login();
        [$from, $to] = range_from_query();
        respond(rider_performance($from, $to));
    }
    if ($method === 'GET' && !$id) {
        require_login();
        respond(all("SELECT st.*, (SELECT COUNT(*) FROM users u WHERE u.staff_id = st.id) has_login FROM staff st ORDER BY st.status, st.name"));
    }
    if ($method === 'GET' && $id) {
        require_login();
        $s = one('SELECT * FROM staff WHERE id = ?', [$id]);
        if (!$s) throw new ApiError('Staff member not found.', 404);
        [$from, $to] = range_from_query();
        $perf = rider_performance($from, $to, $id);
        $s['performance'] = $perf[0] ?? null;
        $s['salary_payments'] = all("SELECT e.id, e.expense_date, e.amount, e.method, e.title FROM expenses e WHERE e.staff_id = ? AND e.status = 'active' ORDER BY e.expense_date DESC LIMIT 100", [$id]);
        respond($s);
    }
    require_role('manager');
    $b = body();
    $cnic = s($b['cnic'] ?? '', 20);
    if ($cnic !== null && !preg_match('/^\d{5}-?\d{7}-?\d$/', $cnic)) throw new ApiError('CNIC must look like 12345-1234567-1.', 422);
    if ($cnic !== null) { $d = preg_replace('/\D/', '', $cnic); $cnic = substr($d, 0, 5) . '-' . substr($d, 5, 7) . '-' . substr($d, 12); }
    $row = [
        'name' => s($b['name'] ?? '', 120, true, 'Staff name'),
        'phone' => phone($b['phone'] ?? '', 'Phone number'),
        'cnic' => $cnic,
        'job_role' => s($b['job_role'] ?? '', 60) ?? 'Rider',
        'salary' => num($b['salary'] ?? 0, 'Salary'),
        'joining_date' => date_($b['joining_date'] ?? '', 'Joining date', false),
        'status' => enum_($b['status'] ?? '', ['active', 'inactive'], 'Status', 'active'),
        'notes' => s($b['notes'] ?? '', 2000),
    ];
    if ($method === 'POST' && !$id) { $nid = insert('staff', $row); audit('create', 'staff', $nid, $row); respond(['id' => $nid], 201); }
    if ($method === 'PUT' && $id) {
        $old = one('SELECT * FROM staff WHERE id = ?', [$id]);
        if (!$old) throw new ApiError('Staff member not found.', 404);
        update('staff', $id, $row); audit('update', 'staff', $id, ['before' => $old, 'after' => $row]); respond(true);
    }
}

function rider_performance(string $from, string $to, ?int $only = null): array {
    $w = $only ? 'WHERE st.id = ?' : "WHERE st.status = 'active' OR st.id IN (SELECT rider_id FROM sales WHERE sale_date BETWEEN ? AND ? AND rider_id IS NOT NULL)";
    $p = [$from, $to, $from, $to, $from, $to, $from, $to, $from, $to, $from, $to, $from, $to];
    $p = array_merge($p, $only ? [$only] : [$from, $to]);
    return all("SELECT st.id, st.name, st.job_role, st.phone,
        (SELECT COUNT(*) FROM sales s WHERE s.rider_id = st.id AND s.status='active' AND s.sale_date BETWEEN ? AND ?) sales_count,
        (SELECT COALESCE(SUM(s.total),0) FROM sales s WHERE s.rider_id = st.id AND s.status='active' AND s.sale_date BETWEEN ? AND ?) sales_total,
        (SELECT COALESCE(SUM(p.amount),0) FROM payments p WHERE p.received_by = st.id AND p.status='active' AND p.payment_date BETWEEN ? AND ?) collected,
        (SELECT COALESCE(SUM(m.qty),0) FROM bottle_movements m WHERE m.staff_id = st.id AND m.type='delivery' AND m.status='active' AND m.movement_date BETWEEN ? AND ?) bottles_delivered,
        (SELECT COALESCE(SUM(IF(si.unit='pet', si.qty, 0)),0) FROM sale_items si JOIN sales s ON s.id = si.sale_id WHERE s.rider_id = st.id AND s.status='active' AND s.sale_date BETWEEN ? AND ?) pets_sold,
        (SELECT COALESCE(SUM(m.qty),0) FROM bottle_movements m WHERE m.staff_id = st.id AND m.type='return' AND m.status='active' AND m.movement_date BETWEEN ? AND ?) bottles_returned,
        (SELECT COUNT(DISTINCT s.sale_date) FROM sales s WHERE s.rider_id = st.id AND s.status='active' AND s.sale_date BETWEEN ? AND ?) active_days
      FROM staff st $w ORDER BY sales_total DESC, st.name", $p);
}
