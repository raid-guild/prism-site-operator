#!/usr/bin/env bash
set -euo pipefail

cd /home/node/clawd/workspace
mkdir -p logs

nohup ./scripts/template-start.sh > /tmp/portfolio-api-start.log 2>&1 < /dev/null &
exec ./scripts/template-start-site.sh
