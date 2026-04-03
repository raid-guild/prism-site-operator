#!/usr/bin/env bash
set -euo pipefail

cd /home/node/clawd/workspace

HEALTH_URL="http://127.0.0.1:3000/site"
LOG_DIR="/home/node/clawd/workspace/logs"
mkdir -p "$LOG_DIR"

if curl -fsS --max-time 5 "$HEALTH_URL" >/dev/null 2>&1; then
  echo "Site healthy"
  exit 0
fi

echo "Site down; restarting"
pkill -f "next start --hostname 0.0.0.0 --port 3000" >/dev/null 2>&1 || true
nohup env SITE_BASE_PATH=/site ADMIN_APP_ORIGIN="${ADMIN_APP_ORIGIN:-https://xavhmw0b.agents.pinata.cloud}" corepack pnpm --dir /home/node/clawd/workspace/portfolio-site start:site > "$LOG_DIR/site-app.log" 2>&1 < /dev/null &
sleep 4

if curl -fsS --max-time 5 "$HEALTH_URL" >/dev/null 2>&1; then
  echo "Site restarted successfully"
  exit 0
fi

echo "Site restart failed"
exit 1
