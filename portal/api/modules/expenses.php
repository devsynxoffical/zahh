<?php
declare(strict_types=1);

const UPLOAD_TYPES = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'application/pdf' => 'pdf'];

function upload_dir(): string {
    $d = __DIR__ . '/../uploads';
    if (!is_dir($d)) mkdir($d, 0755, true);
    if (!is_file("$d/.htaccess")) file_put_contents("$d/.htaccess", "Require all denied\nDeny from all\n");
    return $d;
}

function expense_row(array $b): array {
    $cat = id_($b['category_id'] ?? null);
    if (!$cat || !one('SELECT id FROM expense_categories WHERE id = ?', [$cat])) throw new ApiError('Select an expense category.', 422);
    return [
        'title' => s($b['title'] ?? '', 160, true, 'Expense title'),
        'category_id' => $cat,
        'amount' => num($b['amount'] ?? null, 'Amount', 0.01, null, true),
        'expense_date' => date_($b['expense_date'] ?? today(), 'Date'),
        'method' => enum_($b['method'] ?? '', PAY_METHODS, 'Payment method', 'Cash'),
        'vendor_id' => id_($b['vendor_id'] ?? null),
        'staff_id' => id_($b['staff_id'] ?? null),
        'paid_to' => s($b['paid_to'] ?? '', 120),
        'description' => s($b['description'] ?? '', 2000),
        'notes' => s($b['notes'] ?? '', 2000),
    ];
}

function route_expenses(string $method, ?int $id, string $action): void {
    if ($method === 'GET' && !$id) {
        require_role('manager');
        [$from, $to] = range_from_query();
        $w = ['e.expense_date BETWEEN ? AND ?']; $p = [$from, $to];
        $w[] = 'e.status = ?'; $p[] = ($_GET['status'] ?? '') === 'deleted' ? 'deleted' : 'active';
        if (!empty($_GET['category_id'])) { $w[] = 'e.category_id = ?'; $p[] = (int)$_GET['category_id']; }
        if (!empty($_GET['vendor_id'])) { $w[] = 'e.vendor_id = ?'; $p[] = (int)$_GET['vendor_id']; }
        if (!empty($_GET['q'])) { $t = '%' . $_GET['q'] . '%'; $w[] = '(e.title LIKE ? OR e.paid_to LIKE ? OR e.description LIKE ?)'; array_push($p, $t, $t, $t); }
        respond(all("SELECT e.*, ec.name category_name, v.name vendor_name, st.name staff_name FROM expenses e
              JOIN expense_categories ec ON ec.id = e.category_id LEFT JOIN vendors v ON v.id = e.vendor_id LEFT JOIN staff st ON st.id = e.staff_id
              WHERE " . implode(' AND ', $w) . ' ORDER BY e.expense_date DESC, e.id DESC LIMIT 3000', $p));
    }
    if ($method === 'GET' && $id && $action === 'attachment') {
        require_role('manager');
        $f = val('SELECT attachment FROM expenses WHERE id = ?', [$id]);
        $path = $f ? upload_dir() . '/' . basename($f) : '';
        if (!$f || !is_file($path)) throw new ApiError('No attachment.', 404);
        $ext = pathinfo($path, PATHINFO_EXTENSION);
        $mime = array_search($ext, UPLOAD_TYPES, true) ?: 'application/octet-stream';
        header('Content-Type: ' . $mime);
        header('Content-Disposition: inline; filename="expense-' . $id . '.' . $ext . '"');
        readfile($path);
        exit;
    }
    if ($method === 'GET' && $id) {
        require_role('manager');
        $e = one('SELECT e.*, ec.name category_name, v.name vendor_name FROM expenses e JOIN expense_categories ec ON ec.id = e.category_id
                  LEFT JOIN vendors v ON v.id = e.vendor_id WHERE e.id = ?', [$id]);
        if (!$e) throw new ApiError('Expense not found.', 404);
        $e['history'] = all("SELECT action, user_name, created_at, details FROM audit_logs WHERE entity = 'expense' AND entity_id = ? ORDER BY id", [$id]);
        respond($e);
    }
    if ($method === 'POST' && $id && $action === 'attachment') {
        require_role('manager');
        if (!one('SELECT id FROM expenses WHERE id = ?', [$id])) throw new ApiError('Expense not found.', 404);
        $f = $_FILES['file'] ?? null;
        if (!$f || $f['error'] !== UPLOAD_ERR_OK) throw new ApiError('Upload failed. Choose a file under 5 MB.', 422);
        if ($f['size'] > 5 * 1024 * 1024) throw new ApiError('File is larger than 5 MB.', 422);
        $mime = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);
        if (!isset(UPLOAD_TYPES[$mime])) throw new ApiError('Only JPG, PNG, WEBP or PDF files are allowed.', 422);
        $name = 'exp_' . $id . '_' . bin2hex(random_bytes(8)) . '.' . UPLOAD_TYPES[$mime];
        if (!move_uploaded_file($f['tmp_name'], upload_dir() . '/' . $name)) throw new ApiError('Could not save the file on the server.', 500);
        $old = val('SELECT attachment FROM expenses WHERE id = ?', [$id]);
        q('UPDATE expenses SET attachment = ? WHERE id = ?', [$name, $id]);
        audit('attach', 'expense', $id, ['file' => $name, 'replaced' => $old]);
        respond(['attachment' => $name]);
    }
    if ($method === 'POST' && !$id) {
        require_role('manager');
        $row = expense_row(body());
        $row['created_by'] = uid();
        $nid = insert('expenses', $row);
        audit('create', 'expense', $nid, $row);
        respond(['id' => $nid], 201);
    }
    if ($method === 'PUT' && $id) {
        require_role('manager');
        $old = one('SELECT * FROM expenses WHERE id = ?', [$id]);
        if (!$old || $old['status'] !== 'active') throw new ApiError('Expense not found.', 404);
        $row = expense_row(body());
        update('expenses', $id, $row);
        audit('update', 'expense', $id, ['before' => $old, 'after' => $row]);
        respond(true);
    }
    if ($method === 'DELETE' && $id) {
        require_role('manager');
        $old = one('SELECT * FROM expenses WHERE id = ?', [$id]);
        if (!$old || $old['status'] !== 'active') throw new ApiError('Expense not found.', 404);
        $reason = s($_GET['reason'] ?? (body()['reason'] ?? ''), 255, true, 'Delete reason');
        q("UPDATE expenses SET status = 'deleted', delete_reason = ? WHERE id = ?", [$reason, $id]);
        audit('delete', 'expense', $id, ['reason' => $reason, 'expense' => $old]);
        respond(true);
    }
}
