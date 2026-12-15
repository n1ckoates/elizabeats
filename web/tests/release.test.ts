import assert from "node:assert/strict";
import test from "node:test";
import { detectPlatform, platforms } from "../lib/downloads.ts";
import { parseRelease, summarize } from "../lib/release.ts";

test("Knope headings take priority over duplicate commit bullets", () => {
  const result = summarize(
    "## Fixes\n\n- fix fullscreen\n\n### No gap in **fullscreen**\n\nThe header fits.\n",
  );
  assert.deepEqual(result, {
    titles: ["No gap in fullscreen"],
    description: "The header fits.",
    more: false,
  });
});

test("show at most three headings for larger releases", () => {
  const result = summarize(
    "## Features\n\n### One\n\nDetails\n\n### Two\n\n## Fixes\n\n### Three\n\n### Four",
  );
  assert.deepEqual(result, {
    titles: ["One", "Two", "Three"],
    description: "",
    more: true,
  });
});

test("handle bullet-only and original paragraph releases", () => {
  assert.deepEqual(summarize("## Fixes\n\n- a\n- b").titles, ["a", "b"]);
  assert.equal(
    summarize("Initial release of Elizabeats.").description,
    "Initial release of Elizabeats.",
  );
});

test("use the published date and the assets from that specific release", () => {
  const release = {
    tag_name: "v1.0.2",
    published_at: "2026-11-02T05:04:00Z",
    html_url: "https://example.org/v1.0.2",
    body: null,
    assets: platforms
      .flatMap((p) => [p.installer, p.portable])
      .filter(Boolean)
      .map((file) => ({
        name: "Elizabeats-" + file,
        browser_download_url: "https://example.org/v1.0.2/" + file,
        size: 14500000,
      })),
  };
  const parsed = parseRelease(release);
  assert.equal(parsed.version, "1.0.2");
  assert.equal(parsed.date, "November 1, 2026");
  assert.equal(Object.keys(parsed.downloads).length, 7);
  assert.deepEqual(parsed.downloads["Windows-Setup.exe"], {
    size: "14.5 MB",
    url: "https://example.org/v1.0.2/Windows-Setup.exe",
  });
  release.assets.pop();
  assert.throws(() => parseRelease(release), /Missing download/);
});

test("suggest desktop installers, leaving the chooser on phones and tablets", async () => {
  const browser = { userAgent: "Macintosh", maxTouchPoints: 0 };
  assert.equal(await detectPlatform(browser), "mac-arm");
  assert.equal(
    await detectPlatform({
      ...browser,
      userAgentData: {
        getHighEntropyValues: async () => ({ architecture: "x86" }),
      },
    }),
    "mac-intel",
  );
  assert.equal(await detectPlatform({ ...browser, maxTouchPoints: 5 }), null);
  for (const [userAgent, expected] of [
    ["Windows NT", "windows"],
    ["Linux", "linux"],
    ["Linux Android", null],
    ["iPhone", null],
  ] as const) {
    assert.equal(await detectPlatform({ ...browser, userAgent }), expected);
  }
});
