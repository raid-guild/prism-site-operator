#!/usr/bin/env bash
set -euo pipefail

cd /home/node/clawd/workspace/portfolio-site
exec corepack pnpm start:site
