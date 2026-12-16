export const repository = "https://github.com/n1ckoates/elizabeats";
export const latestRelease = repository + "/releases/latest";

export const microsoftStore = "https://apps.microsoft.com/detail/9n2zwrw8h344";

export const platforms = [
  {
    id: "mac-arm",
    name: "Mac",
    variant: "Apple Silicon",
    label: "Apple Silicon",
    filename: "Elizabeats-macOS-AppleSilicon.dmg",
  },
  {
    id: "mac-intel",
    name: "Mac",
    variant: "Intel",
    label: "Intel Mac",
    filename: "Elizabeats-macOS-Intel.dmg",
  },
  {
    id: "windows",
    name: "Windows",
    variant: "",
    label: "Windows",
    filename: "Elizabeats-Windows-Portable.zip",
  },
  {
    id: "linux",
    name: "Linux",
    variant: "",
    label: "Linux",
    filename: "Elizabeats-Linux.AppImage",
  },
] as const;

export type Platform = (typeof platforms)[number];

export function downloadUrl(platform: Platform) {
  return latestRelease + "/download/" + platform.filename;
}

export function primaryDownload(platform: Platform) {
  if (platform.id === "windows") {
    return { url: microsoftStore, detail: "Microsoft Store" };
  }
  return {
    url: downloadUrl(platform),
    detail: platform.id === "linux" ? "AppImage" : platform.variant + " DMG",
  };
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
