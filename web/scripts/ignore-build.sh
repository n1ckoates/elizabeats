#!/usr/bin/env bash
# Vercel skips on exit 0. Allow first builds and explicit redeployments.
previous=${VERCEL_GIT_PREVIOUS_SHA:-}
if [[ -z "$previous" || "$previous" == "$(git rev-parse HEAD)" ]]; then
  exit 1
fi

# Vercel runs this from web/. The workspace install also uses the root files.
git diff --quiet "$previous" HEAD -- . ':(top)package.json' \
  ':(top)pnpm-workspace.yaml' ':(top)pnpm-lock.yaml' || exit 1
