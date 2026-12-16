import { toString } from "mdast-util-to-string";
import remarkParse from "remark-parse";
import { unified } from "unified";
import type { Downloads } from "./downloads.ts";

export interface GitHubRelease {
  tag_name: string;
  published_at: string;
  html_url: string;
  body: string | null;
  assets: { name: string; browser_download_url: string; size: number }[];
}

// Knope uses h2 for categories and h3 for changesets in GitHub release notes.
// It may also include raw commit bullets describing the same fixes.
export function summarize(markdown: string) {
  const { children } = unified().use(remarkParse).parse(markdown);
  const changes: string[] = [];
  const bullets: string[] = [];
  let description = "";
  for (const node of children) {
    if (node.type === "heading" && node.depth === 3)
      changes.push(toString(node));
    if (node.type === "list" && !changes.length) {
      for (const item of node.children) bullets.push(toString(item));
    }
    if (node.type === "paragraph" && !description) description = toString(node);
  }
  const titles = changes.length ? changes : bullets;
  return {
    titles: titles.slice(0, 3),
    description: titles.length > 1 ? "" : description,
    more: titles.length > 3,
  };
}

export function parseRelease(release: GitHubRelease) {
  function file(name: string) {
    const asset = release.assets.find((a) => a.name === "Elizabeats-" + name);
    if (!asset)
      throw new Error(`Missing download in ${release.tag_name}: ${name}`);
    return {
      url: asset.browser_download_url,
      size: (asset.size / 1_000_000).toFixed(1) + " MB",
    };
  }

  // The website can ship before the first DMG release. Never mix formats or
  // fall back to a ZIP when only one architecture's disk image was uploaded.
  const dmg = release.assets.some(
    (a) => a.name.startsWith("Elizabeats-macOS-") && a.name.endsWith(".dmg"),
  );
  const suffix = dmg ? ".dmg" : "-Portable.zip";
  const downloads: Downloads = {
    macFormat: dmg ? "DMG" : "ZIP",
    "mac-arm": file("macOS-AppleSilicon" + suffix),
    "mac-intel": file("macOS-Intel" + suffix),
    windows: file("Windows-Portable.zip"),
    linux: file("Linux.AppImage"),
  };
  return {
    version: release.tag_name.replace(/^v/, ""),
    published: release.published_at,
    date: new Date(release.published_at).toLocaleDateString("en-US", {
      dateStyle: "long",
      timeZone: "America/Los_Angeles",
    }),
    url: release.html_url,
    notes: summarize(release.body ?? ""),
    downloads,
  };
}

export type Release = ReturnType<typeof parseRelease>;
