#!/usr/bin/env bash
set -euo pipefail

cd /home/node/clawd/workspace
mkdir -p logs

export PORT="${PORT:-4433}"
export ADMIN_PASSWORD="${ADMIN_PASSWORD:-changeme}"
export ADMIN_TOKEN="${ADMIN_TOKEN:-$ADMIN_PASSWORD}"

exec npm run start
