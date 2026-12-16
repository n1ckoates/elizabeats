import { cacheLife, cacheTag } from "next/cache";
import { parseRelease } from "./release";

export const releaseTag = "elizabeats-release";

export async function getLatestRelease() {
  "use cache";
  cacheTag(releaseTag);
  cacheLife("days");

  const response = await fetch(
    "https://api.github.com/repos/n1ckoates/elizabeats/releases/latest",
    { signal: AbortSignal.timeout(15_000) },
  );
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);

  return parseRelease(await response.json(), {
    preview: process.env.VERCEL_ENV !== "production",
  });
}
