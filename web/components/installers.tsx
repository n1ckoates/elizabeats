"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  detectPlatform,
  platforms,
  type Downloads,
  type Platform,
} from "../lib/downloads";
import styles from "../app/site.module.css";

function usePlatform() {
  const [id, setId] = useState<Platform["id"] | null>(null);
  useEffect(() => {
    detectPlatform(navigator).then(setId);
  }, []);
  return platforms.find((platform) => platform.id === id);
}

function fileLabel(installer: string) {
  return installer.endsWith(".AppImage")
    ? "AppImage"
    : "Installer (." + installer.split(".").pop() + ")";
}

export function QuickDownload({
  downloads,
  children,
}: {
  downloads: Downloads;
  children: React.ReactNode;
}) {
  const current = usePlatform();
  const file = current && downloads[current.installer];
  const DownloadLink = file ? "a" : Link;
  return (
    <div className={styles.quick}>
      <DownloadLink
        className={styles.green}
        data-platform={current?.id}
        href={file?.url ?? "/download"}
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M8 1H16V10H22L12 20L2 10H8Z M2 19H5V21H19V19H22V24H2Z" />
        </svg>
        <span>
          {current ? "Download for " + current.name : "Get Elizabeats"}
          <small>
            {current && file
              ? [
                  current.variant || fileLabel(current.installer),
                  file.size,
                ].join(" · ")
              : "Mac · Windows · Linux"}
          </small>
        </span>
      </DownloadLink>
      {children}
      <div className={styles.other}>
        {platforms
          .filter((p) => p !== current)
          .map((p) => (
            <a key={p.id} href={downloads[p.installer].url}>
              {p.label}
            </a>
          ))}
      </div>
      <Link href="/download">All downloads &amp; portable versions »</Link>
    </div>
  );
}

export function InstallerList({ downloads }: { downloads: Downloads }) {
  const current = usePlatform();
  return (
    <div className={styles.installers}>
      {platforms.map((platform) => {
        const { id, name, variant, installer, portable } = platform;
        return (
          <section key={id} data-current={platform === current || undefined}>
            <h2>
              {name}
              {variant && " (" + variant + ")"}
              {platform === current && <small>Recommended</small>}
            </h2>
            <div>
              <a href={downloads[installer].url}>
                {fileLabel(installer)} <span>{downloads[installer].size}</span>
              </a>
              {portable && (
                <a href={downloads[portable].url}>
                  Portable (.zip) <span>{downloads[portable].size}</span>
                </a>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
