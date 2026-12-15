import { toString } from "mdast-util-to-string";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { repository, type Downloads } from "./downloads.ts";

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

export function parseRelease(release: GitHubRelease, { preview = false } = {}) {
  function file(name: string) {
    const filename = "Elizabeats-" + name;
    const asset = release.assets.find((a) => a.name === filename);
    if (!asset) {
      // Let local and preview builds display upcoming downloads before publication.
      if (preview)
        return { url: repository + "/releases/latest/download/" + filename };
      throw new Error(`Missing download in ${release.tag_name}: ${name}`);
    }
    return {
      url: asset.browser_download_url,
      size: (asset.size / 1_000_000).toFixed(1) + " MB",
    };
  }

  const downloads: Downloads = {
    "mac-arm": file("macOS-AppleSilicon.dmg"),
    "mac-intel": file("macOS-Intel.dmg"),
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
