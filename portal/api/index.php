<?php
// Suthra Paani Management Portal - JSON API
// Routes: index.php?r=<resource>[/<id>[/<action>]]
declare(strict_types=1);

require __DIR__ . '/lib/core.php';
require __DIR__ . '/lib/ledger.php';

header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

set_exception_handler(function (Throwable $e) {
    if ($e instanceof ApiError) {
        http_response_code($e->status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => false, 'error' => $e->getMessage()] + $e->extra, JSON_UNESCAPED_UNICODE);
        return;
    }
    $msg = 'Server error. Please try again.';
    if ($e instanceof PDOException && ($e->errorInfo[1] ?? 0) == 1062) $msg = 'This record already exists (duplicate entry).';
    elseif ($e instanceof PDOException && ($e->errorInfo[1] ?? 0) == 1451) $msg = 'This record is linked to other records and cannot be deleted.';
    error_log('[portal] ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    $debug = false;
    try { $debug = !empty(config()['debug']); } catch (Throwable $x) {}
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => false, 'error' => $debug ? $e->getMessage() : $msg], JSON_UNESCAPED_UNICODE);
});

$route = trim((string)($_GET['r'] ?? ''), '/');
$parts = $route === '' ? [] : explode('/', $route);
$resource = $parts[0] ?? '';
$id = isset($parts[1]) && ctype_digit($parts[1]) ? (int)$parts[1] : null;
$action = $id !== null ? ($parts[2] ?? '') : ($parts[1] ?? '');
$method = $_SERVER['REQUEST_METHOD'];

$modules = [
    'auth' => 'auth', 'lookups' => 'settings', 'settings' => 'settings', 'bottle-types' => 'settings',
    'areas' => 'settings', 'categories' => 'settings', 'users' => 'settings', 'audit' => 'settings', 'backup' => 'settings',
    'customers' => 'customers', 'sales' => 'sales', 'invoices' => 'sales', 'payments' => 'payments',
    'expenses' => 'expenses', 'vendors' => 'vendors', 'purchases' => 'vendors', 'vendor-payments' => 'vendors',
    'staff' => 'staff', 'bottles' => 'bottles', 'orders' => 'orders', 'dashboard' => 'dashboard',
    'accounts' => 'accounts', 'reports' => 'reports', 'mail' => 'settings',
];
if (!isset($modules[$resource])) throw new ApiError('Not found.', 404);
require __DIR__ . '/modules/' . $modules[$resource] . '.php';

$fn = 'route_' . str_replace('-', '_', $resource);
$fn($method, $id, $action);
throw new ApiError('Not found.', 404);
