import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { parseRelease } from "../lib/release.ts";

// One snapshot for every route, even when Next builds pages in parallel.
const file = ".generated/release.json";
try {
  const response = await fetch(
    "https://api.github.com/repos/n1ckoates/elizabeats/releases/latest",
    {
      signal: AbortSignal.timeout(15000),
    },
  );
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
  const release = parseRelease(await response.json(), {
    preview: process.env.VERCEL_ENV !== "production",
  });
  mkdirSync(".generated", { recursive: true });
  writeFileSync(file, JSON.stringify(release, null, 2));
  console.log(`Using Elizabeats ${release.version} from ${release.date}`);
} catch (error) {
  // A production build must never silently ship an old or incomplete release.
  if (!process.argv.includes("--dev") || !existsSync(file)) throw error;
  console.warn("Using the previous local release snapshot.", error);
}
