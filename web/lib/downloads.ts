export const repository = "https://github.com/n1ckoates/elizabeats";

export const platforms = [
  {
    id: "mac-arm",
    name: "Mac",
    variant: "Apple Silicon",
    label: "Apple Silicon",
    installer: "macOS-AppleSilicon-Setup.pkg",
    portable: "macOS-AppleSilicon-Portable.zip",
  },
  {
    id: "mac-intel",
    name: "Mac",
    variant: "Intel",
    label: "Intel Mac",
    installer: "macOS-Intel-Setup.pkg",
    portable: "macOS-Intel-Portable.zip",
  },
  {
    id: "windows",
    name: "Windows",
    variant: "",
    label: "Windows",
    installer: "Windows-Setup.exe",
    portable: "Windows-Portable.zip",
  },
  {
    id: "linux",
    name: "Linux",
    variant: "",
    label: "Linux",
    installer: "Linux.AppImage",
    portable: null,
  },
] as const;

export type Platform = (typeof platforms)[number];
export type Downloads = Record<string, { url: string; size: string }>;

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
