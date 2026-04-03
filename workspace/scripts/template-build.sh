#!/usr/bin/env bash
set -euo pipefail

cd /home/node/clawd/workspace

mkdir -p data uploads logs memory

npm install
npm run db:init

cd /home/node/clawd/workspace/portfolio-site
corepack pnpm install
