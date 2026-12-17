#!/bin/sh
# Compact local checkout context. No network or file contents are read.
set -eu
git rev-parse --is-inside-work-tree >/dev/null
base=${1:-origin/main}
printf 'HEAD: '; git log -1 --format='%h %s'
printf 'Branch: '; git branch --show-current
printf '\nTracked working changes (first 30):\n'
git status --short --untracked-files=no | sed -n '1,30p'
printf '\nUnstaged summary:\n'
git diff --stat=80,45,20
printf '\nStaged summary:\n'
git diff --cached --stat=80,45,20
if git rev-parse --verify --quiet "${base}^{commit}" >/dev/null; then
  printf '\nBranch changes from %s:\n' "$base"
  git diff --stat=80,45,20 "$base"...HEAD
else
  printf '\nBase unavailable locally: %s (fetch intentionally not attempted)\n' "$base"
fi
