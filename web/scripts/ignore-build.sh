#!/usr/bin/env bash
# Vercel runs this before building the website. Skip builds for desktop-only
# changes because published releases refresh the site via /api/revalidate.
# Exit 0 skips the build. Exit 1 allows it.

# Always allow first builds and explicit redeployments.
previous=${VERCEL_GIT_PREVIOUS_SHA:-}
if [[ -z "$previous" || "$previous" == "$(git rev-parse HEAD)" ]]; then
  exit 1
fi

# Vercel runs this from web/. The workspace install also uses the root files.
git diff --quiet "$previous" HEAD -- . ':(top)package.json' \
  ':(top)pnpm-workspace.yaml' ':(top)pnpm-lock.yaml' || exit 1
