import assert from "node:assert/strict";
import test from "node:test";
import {
  detectPlatform,
  platforms,
  primaryDownload,
} from "../lib/downloads.ts";
import { softwareJsonLd } from "../lib/metadata.ts";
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

function fixture(macFiles: string[]) {
  return {
    tag_name: "v1.0.5",
    published_at: "2026-11-02T05:04:00Z",
    html_url: "https://example.org/v1.0.5",
    body: null,
    assets: [...macFiles, "Windows-Portable.zip", "Linux.AppImage"].map(
      (file) => ({
        name: "Elizabeats-" + file,
        browser_download_url: "https://example.org/v1.0.5/" + file,
        size: 14500000,
      }),
    ),
  };
}
const diskImages = ["macOS-AppleSilicon.dmg", "macOS-Intel.dmg"];

test("use the published date and disk images for both Macs", () => {
  const parsed = parseRelease(fixture(diskImages));
  assert.equal(parsed.version, "1.0.5");
  assert.equal(parsed.date, "November 1, 2026");
  assert.deepEqual(parsed.downloads["mac-arm"], {
    size: "14.5 MB",
    url: "https://example.org/v1.0.5/macOS-AppleSilicon.dmg",
  });
  assert.match(parsed.downloads["mac-intel"].url, /Intel\.dmg$/);
});

test("software markup tracks the release and escapes embedded HTML", () => {
  const release = parseRelease(fixture(diskImages));
  release.version = "1.0.5</script>";
  const json = softwareJsonLd(release);
  assert.doesNotMatch(json, /</);
  const [site, app] = JSON.parse(json)["@graph"];
  assert.equal(site.about["@id"], app["@id"]);
  assert.equal(app.softwareVersion, release.version);
  assert.equal(app.datePublished, release.published);
  assert.equal(app.releaseNotes, release.url);
  assert.deepEqual(
    app.downloadUrl,
    Object.values(release.downloads).map((file) => file.url),
  );
});

test("production requires every download, including both DMGs", () => {
  for (const asset of fixture(diskImages).assets) {
    const incomplete = fixture(diskImages);
    incomplete.assets = incomplete.assets.filter((a) => a.name !== asset.name);
    assert.throws(() => parseRelease(incomplete), /Missing download/);
  }
});

test("previews link to upcoming DMGs without inventing file sizes", () => {
  const { downloads } = parseRelease(fixture([]), { preview: true });
  assert.deepEqual(primaryDownload(platforms[0], downloads), {
    url: "https://github.com/n1ckoates/elizabeats/releases/latest/download/Elizabeats-macOS-AppleSilicon.dmg",
    detail: "Apple Silicon DMG",
  });
  assert.match(downloads["mac-intel"].url, /Intel\.dmg$/);
});

test("Windows defaults to the Store, with a portable ZIP as the alternative", () => {
  const { downloads } = parseRelease(fixture(diskImages));
  const windows = platforms.find((p) => p.id === "windows")!;
  assert.equal(
    primaryDownload(windows, downloads).url,
    "https://apps.microsoft.com/detail/9n2zwrw8h344",
  );
  assert.match(downloads.windows.url, /Windows-Portable\.zip$/);
});

test("suggest desktop downloads, leaving the chooser on phones and tablets", async () => {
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
