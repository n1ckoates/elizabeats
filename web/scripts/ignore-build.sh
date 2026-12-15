#!/usr/bin/env bash
# Vercel skips on exit 0. Always allow a first build or a redeployment of
# the same commit (the release hook can run after a Git-triggered build).
previous=${VERCEL_GIT_PREVIOUS_SHA:-}
if [[ -z "$previous" || "$previous" == "$(git rev-parse HEAD)" ]]; then
  exit 1
fi

# Compare against the last successful deployment, including multi-commit
# pushes. If shallow history is insufficient, build rather than miss a change.
git diff --quiet "$previous" HEAD -- . ':(top)CHANGELOG.md' || exit 1
