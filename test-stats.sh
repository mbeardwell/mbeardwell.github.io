#!/usr/bin/env bash
# Temporary: delete before merging into main
set -euo pipefail
cd "$(dirname "$0")"
for c in npm jq; do command -v "$c" >/dev/null || { echo "Missing: $c"; exit 1; }; done
npm ci
mkdir -p public/docs/cv
npm run compile-docs
echo "CVs are in $PWD/public/docs/cv"
npx vite --open
