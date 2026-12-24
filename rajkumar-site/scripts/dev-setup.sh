#!/usr/bin/env bash
# Local development install of RajkumarRamkerathPA.com.
#
# Needs: PHP 8+, a MySQL/MariaDB database, WordPress core and WP-CLI.
#   WP_DIR   where WordPress lives (default ./.wp)
#   WP_URL   local address (default http://localhost:8080)
#   DB_*     database settings
# Then serve it with:  php -S localhost:8080 -t "$WP_DIR"
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WP_DIR="${WP_DIR:-$ROOT/.wp}"
WP_URL="${WP_URL:-http://localhost:8080}"
WP="${WP_CLI:-wp} --path=$WP_DIR --allow-root"

[ -f "$WP_DIR/wp-load.php" ] || { echo "Put WordPress core in $WP_DIR first (wp core download --path=$WP_DIR)"; exit 1; }

if [ ! -f "$WP_DIR/wp-config.php" ]; then
  $WP config create --dbname="${DB_NAME:-rrwp}" --dbuser="${DB_USER:-rr}" --dbpass="${DB_PASS:-rrpass}" --dbhost="${DB_HOST:-localhost}" --skip-check
fi
$WP core is-installed 2>/dev/null || $WP core install --url="$WP_URL" --title="Rajkumar Ramkerath, P.A." \
  --admin_user="${ADMIN_USER:-admin}" --admin_password="${ADMIN_PASS:-change-me}" --admin_email="${ADMIN_EMAIL:-admin@example.com}" --skip-email

# Theme and plugin are linked, so edits in this repository show immediately.
ln -sfn "$ROOT/theme/rr-luxury" "$WP_DIR/wp-content/themes/rr-luxury"
ln -sfn "$ROOT/plugin/rr-core"  "$WP_DIR/wp-content/plugins/rr-core"
$WP theme activate rr-luxury
$WP plugin activate rr-core

$WP option update blogdescription "South Florida Luxury Residential & Commercial Real Estate Advisor"
$WP option update timezone_string "America/New_York"
$WP rewrite structure '/%postname%/' --hard
$WP post delete 1 2 --force 2>/dev/null || true   # sample post and page

$WP eval-file "$ROOT/scripts/import-pages.php"
$WP eval-file "$ROOT/scripts/setup-menus.php"
$WP rewrite flush --hard
echo "Done: $WP_URL"
