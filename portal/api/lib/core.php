<?php
// Core helpers: database, JSON responses, validation, auth, audit, numbering.
declare(strict_types=1);

date_default_timezone_set('Asia/Karachi');

class ApiError extends Exception {
    public int $status;
    public array $extra;
    public function __construct(string $msg, int $status = 400, array $extra = []) {
        parent::__construct($msg);
        $this->status = $status;
        $this->extra = $extra;
    }
}

function config(): array {
    static $cfg = null;
    if ($cfg === null) {
        require_once __DIR__ . '/env.php';
        $cfg = load_db_config();
        if ($cfg === null) throw new ApiError('Portal is not installed yet. Open install.php to set it up.', 503, ['code' => 'not_installed']);
    }
    return $cfg;
}

function db(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $c = config();
        $dsn = 'mysql:host=' . $c['db_host'] . ';dbname=' . $c['db_name'] . ';charset=utf8mb4';
        if (!empty($c['db_port'])) $dsn .= ';port=' . (int)$c['db_port'];
        $pdo = new PDO($dsn, $c['db_user'], $c['db_pass'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        $pdo->exec("SET time_zone = '+05:00'");
    }
    return $pdo;
}

function q(string $sql, array $p = []): PDOStatement {
    $st = db()->prepare($sql);
    $st->execute($p);
    return $st;
}
function all(string $sql, array $p = []): array { return q($sql, $p)->fetchAll(); }
function one(string $sql, array $p = []): ?array { $r = q($sql, $p)->fetch(); return $r === false ? null : $r; }
function val(string $sql, array $p = []) { $r = q($sql, $p)->fetchColumn(); return $r === false ? null : $r; }
function insert(string $table, array $row): int {
    $cols = array_keys($row);
    $sql = "INSERT INTO `$table` (`" . implode('`,`', $cols) . "`) VALUES (" . implode(',', array_fill(0, count($cols), '?')) . ")";
    q($sql, array_values($row));
    return (int)db()->lastInsertId();
}
function update(string $table, int $id, array $row): void {
    if (!$row) return;
    $set = implode(',', array_map(fn($c) => "`$c` = ?", array_keys($row)));
    q("UPDATE `$table` SET $set WHERE id = ?", [...array_values($row), $id]);
}

function tx(callable $fn) {
    $pdo = db();
    if ($pdo->inTransaction()) return $fn();
    $pdo->beginTransaction();
    try {
        $r = $fn();
        $pdo->commit();
        return $r;
    } catch (Throwable $e) {
        $pdo->rollBack();
        throw $e;
    }
}

function respond($data, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => $status < 400, 'data' => $data], JSON_UNESCAPED_UNICODE | JSON_PRESERVE_ZERO_FRACTION);
    exit;
}

function body(): array {
    static $b = null;
    if ($b === null) {
        $raw = file_get_contents('php://input');
        $b = $raw ? (json_decode($raw, true) ?? []) : [];
        if (!is_array($b)) $b = [];
        if (!$b && $_POST) $b = $_POST;
    }
    return $b;
}

// ---------- validation ----------
function s($v, int $max = 255, bool $required = false, string $label = 'Field'): ?string {
    $v = is_string($v) || is_numeric($v) ? trim((string)$v) : '';
    if ($v === '') {
        if ($required) throw new ApiError("$label is required.", 422);
        return null;
    }
    if (mb_strlen($v) > $max) throw new ApiError("$label is too long (max $max characters).", 422);
    return $v;
}
function num($v, string $label = 'Amount', float $min = 0, ?float $max = null, bool $required = false): float {
    if ($v === null || $v === '') {
        if ($required) throw new ApiError("$label is required.", 422);
        return 0.0;
    }
    if (!is_numeric($v)) throw new ApiError("$label must be a number.", 422);
    $n = round((float)$v, 2);
    if ($n < $min) throw new ApiError("$label cannot be less than $min.", 422);
    if ($max !== null && $n > $max) throw new ApiError("$label cannot be more than $max.", 422);
    return $n;
}
function int_($v, string $label = 'Quantity', int $min = 0, bool $required = false): int {
    if ($v === null || $v === '') {
        if ($required) throw new ApiError("$label is required.", 422);
        return 0;
    }
    if (!is_numeric($v) || (float)$v != (int)$v) throw new ApiError("$label must be a whole number.", 422);
    $n = (int)$v;
    if ($n < $min) throw new ApiError("$label cannot be less than $min.", 422);
    return $n;
}
function id_($v): ?int { return ($v === null || $v === '' || (int)$v <= 0) ? null : (int)$v; }
function date_($v, string $label = 'Date', bool $required = true): ?string {
    $v = is_string($v) ? trim($v) : '';
    if ($v === '') {
        if ($required) throw new ApiError("$label is required.", 422);
        return null;
    }
    // accept YYYY-MM-DD or DD-MM-YYYY
    if (preg_match('/^(\d{2})-(\d{2})-(\d{4})$/', $v, $m)) $v = "$m[3]-$m[2]-$m[1]";
    $d = DateTime::createFromFormat('Y-m-d', $v);
    if (!$d || $d->format('Y-m-d') !== $v) throw new ApiError("$label is not a valid date.", 422);
    return $v;
}
function enum_($v, array $allowed, string $label, ?string $default = null): string {
    if (($v === null || $v === '') && $default !== null) return $default;
    if (!in_array($v, $allowed, true)) throw new ApiError("$label must be one of: " . implode(', ', $allowed) . '.', 422);
    return $v;
}
const PAY_METHODS = ['Cash', 'Bank Transfer', 'JazzCash', 'Easypaisa', 'Other'];

// Pakistani phone numbers to +92XXXXXXXXXX
function phone($v, string $label = 'Phone'): ?string {
    $v = is_string($v) || is_numeric($v) ? trim((string)$v) : '';
    if ($v === '') return null;
    $d = preg_replace('/\D+/', '', $v);
    if (str_starts_with($d, '0092')) $d = substr($d, 4);
    elseif (str_starts_with($d, '92')) $d = substr($d, 2);
    elseif (str_starts_with($d, '0')) $d = substr($d, 1);
    if (!preg_match('/^\d{9,10}$/', $d)) throw new ApiError("$label must be a valid Pakistani number, e.g. 0300 1234567.", 422);
    return '+92' . $d;
}

function today(): string { return date('Y-m-d'); }
function money(float $v): float { return round($v + 0.0, 2); }

// ---------- settings ----------
function setting(string $k, $default = null) {
    static $cache = null;
    if ($cache === null) {
        $cache = [];
        foreach (all('SELECT k, v FROM settings') as $r) $cache[$r['k']] = $r['v'];
    }
    return $cache[$k] ?? $default;
}
function set_setting(string $k, $v): void {
    q('INSERT INTO settings (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)', [$k, $v === null ? null : (string)$v]);
}

// ---------- numbering ----------
function next_number(string $name, string $prefix, int $pad = 6): string {
    return tx(function () use ($name, $prefix, $pad) {
        q('INSERT IGNORE INTO counters (name, next_val) VALUES (?, 1)', [$name]);
        $n = (int)val('SELECT next_val FROM counters WHERE name = ? FOR UPDATE', [$name]);
        q('UPDATE counters SET next_val = next_val + 1 WHERE name = ?', [$name]);
        return $prefix . str_pad((string)$n, $pad, '0', STR_PAD_LEFT);
    });
}

// ---------- auth ----------
function start_session(): void {
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $secure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    session_name('ZAHHPORTAL');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => $secure, 'httponly' => true, 'samesite' => 'Lax']);
    session_start();
}
function current_user(): ?array {
    start_session();
    if (empty($_SESSION['uid'])) return null;
    static $u = false;
    if ($u === false) {
        $u = one('SELECT id, name, username, email, role, staff_id, active FROM users WHERE id = ?', [$_SESSION['uid']]);
        if (!$u || !$u['active']) { $u = null; $_SESSION = []; }
    }
    return $u;
}
function require_login(): array {
    $u = current_user();
    if (!$u) throw new ApiError('Please log in.', 401);
    // CSRF: state-changing requests must echo the session token in a header
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        $t = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
        if (!hash_equals($_SESSION['csrf'] ?? '', $t)) throw new ApiError('Session expired. Please refresh the page.', 403, ['code' => 'csrf']);
    }
    return $u;
}
const ROLE_RANK = ['employee' => 1, 'manager' => 2, 'admin' => 3];
function require_role(string $min): array {
    $u = require_login();
    if (ROLE_RANK[$u['role']] < ROLE_RANK[$min]) throw new ApiError('You do not have permission for this action.', 403);
    return $u;
}
function uid(): ?int { $u = current_user(); return $u ? (int)$u['id'] : null; }

// ---------- audit ----------
function audit(string $action, string $entity, ?int $id, $details = null): void {
    $u = current_user();
    insert('audit_logs', [
        'user_id' => $u['id'] ?? null,
        'user_name' => $u['name'] ?? 'system',
        'action' => $action,
        'entity' => $entity,
        'entity_id' => $id,
        'details' => $details === null ? null : json_encode($details, JSON_UNESCAPED_UNICODE),
        'ip' => $_SERVER['REMOTE_ADDR'] ?? null,
    ]);
}

// ---------- dates ----------
function range_from_query(?string $defFrom = null, ?string $defTo = null): array {
    $from = isset($_GET['from']) && $_GET['from'] !== '' ? date_($_GET['from'], 'From date') : ($defFrom ?? date('Y-m-01'));
    $to = isset($_GET['to']) && $_GET['to'] !== '' ? date_($_GET['to'], 'To date') : ($defTo ?? today());
    if ($from > $to) throw new ApiError('From date must be before To date.', 422);
    return [$from, $to];
}
function dmy(?string $d): string { return $d ? date('d-m-Y', strtotime($d)) : ''; }
function rs(float $v): string { return 'Rs. ' . number_format($v, 0, '.', ','); }
