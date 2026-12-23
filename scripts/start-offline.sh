#!/usr/bin/env sh
set -eu
SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required to run the offline server."
  exit 1
fi
exec node "$SCRIPT_DIR/offline-server.mjs"
