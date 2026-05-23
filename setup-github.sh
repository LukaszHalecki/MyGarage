#!/usr/bin/env bash
# Wypchnięcie MyGarage na GitHub
# Wymagania: git, gh (GitHub CLI), zalogowane konto: gh auth login

set -euo pipefail
cd "$(dirname "$0")"

GH="${GH_BIN:-gh}"
if ! command -v "$GH" >/dev/null 2>&1; then
  if [[ -x /tmp/gh-cli/gh_2.45.0_linux_amd64/bin/gh ]]; then
    GH=/tmp/gh-cli/gh_2.45.0_linux_amd64/bin/gh
  else
    echo "Zainstaluj GitHub CLI: sudo apt install gh"
    exit 1
  fi
fi

if ! command -v git >/dev/null; then
  echo "Zainstaluj Git: sudo apt install git"
  exit 1
fi

if ! "$GH" auth status >/dev/null 2>&1; then
  echo "Zaloguj się do GitHub:"
  "$GH" auth login -h github.com -p https -w
fi

export GIT_AUTHOR_NAME="${GIT_AUTHOR_NAME:-Lukasz}"
export GIT_AUTHOR_EMAIL="${GIT_AUTHOR_EMAIL:-lukasz@users.noreply.github.com}"
export GIT_COMMITTER_NAME="$GIT_AUTHOR_NAME"
export GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"

if [[ ! -d .git ]]; then
  git init -b main
fi

if ! git rev-parse HEAD >/dev/null 2>&1; then
  git add -A
  git commit -m "Initial commit: MyGarage Expo app"
fi

if git remote get-url origin >/dev/null 2>&1; then
  echo "Wypycham na origin..."
  git push -u origin main
  "$GH" repo view --web 2>/dev/null || "$GH" repo view
else
  echo "Tworzę repozytorium MyGarage na GitHub..."
  "$GH" repo create MyGarage --source=. --remote=origin --public --push
  echo ""
  "$GH" repo view --web 2>/dev/null || "$GH" repo view
fi

echo "Gotowe."
