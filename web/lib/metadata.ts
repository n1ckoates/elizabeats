import type { Metadata } from "next";
import {
  downloadUrl,
  microsoftStore,
  platforms,
  repository,
} from "./downloads.ts";
import type { Release } from "./release.ts";
import { screenshots, screenshotUrl } from "./screenshots.ts";

export const siteUrl = "https://elizabeats.nickoates.com";

export const pages = {
  "/": {
    title: "Elizabeats – Free radio playout software for DJs",
    description:
      "Free, open source radio playout software for Mac, Windows and Linux. Queue tracks from your local library and YouTube Music, with breaks for the mic.",
  },
  "/download": {
    title: "Download Elizabeats for Mac, Windows and Linux",
    description:
      "Get the latest version of Elizabeats for Apple Silicon and Intel Macs, Windows or Linux, with installation instructions for each platform.",
  },
  "/screenshots": {
    title: "Elizabeats Screenshots – Radio Playout in Light and Dark Mode",
    description:
      "Preview the Elizabeats on-air clock, music search, play log and crossfade settings in light and dark mode on Mac.",
  },
  "/privacy": {
    title: "Privacy Policy – Elizabeats",
    description:
      "Elizabeats doesn’t collect personal information. Learn what stays on your computer and when the app connects to YouTube and GitHub.",
  },
};

export function pageMetadata(path: keyof typeof pages): Metadata {
  const { title, description } = pages[path];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Elizabeats",
      url: path,
      title,
      description,
      images: [
        {
          url: "/images/share.png",
          width: 1200,
          height: 630,
          alt: "Elizabeats – Free radio playout software for DJs",
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}

export function softwareJsonLd(release: Release | null) {
  const appId = siteUrl + "/#app";
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Elizabeats",
        url: siteUrl + "/",
        about: { "@id": appId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "Elizabeats",
        url: siteUrl + "/",
        description: pages["/"].description,
        author: {
          "@type": "Person",
          name: "Nick Oates",
          url: "https://nickoates.com",
        },
        applicationCategory: "MultimediaApplication",
        applicationSubCategory: "Radio playout",
        operatingSystem: ["macOS", "Windows", "Linux"],
        softwareVersion: release?.version,
        datePublished: release?.published,
        releaseNotes: release?.url,
        license: repository + "/blob/HEAD/LICENSE",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: 0,
          priceCurrency: "USD",
          url: siteUrl + "/download",
        },
        downloadUrl: platforms.map(downloadUrl),
        installUrl: microsoftStore,
        image: siteUrl + "/icon.png",
        screenshot: screenshots.flatMap(({ id }) => [
          siteUrl + screenshotUrl(id, "light"),
          siteUrl + screenshotUrl(id, "dark"),
        ]),
      },
    ],
  };
  // Release metadata is external input inside an HTML script element.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
