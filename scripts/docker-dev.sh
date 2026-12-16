#!/bin/sh
set -eu

cd /app
sh scripts/check-env.sh

stamp="node_modules/.install-stamp"
lock_hash="$(sha256sum package-lock.json | awk '{print $1}')"

if [ ! -x node_modules/.bin/vite ] || [ ! -f "$stamp" ] || [ "$(cat "$stamp")" != "$lock_hash" ]; then
  npm ci
  printf '%s\n' "$lock_hash" > "$stamp"
fi

exec npm run dev
