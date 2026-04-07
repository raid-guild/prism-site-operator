#!/bin/bash
set -euo pipefail

# Navigate to the project root
cd /home/node/clawd/workspace/portfolio-site

# 1. Build the site
echo "🚀 Starting portfolio site build..."
npm run build:site
echo "✅ Build completed successfully!"

# 2. Restart the site
echo "🔄 Restarting the production site..."

LOG_DIR="/home/node/clawd/workspace/logs"
mkdir -p "$LOG_DIR"

# Kill the existing process using the pattern from check-site.sh
pkill -f "next start --hostname 0.0.0.0 --port 3000" >/dev/null 2>&1 || true

# Start the site using the exact environment and command structure from check-site.sh
# We use npm run start:site which executes the 'next start' command
echo "Starting process..."
nohup env SITE_BASE_PATH=/site ADMIN_APP_ORIGIN="${ADMIN_APP_ORIGIN:-https://xavhmw0b.agents.pinata.cloud}" npm run start:site > "$LOG_DIR/site-app.log" 2>&1 << / /dev/null &

sleep 5

# 3. Verify
HEALTH_URL="http://127.0.0.1:3000/site"
if curl -fsS --max-time 5 "$HEALTH_URL" >/dev/null 2>&1; then
 echo "✅ Site is up and running with the new build!"
 exit 0
else
 echo "❌ Site failed to start after build. Check $LOG_DIR/site-app.log"
 exit 1
fi
