#!/usr/bin/env bash
# Połączenie projektu MyGarage z GitHub
# Wymagania: git, gh (GitHub CLI), zalogowane konto: gh auth login

set -euo pipefail
cd "$(dirname "$0")"

if ! command -v git >/dev/null; then
  echo "Zainstaluj Git: sudo apt install git"
  exit 1
fi

if ! command -v gh >/dev/null; then
  echo "Zainstaluj GitHub CLI: sudo apt install gh"
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "Zaloguj się do GitHub: gh auth login"
  exit 1
fi

# Inicjalizacja repozytorium (jeśli jeszcze nie ma)
if [[ ! -d .git ]]; then
  git init -b main
fi

git add .
git commit -m "Initial commit" || true

# Utwórz repozytorium na GitHub i ustaw remote (publiczne; zmień na --private jeśli wolisz)
if git remote get-url origin >/dev/null 2>&1; then
  echo "Remote 'origin' już istnieje:"
  git remote -v
else
  gh repo create MyGarage --source=. --remote=origin --push
  echo ""
  echo "Gotowe. Repozytorium:"
  gh repo view --web 2>/dev/null || gh repo view
fi
