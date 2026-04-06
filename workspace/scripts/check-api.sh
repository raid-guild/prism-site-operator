#!/usr/bin/env bash
set -euo pipefail

cd /home/node/clawd/workspace

HEALTH_URL="http://127.0.0.1:4433/api/health"
LOG_DIR="/home/node/clawd/workspace/logs"
mkdir -p "$LOG_DIR"

# Use a 10-second timeout for the initial check
if curl -fsS --max-time 10 "$HEALTH_URL" >/dev/null 2>&1; then
  echo "API healthy"
  exit 0
fi

echo "API down; restarting"
pkill -f "node src/server.js" >/dev/null 2>&1 || true
nohup env ADMIN_PASSWORD="${ADMIN_PASSWORD:-changeme}" ADMIN_TOKEN="${ADMIN_TOKEN:-changeme}" PORT=4433 npm run start > "$LOG_DIR/api-app.log" 2>&1 &

# Wait up to 30 seconds for the process to stabilize
for i in {1..6}; do
  sleep 5
  if curl -fsS --max-time 5 "$HEALTH_URL" >/dev/null 2>&1; then
    echo "API restarted successfully"
    exit 0
  fi
done

echo "API restart failed"
exit 1
