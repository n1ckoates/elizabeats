import { cacheLife, cacheTag } from "next/cache";
import { parseRelease } from "./release";

export const releaseTag = "elizabeats-release";

export async function getLatestRelease() {
  "use cache";
  cacheTag(releaseTag);
  try {
    const response = await fetch(
      "https://api.github.com/repos/n1ckoates/elizabeats/releases/latest",
      { signal: AbortSignal.timeout(15_000) },
    );
    if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
    const release = parseRelease(await response.json());
    cacheLife("days");
    return release;
  } catch (error) {
    // Keep the download links usable during a GitHub outage and retry sooner.
    console.error("Could not load the latest Elizabeats release", error);
    cacheLife("minutes");
    return null;
  }
}
