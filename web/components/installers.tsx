"use client";

import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import {
  detectPlatform,
  microsoftStore,
  platforms,
  primaryDownload,
  type Downloads,
  type Platform,
} from "../lib/downloads";
import { MacInstallDialog } from "./mac-install";
import styles from "../app/site.module.css";

function usePlatform() {
  const [id, setId] = useState<Platform["id"] | null>(null);
  useEffect(() => {
    detectPlatform(navigator).then(setId);
  }, []);
  return platforms.find((platform) => platform.id === id);
}

// Keep native download links functional without JS and on modified clicks.
// Only a normal click on a Mac file opens the guide, with that same file for retry.
function useMacGuide(downloads: Downloads) {
  const [url, setUrl] = useState<string>();
  function showGuide(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    setUrl(event.currentTarget.href);
  }
  return {
    showGuide,
    dialog: url && (
      <MacInstallDialog
        url={url}
        format={downloads.macFormat}
        onClose={() => setUrl(undefined)}
      />
    ),
  };
}

export function QuickDownload({
  downloads,
  children,
}: {
  downloads: Downloads;
  children: React.ReactNode;
}) {
  const current = usePlatform();
  const primary = current && primaryDownload(current, downloads);
  const DownloadLink = primary ? "a" : Link;
  const { showGuide, dialog } = useMacGuide(downloads);
  return (
    <>
      <div className={styles.quick}>
        <DownloadLink
          className={styles.green}
          href={primary?.url ?? "/download"}
          onClick={current?.name === "Mac" ? showGuide : undefined}
        >
          <svg
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            {current?.id === "windows" ? (
              <path d="M1 4L10 2.8V11H1ZM12 2.5L23 1V11H12ZM1 13H10V21.3L1 20ZM12 13H23V23L12 21.55Z" />
            ) : (
              <path d="M8 1H16V10H22L12 20L2 10H8Z M2 19H5V21H19V19H22V24H2Z" />
            )}
          </svg>
          <span>
            {current?.id === "windows"
              ? "Get for Windows"
              : current
                ? "Download for " + current.name
                : "Get Elizabeats"}
            <small>{primary?.detail ?? "Mac · Windows · Linux"}</small>
          </span>
        </DownloadLink>
        {children}
        <div className={styles.other}>
          {platforms
            .filter((p) => p !== current)
            .map((p) => (
              <a
                key={p.id}
                href={primaryDownload(p, downloads).url}
                onClick={p.name === "Mac" ? showGuide : undefined}
              >
                {p.label}
              </a>
            ))}
        </div>
        <Link href="/download">All downloads &amp; installation help »</Link>
      </div>
      {dialog}
    </>
  );
}

export function InstallerList({ downloads }: { downloads: Downloads }) {
  const current = usePlatform();
  const { showGuide, dialog } = useMacGuide(downloads);
  return (
    <>
      <div className={styles.installers}>
        {platforms.map((platform) => {
          const { id, name, variant } = platform;
          const file = downloads[id];
          const label =
            id === "linux"
              ? "AppImage"
              : id === "windows"
                ? "Portable ZIP"
                : downloads.macFormat === "DMG"
                  ? "Disk image (.dmg)"
                  : "Mac app (.zip)";
          return (
            <section key={id} data-current={platform === current || undefined}>
              <h2>
                {name}
                {variant && " (" + variant + ")"}
                {platform === current && <small>Recommended</small>}
              </h2>
              <div>
                {id === "windows" && (
                  <a href={microsoftStore}>Get it from the Microsoft Store »</a>
                )}
                <a
                  href={file.url}
                  onClick={name === "Mac" ? showGuide : undefined}
                >
                  {label} <span>{file.size}</span>
                </a>
              </div>
            </section>
          );
        })}
      </div>
      {dialog}
    </>
  );
}
