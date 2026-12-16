# Elizabeats website

Use Node.js 24 and pnpm 12. Install from the repository root as described
in the [development guide](../README.md#development), then run `pnpm dev`
in this directory. Run `pnpm test`, `pnpm typecheck` and
`pnpm build` to check the site and prerender the pages for production.

Direct downloads use GitHub's `releases/latest/download/` URLs. Keep the
filenames in `lib/downloads.ts` in sync with `../scripts/package.sh`.

Small Server Components read the same cached GitHub release for the version,
publication date (Pacific time), notes, file sizes and structured data.
Next.js can prerender these details. Suspense keeps the links available while
details load. If GitHub fails during revalidation, Next.js keeps serving the
last successful render and retries on a later request. A fresh build can fail
if GitHub is unavailable during prerendering.

Mac downloads are disk images for Apple Silicon and Intel. The Windows button
opens the Microsoft Store, with a portable ZIP on the downloads page.
The Finder illustration and disk image share `public/images/mac-install.svg`.
Keep the arrow aligned with the icon positions in `../scripts/dmg-settings.py`.

## Vercel

1. Connect the GitHub repository with `web` as the root directory, Next.js
   as the framework and `main` as the production branch. Clear any old Blume
   build or output directory overrides.
2. Generate a private random value, for example with `openssl rand -hex 32`.
   Add it as `REVALIDATE_SECRET` under **Settings → Environment Variables**
   for **Production** before deploying the site.
3. In the GitHub repository's **Settings → Secrets and variables → Actions**,
   add the same value as a repository secret named `REVALIDATE_SECRET`.

For Git pushes, `vercel.json` runs `scripts/ignore-build.sh` from this directory.
Changes under `web/` or to the root pnpm manifest, configuration or lockfile
trigger a build. Editing the changelog alone does not.

## Release updates

After Knope publishes the downloads, the **Refresh website release data** job
sends an authenticated POST to `https://elizabeats.nickoates.com/api/revalidate`.
HTTP 204 means the cached release was marked stale. The next visitor can see
the previous release while Next.js refreshes it in the background. The cache
also revalidates on access after a day as a fallback.

If the job fails, check that the secret matches in both places and rerun the
failed job. A missing server secret returns 503 and invalid credentials return
401. After changing a Vercel environment variable, redeploy the site to apply it.
