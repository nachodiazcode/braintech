#!/bin/bash
# Instala WordPress en ./wordpress (no se versiona) y activa el plugin headless.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WP="$ROOT/wordpress"
PORT="${WP_PORT:-8088}"
DB_NAME="braintech"
DB_USER="$(whoami)"
ADMIN_USER="braintech"
ADMIN_EMAIL="contacto@braintech.lat"
URL="http://127.0.0.1:${PORT}"

export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

if ! command -v php >/dev/null || ! command -v wp >/dev/null || ! command -v mysql >/dev/null; then
  echo "Faltan php, wp o mysql. Instala con: brew install php mariadb wp-cli" >&2
  exit 1
fi

WP_BIN="$(command -v wp)"
wp() { php -d memory_limit=512M "$WP_BIN" "$@"; }

if ! mysqladmin --protocol=socket ping --silent >/dev/null 2>&1; then
  brew services start mariadb
  for _ in 1 2 3 4 5 6 7 8 9 10; do
    mysqladmin --protocol=socket ping --silent && break
    sleep 1
  done
fi

mysql --protocol=socket -u "$DB_USER" -e "CREATE DATABASE IF NOT EXISTS ${DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

if [ ! -f "$WP/wp-load.php" ]; then
  mkdir -p "$WP"
  wp core download --path="$WP" --locale=es_CL
fi

ln -sfn "$ROOT/plugin/braintech-headless" "$WP/wp-content/plugins/braintech-headless"

if [ ! -f "$WP/wp-config.php" ]; then
  wp config create \
    --path="$WP" \
    --dbname="$DB_NAME" \
    --dbuser="$DB_USER" \
    --dbpass="" \
    --dbhost="localhost" \
    --skip-check
fi

if ! wp core is-installed --path="$WP"; then
  PASS="$(openssl rand -base64 18 | tr -d '/+=' | cut -c1-16)"
  wp core install \
    --path="$WP" \
    --url="$URL" \
    --title="BrainTech" \
    --admin_user="$ADMIN_USER" \
    --admin_password="$PASS" \
    --admin_email="$ADMIN_EMAIL" \
    --skip-email
  umask 077
  printf 'Usuario: %s\nContraseña: %s\nURL: %s\nAdmin: %s/wp-admin\n' "$ADMIN_USER" "$PASS" "$URL" "$URL" > "$WP/LOCAL-ADMIN.txt"
fi

wp plugin install wp-graphql --activate --path="$WP"
wp plugin activate braintech-headless --path="$WP"
wp rewrite structure '/%postname%/' --path="$WP"
wp rewrite flush --hard --path="$WP"
wp option update blogdescription "Contenido del sitio Gatsby" --path="$WP"
wp option update timezone_string "America/Santiago" --path="$WP"
wp theme install twentytwentyfive --activate --path="$WP" >/dev/null

echo "WordPress listo en $URL"
echo "GraphQL: $URL/graphql"
echo "Credenciales: $WP/LOCAL-ADMIN.txt"
