#!/bin/bash

# Portfolio Site Build Script
# This script builds the site and can be extended for other deployment tasks.

set -e

echo "🚀 Starting portfolio site build..."

# Navigate to the project root (assuming script is run from project root or within scripts/)
cd "$(dirname "$0")"
if [ ! -f "package.json" ]; then
  cd ..
fi

echo "📦 Running npm build:site..."
npm run build:site

echo "✅ Build completed successfully!"
