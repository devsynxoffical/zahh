<?php
// Database settings: read from api/.env (preferred) or api/config.php (written by install.php).
declare(strict_types=1);

function parse_env_file(string $file): array {
    $out = [];
    foreach (preg_split('/\r\n|\n|\r/', (string)file_get_contents($file)) as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#' || !str_contains($line, '=')) continue;
        [$k, $v] = array_map('trim', explode('=', $line, 2));
        if (strlen($v) >= 2 && ($v[0] === '"' || $v[0] === "'") && substr($v, -1) === $v[0]) {
            $v = substr($v, 1, -1); // quoted: keep everything inside exactly
        } else {
            $v = preg_replace('/\s+#.*$/', '', $v); // inline comment on unquoted values
        }
        $out[$k] = $v;
    }
    return $out;
}

/** Returns ['db_host','db_port','db_name','db_user','db_pass','debug','source'] or null if not configured. */
function load_db_config(): ?array {
    $env = __DIR__ . '/../.env';
    if (is_file($env)) {
        $e = parse_env_file($env);
        if (!empty($e['DB_NAME']) && !empty($e['DB_USER'])) {
            return [
                'db_host' => $e['DB_HOST'] ?? 'localhost',
                'db_port' => (int)($e['DB_PORT'] ?? 3306) ?: 3306,
                'db_name' => $e['DB_NAME'],
                'db_user' => $e['DB_USER'],
                'db_pass' => $e['DB_PASS'] ?? ($e['DB_PASSWORD'] ?? ''),
                'debug' => in_array(strtolower($e['APP_DEBUG'] ?? ''), ['1', 'true', 'yes'], true),
                'source' => '.env',
            ];
        }
    }
    $php = __DIR__ . '/../config.php';
    if (is_file($php)) return (require $php) + ['source' => 'config.php'];
    return null;
}
