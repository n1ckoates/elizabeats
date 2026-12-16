export const repository = "https://github.com/n1ckoates/elizabeats";

export const microsoftStore = "https://apps.microsoft.com/detail/9n2zwrw8h344";

export const platforms = [
  {
    id: "mac-arm",
    name: "Mac",
    variant: "Apple Silicon",
    label: "Apple Silicon",
  },
  { id: "mac-intel", name: "Mac", variant: "Intel", label: "Intel Mac" },
  { id: "windows", name: "Windows", variant: "", label: "Windows" },
  { id: "linux", name: "Linux", variant: "", label: "Linux" },
] as const;

export type Platform = (typeof platforms)[number];
export type MacFormat = "DMG" | "ZIP";
type Download = { url: string; size: string };
export type Downloads = Record<Platform["id"], Download> & {
  macFormat: MacFormat;
};

export function primaryDownload(platform: Platform, downloads: Downloads) {
  if (platform.id === "windows") {
    return { url: microsoftStore, detail: "Microsoft Store" };
  }
  const { url, size } = downloads[platform.id];
  const format =
    platform.id === "linux"
      ? "AppImage"
      : platform.variant + " " + downloads.macFormat;
  return { url, detail: format + " · " + size };
}

type Browser = Pick<Navigator, "userAgent" | "maxTouchPoints"> & {
  userAgentData?: {
    getHighEntropyValues(hints: string[]): Promise<{ architecture?: string }>;
  };
};

export async function detectPlatform(
  browser: Browser,
): Promise<Platform["id"] | null> {
  const ua = browser.userAgent;
  if (/Windows/.test(ua)) return "windows";
  if (/Macintosh/.test(ua) && browser.maxTouchPoints < 2) {
    // iPads can report Macintosh. Only Chromium exposes Intel vs Apple Silicon.
    try {
      const data = await browser.userAgentData?.getHighEntropyValues([
        "architecture",
      ]);
      if (data?.architecture === "x86") return "mac-intel";
    } catch {
      // The architecture hint can be blocked by browser settings.
    }
    return "mac-arm";
  }
  if (/Linux/.test(ua) && !/Android/.test(ua)) return "linux";
  return null;
}
