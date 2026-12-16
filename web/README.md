# Elizabeats website

Use Node.js 24 and pnpm 12. Install from the repository root as described
in the [development guide](../README.md#development), then run `pnpm dev`
in this directory. Run `pnpm test`, `pnpm typecheck` and
`pnpm build` to check the site and prerender the pages for production.

The dev and build commands fetch the latest published GitHub release once.
They use its tag, publication date (Pacific time), notes and download assets
for both the homepage and the download page. Restart the dev server to pick
up a release. Only development can reuse a local snapshot if GitHub is
unavailable. Vercel production builds fail if any expected download is
missing. Local and preview builds show the planned download link without
a size until the file is published.

Mac downloads are disk images for Apple Silicon and Intel. The Windows button
opens the Microsoft Store, with a portable ZIP on the downloads page.
The Finder illustration and disk image share `public/images/mac-install.svg`.
Keep the arrow aligned with the icon positions in `../scripts/dmg-settings.py`.

## Vercel

1. Connect the GitHub repository with `web` as the root directory, Next.js
   as the framework and `main` as the production branch. Clear any old Blume
   build or output directory overrides.
2. In the Vercel project's **Settings → Git → Deploy Hooks**, create a hook
   for `main`. Keep the URL private.
3. In GitHub's **Settings → Secrets and variables → Actions**, add the URL
   as a repository secret named `VERCEL_DEPLOY_HOOK`.

For Git pushes, `vercel.json` runs `scripts/ignore-build.sh` from this directory.
Changes under `web/` or to the root pnpm manifest, configuration or lockfile
trigger a build. Editing the changelog alone does not.
When the app version changes, the production filter checks whether that
release has been published so the initial version bump can be skipped and
the subsequent deploy hook can rebuild the site.

The **Refresh website** job runs after Knope publishes the downloads. It
requests a new build independently of Microsoft Store certification. If the
secret is missing, the job emits a warning and skips the request. A successful
request queues the build. Check Vercel for the deployment result.
