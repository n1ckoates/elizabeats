#!/usr/bin/env bash
# Vercel skips on exit 0. Always allow a first build or a redeployment of
# the same commit (the release hook can run after a Git-triggered build).
previous=${VERCEL_GIT_PREVIOUS_SHA:-}
if [[ -z "$previous" || "$previous" == "$(git rev-parse HEAD)" ]]; then
  exit 1
fi

# Vercel runs this from web/. The workspace install also uses the root files.
git diff --quiet "$previous" HEAD -- . ':(top)package.json' \
  ':(top)pnpm-workspace.yaml' ':(top)pnpm-lock.yaml' || exit 1

# The release hook can run through this filter too. A release PR bumps the
# version before the downloads exist, so wait for GitHub to publish it.
[[ ${VERCEL_ENV:-} == production ]] || exit 0
app_version() {
  git show "$1:Cargo.toml" | sed -n '/^\[workspace.package\]/,/^\[/s/^version = "\(.*\)"/\1/p'
}
version=$(app_version HEAD)
[[ "$version" != "$(app_version "$previous")" ]] || exit 0

# A 404 means the release is still pending. On other errors let the build
# fetch and validate the release instead of silently missing the update.
status=$(curl --silent --show-error --max-time 8 --output /dev/null --write-out '%{http_code}' \
  "https://api.github.com/repos/n1ckoates/elizabeats/releases/tags/v$version")
[[ "$status" == 404 ]]
