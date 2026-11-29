<?php
// One-time installer: connects to MySQL, creates tables, seeds defaults and the first admin account.
declare(strict_types=1);
date_default_timezone_set('Asia/Karachi');
header('X-Content-Type-Options: nosniff');

$cfgFile = __DIR__ . '/config.php';
require __DIR__ . '/lib/env.php';
$envCfg = load_db_config();
$fromEnv = $envCfg && $envCfg['source'] === '.env';
$h = fn($v) => htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');

function installed(?array $c): bool {
    if (!$c) return false;
    try {
        $pdo = new PDO("mysql:host={$c['db_host']};dbname={$c['db_name']};charset=utf8mb4" . (!empty($c['db_port']) ? ';port=' . (int)$c['db_port'] : ''), $c['db_user'], $c['db_pass']);
        return (int)$pdo->query('SELECT COUNT(*) FROM users')->fetchColumn() > 0;
    } catch (Throwable $e) { return false; }
}

$error = ''; $done = false;
$v = array_merge(['db_host' => 'localhost', 'db_port' => '3306', 'db_name' => '', 'db_user' => '', 'business_name' => 'ZAHH',
    'business_phone' => '0371 1353951', 'business_address' => 'Chakwal, Punjab, Pakistan', 'business_email' => 'info@zahhbeverages.com', 'admin_name' => '', 'admin_user' => 'admin', 'stock_large' => '0', 'stock_small' => '0',
    'large_price' => '', 'small_price' => ''], array_map(fn($x) => is_string($x) ? trim($x) : '', $_POST));

if (installed($envCfg)) {
    $locked = true;
} else {
    $locked = false;
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        try {
            if ($fromEnv) { $v['db_host'] = $envCfg['db_host']; $v['db_port'] = (string)$envCfg['db_port']; $v['db_name'] = $envCfg['db_name']; $v['db_user'] = $envCfg['db_user']; }
            foreach (['db_host', 'db_name', 'db_user', 'admin_name', 'admin_user'] as $k) if ($v[$k] === '') throw new Exception('Please fill in all required fields.');
            $pass = (string)($_POST['admin_pass'] ?? '');
            if (strlen($pass) < 8) throw new Exception('Admin password must be at least 8 characters.');
            if (!preg_match('/^[a-z0-9._-]{3,60}$/', strtolower($v['admin_user']))) throw new Exception('Admin username may only use letters, numbers, dot, dash and underscore.');
            $cfg = ['db_host' => $v['db_host'], 'db_port' => (int)$v['db_port'] ?: 3306, 'db_name' => $v['db_name'], 'db_user' => $v['db_user'],
                'db_pass' => $fromEnv ? $envCfg['db_pass'] : (string)($_POST['db_pass'] ?? ''), 'debug' => false];
            try {
                $pdo = new PDO("mysql:host={$cfg['db_host']};port={$cfg['db_port']};dbname={$cfg['db_name']};charset=utf8mb4", $cfg['db_user'], $cfg['db_pass'],
                    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
            } catch (PDOException $e) {
                throw new Exception('Could not connect to the database. Check the database name, user and password in cPanel → MySQL Databases, and that the user is added to the database with ALL PRIVILEGES. (' . $e->getMessage() . ')');
            }
            $pdo->exec("SET time_zone = '+05:00'");
            $schema = file_get_contents(__DIR__ . '/schema.sql');
            foreach (array_filter(array_map('trim', explode(';', preg_replace('/^--.*$/m', '', $schema)))) as $stmt) $pdo->exec($stmt);

            $pdo->beginTransaction();
            $set = $pdo->prepare('INSERT INTO settings (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)');
            foreach ([
                'business_name' => $v['business_name'] ?: 'ZAHH', 'business_tagline' => 'Natural & Pure Drinking Water', 'business_phone' => $v['business_phone'],
                'business_whatsapp' => $v['business_phone'], 'business_address' => $v['business_address'], 'business_email' => $v['business_email'],
                'invoice_prefix' => 'ZAHH-', 'invoice_footer' => 'Thank you for choosing ZAHH! Please return empty bottles on your next delivery.',
                'bottle_alert_days' => '7', 'enforce_stock' => '0', 'opening_cash' => '0', 'opening_bank' => '0', 'email_enabled' => '0', 'email_from' => '',
                'public_url' => '', 'schema_version' => '2',
            ] as $k => $val) $set->execute([$k, $val]);

            if ((int)$pdo->query('SELECT COUNT(*) FROM bottle_types')->fetchColumn() === 0) {
                $bt = $pdo->prepare('INSERT INTO bottle_types (name, size_label, pack_size, default_price, bottle_price, returnable, sort_order) VALUES (?, ?, ?, ?, ?, 0, ?)');
                $mv = $pdo->prepare("INSERT INTO bottle_movements (movement_date, type, bottle_type_id, qty, d_full, notes) VALUES (CURDATE(), 'opening', ?, ?, ?, 'Opening stock at installation')");
                foreach ([['1.5 Litre', '1.5 L', 6, 'large_price', 'stock_large', 1], ['500 ml', '500 ml', 12, 'small_price', 'stock_small', 2]] as [$n, $sz, $pack, $pk, $sk, $sort]) {
                    $pet = max(0, (float)$v[$pk]);
                    $bt->execute([$n, $sz, $pack, $pet, round($pet / $pack, 2), $sort]);
                    $bottles = max(0, (int)$v[$sk]) * $pack;
                    if ($bottles) $mv->execute([(int)$pdo->lastInsertId(), $bottles, $bottles]);
                }
            }
            $cat = $pdo->prepare('INSERT IGNORE INTO expense_categories (name, is_direct_cost) VALUES (?, ?)');
            foreach ([['Staff salaries', 0], ['Fuel and delivery', 0], ['Vehicle maintenance', 0], ['PET bottles', 1], ['Water filling', 1], ['Bottle caps', 1],
                ['Electricity', 0], ['Rent', 0], ['Machinery maintenance', 0], ['Marketing', 0], ['Office expenses', 0], ['Other expenses', 0]] as [$n, $d]) $cat->execute([$n, $d]);

            $pdo->prepare("INSERT INTO users (name, username, password_hash, role) VALUES (?, ?, ?, 'admin')")
                ->execute([$v['admin_name'], strtolower($v['admin_user']), password_hash($pass, PASSWORD_DEFAULT)]);
            $pdo->prepare("INSERT INTO audit_logs (user_name, action, entity, details) VALUES ('installer', 'install', 'system', ?)")
                ->execute([json_encode(['business' => $v['business_name']])]);
            $pdo->commit();

            if (!$fromEnv) {
            $php = "<?php\n// Generated by install.php on " . date('d-m-Y H:i') . ". Keep this file private.\nreturn " . var_export($cfg, true) . ";\n";
            if (@file_put_contents($cfgFile, $php) === false) throw new Exception('Database is ready, but config.php could not be written. Check folder permissions (755) for the api folder.');
            @chmod($cfgFile, 0640);
            }
            $done = true;
            $removed = @unlink(__FILE__); // setup is one-time: remove this file automatically
        } catch (Throwable $e) {
            if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
            $error = $e->getMessage();
        }
    }
}
?><!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Set up ZAHH Management Portal</title>
<style>
:root{--navy:#152759;--bg:#eef3f9;--line:#d7e0ec;--text:#14213d;--muted:#5b6b82;--green:#16a34a;--red:#dc2626}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:var(--bg);color:var(--text)}
header{background:var(--navy);color:#fff;padding:22px 16px}header h1{margin:0 auto;max-width:720px;font-size:20px}
main{max-width:720px;margin:20px auto;padding:0 16px 40px}.card{background:#fff;border-radius:16px;padding:20px;margin-bottom:16px;box-shadow:0 4px 20px rgba(11,42,91,.06)}
h2{font-size:16px;margin:0 0 12px}label{display:block;font-size:13px;font-weight:600;margin:10px 0 4px}
input{width:100%;padding:11px 12px;border:1px solid var(--line);border-radius:10px;font-size:15px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
@media(max-width:560px){.grid{grid-template-columns:1fr}}button,.btn{background:var(--navy);color:#fff;border:0;border-radius:12px;padding:13px 18px;font-size:15px;font-weight:600;cursor:pointer;text-decoration:none;display:inline-block}
.err{background:#fef2f2;color:var(--red);border:1px solid #fecaca;padding:12px;border-radius:10px;margin-bottom:16px}.ok{color:var(--green)}p.hint{color:var(--muted);font-size:13px;margin:4px 0}
</style></head><body>
<header><h1>ZAHH Management Portal · Setup</h1></header>
<main>
<?php if ($locked): ?>
  <div class="card"><h2>Already installed</h2><p>The portal is already set up. For security, delete <b>api/install.php</b> from your hosting using cPanel File Manager.</p><a class="btn" href="../">Open the portal</a></div>
<?php elseif ($done): ?>
  <div class="card"><h2 class="ok">✓ Installation complete</h2>
  <p>Your database tables are created and your admin account is ready.</p>
  <?php if (!empty($removed)): ?><p>For security this setup page has deleted itself.</p>
  <?php else: ?><p><b>Important:</b> delete <b>api/install.php</b> now using cPanel File Manager.</p><?php endif; ?>
  <a class="btn" href="../">Log in to the portal</a></div>
<?php else: ?>
  <?php if ($error): ?><div class="err"><?= $h($error) ?></div><?php endif; ?>
  <form method="post" autocomplete="off">
    <?php if ($fromEnv): ?>
    <div class="card"><h2>1. Database</h2><p class="ok">✓ Using the database from <b>api/.env</b>: <b><?= $h($envCfg['db_name']) ?></b> (user <?= $h($envCfg['db_user']) ?> @ <?= $h($envCfg['db_host']) ?>)</p></div>
    <?php else: ?>
    <div class="card"><h2>1. Database (from cPanel → MySQL Databases)</h2>
      <div class="grid">
        <div><label>Database host</label><input name="db_host" value="<?= $h($v['db_host']) ?>" required><p class="hint">Usually <b>localhost</b> on cPanel.</p></div>
        <div><label>Port</label><input name="db_port" value="<?= $h($v['db_port']) ?>"></div>
        <div><label>Database name</label><input name="db_name" value="<?= $h($v['db_name']) ?>" required></div>
        <div><label>Database user</label><input name="db_user" value="<?= $h($v['db_user']) ?>" required></div>
      </div>
      <label>Database password</label><input type="password" name="db_pass" autocomplete="new-password">
    </div>
    <?php endif; ?>
    <div class="card"><h2>2. Business</h2>
      <div class="grid">
        <div><label>Business name</label><input name="business_name" value="<?= $h($v['business_name']) ?>"></div>
        <div><label>Business phone / WhatsApp</label><input name="business_phone" value="<?= $h($v['business_phone']) ?>" placeholder="0300 1234567"></div>
      </div>
      <div class="grid"><div><label>Business address</label><input name="business_address" value="<?= $h($v['business_address']) ?>"></div>
      <div><label>Business email</label><input name="business_email" value="<?= $h($v['business_email']) ?>"></div></div>
      <div class="grid">
        <div><label>1.5 L — price per pet (6 bottles), Rs.</label><input name="large_price" inputmode="decimal" value="<?= $h($v['large_price']) ?>"></div>
        <div><label>500 ml — price per pet (12 bottles), Rs.</label><input name="small_price" inputmode="decimal" value="<?= $h($v['small_price']) ?>"></div>
        <div><label>1.5 L pets in stock now</label><input name="stock_large" inputmode="numeric" value="<?= $h($v['stock_large']) ?>"></div>
        <div><label>500 ml pets in stock now</label><input name="stock_small" inputmode="numeric" value="<?= $h($v['stock_small']) ?>"></div>
      </div>
      <p class="hint">You can change prices, sizes and stock later in Settings and Inventory.</p>
    </div>
    <div class="card"><h2>3. Admin account</h2>
      <div class="grid">
        <div><label>Your name</label><input name="admin_name" value="<?= $h($v['admin_name']) ?>" required></div>
        <div><label>Username</label><input name="admin_user" value="<?= $h($v['admin_user']) ?>" required></div>
      </div>
      <label>Password (min 8 characters)</label><input type="password" name="admin_pass" minlength="8" required autocomplete="new-password">
    </div>
    <button type="submit">Install portal</button>
  </form>
<?php endif; ?>
</main></body></html>
