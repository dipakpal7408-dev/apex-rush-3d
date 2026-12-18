#!/usr/bin/env bash
# Creates github.com/<user>/apex-rush-3d and pushes main + tags.
# Auth: either `gh auth login` beforehand, or export GITHUB_TOKEN (fine-grained token with Administration + Contents write).
set -euo pipefail
USER_NAME="${GH_USER:-dipakpal7408-dev}"; REPO="${GH_REPO:-apex-rush-3d}"
cd "$(dirname "$0")/.."
if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  gh repo create "$USER_NAME/$REPO" --public --description "Apex Rush: 3D traffic racing game with 100 levels" --source=. --remote=origin --push
else
  : "${GITHUB_TOKEN:?Set GITHUB_TOKEN or run gh auth login}"
  curl -fsS -X POST -H "Authorization: Bearer $GITHUB_TOKEN" -H "Accept: application/vnd.github+json" \
    https://api.github.com/user/repos -d "{\"name\":\"$REPO\",\"description\":\"Apex Rush: 3D traffic racing game with 100 levels\",\"private\":false}" >/dev/null
  git remote remove origin 2>/dev/null || true
  git remote add origin "https://$USER_NAME:$GITHUB_TOKEN@github.com/$USER_NAME/$REPO.git"
  git branch -M main && git push -u origin main && git push origin --tags
  git remote set-url origin "https://github.com/$USER_NAME/$REPO.git"   # remove the token from the saved remote
fi
echo "Done: https://github.com/$USER_NAME/$REPO"
echo "Next: Settings > Pages > Source: GitHub Actions. The v1.0.0 tag builds the release archive."
