<?php
declare(strict_types=1);

function business_info(): array {
    return [
        'business_name' => setting('business_name', 'ZAHH'),
        'business_tagline' => setting('business_tagline', 'Natural & Pure Drinking Water'),
        'business_phone' => setting('business_phone', ''),
        'business_whatsapp' => setting('business_whatsapp', ''),
        'business_email' => setting('business_email', ''),
        'business_address' => setting('business_address', ''),
        'logo' => setting('logo', ''),
        'invoice_footer' => setting('invoice_footer', 'Thank you for choosing ZAHH!'),
        'bottle_alert_days' => (int)setting('bottle_alert_days', '7'),
        'enforce_stock' => setting('enforce_stock', '0') === '1',
        'email_enabled' => setting('email_enabled', '0') === '1',
    ];
}

function route_auth(string $method, ?int $id, string $action): void {
    start_session();
    if ($action === 'login' && $method === 'POST') {
        $b = body();
        $username = s($b['username'] ?? '', 60, true, 'Username');
        $password = (string)($b['password'] ?? '');
        $u = one('SELECT * FROM users WHERE username = ?', [$username]);
        if ($u && $u['locked_until'] && strtotime($u['locked_until']) > time()) {
            throw new ApiError('Too many failed attempts. Try again in a few minutes.', 429);
        }
        if (!$u || !$u['active'] || !password_verify($password, $u['password_hash'])) {
            if ($u) {
                $f = (int)$u['failed_logins'] + 1;
                q('UPDATE users SET failed_logins = ?, locked_until = ? WHERE id = ?', [$f >= 5 ? 0 : $f, $f >= 5 ? date('Y-m-d H:i:s', time() + 600) : null, $u['id']]);
            }
            usleep(300000);
            throw new ApiError('Wrong username or password.', 401);
        }
        if (password_needs_rehash($u['password_hash'], PASSWORD_DEFAULT)) {
            q('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash($password, PASSWORD_DEFAULT), $u['id']]);
        }
        session_regenerate_id(true);
        $_SESSION['uid'] = (int)$u['id'];
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
        q('UPDATE users SET failed_logins = 0, locked_until = NULL, last_login = NOW() WHERE id = ?', [$u['id']]);
        audit('login', 'user', (int)$u['id']);
        respond(me_payload());
    }
    if ($action === 'logout' && $method === 'POST') {
        $_SESSION = [];
        session_destroy();
        respond(true);
    }
    if ($action === 'me' && $method === 'GET') {
        db()->query('SELECT 1 FROM users LIMIT 1'); // reports "not installed" if tables are missing
        if (!current_user()) throw new ApiError('Please log in.', 401);
        respond(me_payload());
    }
    if ($action === 'password' && $method === 'POST') {
        $u = require_login();
        $b = body();
        $cur = one('SELECT password_hash FROM users WHERE id = ?', [$u['id']]);
        if (!password_verify((string)($b['current'] ?? ''), $cur['password_hash'])) throw new ApiError('Current password is wrong.', 422);
        $new = (string)($b['new'] ?? '');
        if (strlen($new) < 8) throw new ApiError('New password must be at least 8 characters.', 422);
        q('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash($new, PASSWORD_DEFAULT), $u['id']]);
        audit('password_change', 'user', (int)$u['id']);
        respond(true);
    }
}

function me_payload(): array {
    $u = current_user();
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
    return ['user' => $u, 'csrf' => $_SESSION['csrf'], 'business' => business_info()];
}
