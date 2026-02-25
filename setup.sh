#!/usr/bin/env bash
set -euo pipefail

# ──────────────────────────────────────────────────────────────────────────────
# Post-clone setup script for the Alden App Template
#
# Usage:
#   ./setup.sh
#
# What it does:
#   1. Prompts for your app name
#   2. Replaces placeholder values across config files and source code
#   3. Copies .npmrc.example → .npmrc (if missing)
#   4. Copies .env.example → .env (if missing)
#   5. Installs dependencies
#   6. Removes itself (one-time use)
# ──────────────────────────────────────────────────────────────────────────────

cd "$(dirname "$0")"

echo ""
echo "  Alden App Template — Setup"
echo "  ─────────────────────────────"
echo ""

# ── 1. Collect app name ──────────────────────────────────────────────────────

read -rp "  App name (e.g. My Dashboard): " APP_NAME
if [[ -z "$APP_NAME" ]]; then
  echo "  Error: App name cannot be empty." >&2
  exit 1
fi

# Derive slug from name: "My Dashboard" → "my-dashboard"
APP_SLUG=$(echo "$APP_NAME" | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9]/-/g' | sed 's/--*/-/g' | sed 's/^-//;s/-$//')

echo ""
echo "  App name:  $APP_NAME"
echo "  Slug:      $APP_SLUG"
echo ""
read -rp "  Continue? [Y/n] " CONFIRM
CONFIRM=${CONFIRM:-Y}
if [[ ! "$CONFIRM" =~ ^[Yy]$ ]]; then
  echo "  Aborted."
  exit 0
fi

# ── 2. Replace placeholders ──────────────────────────────────────────────────

echo ""
echo "  Replacing placeholders..."

# package.json — name field
sed -i '' "s/\"name\": \"my-app\"/\"name\": \"${APP_SLUG}\"/" package.json

# index.html — title and apple-mobile-web-app-title
sed -i '' "s|<title>My App</title>.*|<title>${APP_NAME}</title>|" index.html
sed -i '' "s|content=\"My App\".*|content=\"${APP_NAME}\" />|" index.html

# manifest.json — name and short_name
sed -i '' "s/\"name\": \"My App\"/\"name\": \"${APP_NAME}\"/" public/favicon/manifest.json
sed -i '' "s/\"short_name\": \"My App\"/\"short_name\": \"${APP_NAME}\"/" public/favicon/manifest.json

# Zustand sidebar store — localStorage key
sed -i '' "s/my-app-sidebar/${APP_SLUG}-sidebar/" src/store/sidebarStore.ts

# Clean up inline TODO comments from templated lines
sed -i '' 's| <!-- TODO: Replace with your app name -->||g' index.html
sed -i '' 's| \/\/ TODO: Replace with your app name||g' src/store/sidebarStore.ts

echo "  Done."

# ── 3. Copy config files ─────────────────────────────────────────────────────

if [[ ! -f .npmrc ]]; then
  echo "  Copying .npmrc.example → .npmrc"
  cp .npmrc.example .npmrc
  echo "  ⚠  Remember to set NPM_TOKEN in your shell (export NPM_TOKEN=ghp_...)"
else
  echo "  .npmrc already exists, skipping."
fi

if [[ ! -f .env ]]; then
  echo "  Copying .env.example → .env"
  cp .env.example .env
  echo "  ⚠  Fill in your environment variables in .env"
else
  echo "  .env already exists, skipping."
fi

# ── 4. Install dependencies ──────────────────────────────────────────────────

echo ""
read -rp "  Run pnpm install now? [Y/n] " INSTALL
INSTALL=${INSTALL:-Y}
if [[ "$INSTALL" =~ ^[Yy]$ ]]; then
  echo "  Installing dependencies..."
  pnpm install
fi

# ── 5. Clean up ──────────────────────────────────────────────────────────────

echo ""
read -rp "  Remove this setup script? (it's single-use) [Y/n] " CLEANUP
CLEANUP=${CLEANUP:-Y}
if [[ "$CLEANUP" =~ ^[Yy]$ ]]; then
  rm -- "$0"
  echo "  setup.sh removed."
fi

echo ""
echo "  All set! Next steps:"
echo "    1. Review .env and fill in Cognito / API values"
echo "    2. Replace favicon files in public/favicon/ with your own"
echo "    3. Update README.md with your app's description"
echo "    4. Run: pnpm dev"
echo ""
