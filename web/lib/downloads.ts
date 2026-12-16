const latest = "https://github.com/n1ckoates/elizabeats/releases/latest/download";

// The redesigned site will link to DMGs. Keep these older Mac downloads
// working when the next release drops the PKG and ZIP.
const legacyMac = "https://github.com/n1ckoates/elizabeats/releases/download/v1.0.4";

export const releaseNotes = "https://github.com/n1ckoates/elizabeats/releases/latest";

export type PlatformId = "mac-arm" | "mac-intel" | "windows" | "linux";

export interface Platform {
	id: PlatformId;
	name: string;
	button: string;
	files: { label: string; url: string }[];
}

export const platforms: Platform[] = [
	{
		id: "mac-arm",
		name: "macOS (Apple Silicon)",
		button: "Download for macOS",
		files: [
			{ label: "Installer (.pkg)", url: `${legacyMac}/Elizabeats-macOS-AppleSilicon-Setup.pkg` },
			{ label: "Portable (.zip)", url: `${legacyMac}/Elizabeats-macOS-AppleSilicon-Portable.zip` },
		],
	},
	{
		id: "mac-intel",
		name: "macOS (Intel)",
		button: "Download for macOS",
		files: [
			{ label: "Installer (.pkg)", url: `${legacyMac}/Elizabeats-macOS-Intel-Setup.pkg` },
			{ label: "Portable (.zip)", url: `${legacyMac}/Elizabeats-macOS-Intel-Portable.zip` },
		],
	},
	{
		id: "windows",
		name: "Windows",
		button: "Get it from the Microsoft Store",
		files: [
			{ label: "Microsoft Store", url: "https://apps.microsoft.com/detail/9n2zwrw8h344" },
			{ label: "Portable (.zip)", url: `${latest}/Elizabeats-Windows-Portable.zip` },
		],
	},
	{
		id: "linux",
		name: "Linux",
		button: "Download for Linux",
		files: [{ label: "AppImage", url: `${latest}/Elizabeats-Linux.AppImage` }],
	},
];

// Runs in the browser. Returns null for phones, tablets and anything else
// Elizabeats doesn't run on.
export async function detectPlatform(): Promise<Platform | null> {
	const ua = navigator.userAgent;
	let id: PlatformId | null = null;

	if (/Windows/.test(ua)) {
		id = "windows";
	} else if (/Macintosh/.test(ua) && navigator.maxTouchPoints < 2) {
		// iPads also claim to be a Mac, but have a touch screen.
		id = "mac-arm";
		// Only Chromium browsers can tell Intel from Apple Silicon. Everywhere
		// else, assume Apple Silicon, which every Mac since 2020 has.
		const uaData = (navigator as { userAgentData?: { getHighEntropyValues(hints: string[]): Promise<{ architecture?: string }> } }).userAgentData;
		try {
			const { architecture } = (await uaData?.getHighEntropyValues(["architecture"])) ?? {};
			if (architecture === "x86") id = "mac-intel";
		} catch {
			// Keep the Apple Silicon guess.
		}
	} else if (/Linux/.test(ua) && !/Android/.test(ua)) {
		id = "linux";
	}

	return platforms.find((platform) => platform.id === id) ?? null;
}
