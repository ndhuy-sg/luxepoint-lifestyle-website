#!/usr/bin/env bash
#
# Deploys the latest code on the EC2 server: fetch → install → build → restart → health check.
#
# Run it on the server as the app user (default: ubuntu):
#   /var/www/luxepoint/deploy/deploy.sh
#
# GitHub Actions runs it over SSH. The deploy key in ~/.ssh/authorized_keys is restricted
# to this script with command="...", so that key cannot run anything else (see DEPLOY.md).
#
# Overridable settings: APP_DIR, BRANCH, SERVICE, PORT.

set -euo pipefail

# Everything lives inside main() so bash parses the whole script before running it:
# `git reset` below may replace this very file mid-deploy.
main() {
  local app_dir="${APP_DIR:-/var/www/luxepoint}"
  local branch="${BRANCH:-main}"
  local service="${SERVICE:-luxepoint}"
  local port="${PORT:-3000}"

  cd "$app_dir"

  # Never run two deploys at once.
  exec 9>"${TMPDIR:-/tmp}/${service}-deploy.lock"
  if ! flock -n 9; then
    echo "Another deploy is already running." >&2
    exit 1
  fi

  if [[ ! -f .env.production.local ]]; then
    echo "Missing $app_dir/.env.production.local (needs NEXT_PUBLIC_SITE_URL). See DEPLOY.md." >&2
    exit 1
  fi

  echo "==> Fetching origin/$branch"
  git fetch --prune origin "$branch"
  local previous
  previous="$(git rev-parse --short HEAD)"
  # The server only runs code from GitHub; local edits to tracked files are discarded.
  # Untracked files such as .env.production.local are kept.
  git reset --hard "origin/$branch"
  echo "    $previous → $(git rev-parse --short HEAD)"

  echo "==> Installing dependencies"
  npm ci --no-audit --no-fund

  echo "==> Building"
  npm run build

  echo "==> Restarting $service"
  sudo systemctl restart "$service"

  echo "==> Health check on http://127.0.0.1:$port/"
  local _attempt
  for _attempt in $(seq 1 30); do
    if curl -fsS -o /dev/null "http://127.0.0.1:$port/"; then
      echo "Deployed $(git rev-parse --short HEAD) successfully."
      exit 0
    fi
    sleep 1
  done

  echo "Health check failed after 30s. Recent logs:" >&2
  sudo journalctl -u "$service" -n 50 --no-pager >&2 || true
  exit 1
}

main "$@"
