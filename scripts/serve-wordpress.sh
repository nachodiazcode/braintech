#!/bin/bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT="${WP_PORT:-8088}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
exec php -d memory_limit=512M -S "127.0.0.1:${PORT}" -t "$ROOT/wordpress" "$ROOT/scripts/wordpress-router.php"
