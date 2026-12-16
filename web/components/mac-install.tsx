"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { MacFormat } from "../lib/downloads";
import styles from "./mac-install.module.css";

function FinderIllustration({ disk }: { disk: boolean }) {
  return (
    <div className={styles.finder} aria-hidden="true">
      <div className={styles.titlebar}>{disk ? "Elizabeats" : "Finder"}</div>
      <div className={styles.icons}>
        <div>
          <Image src="/icon.png" alt="" width={56} height={56} />
          Elizabeats
        </div>
        <div>
          <Image src="/images/applications.svg" alt="" width={56} height={56} />
          Applications
        </div>
      </div>
    </div>
  );
}

export function MacInstallSteps({ format }: { format: MacFormat }) {
  const disk = format === "DMG";
  return (
    <ol className={styles.steps}>
      <li>
        <strong>{disk ? "Open the disk image" : "Unzip the app"}</strong>
        Double-click the Elizabeats {disk ? ".dmg" : ".zip"} file in Downloads.
      </li>
      <li>
        <strong>Drag Elizabeats to Applications</strong>
        {disk
          ? "When the copy finishes, eject the Elizabeats disk image."
          : "In Finder, drag the extracted app into your Applications folder."}
        <FinderIllustration disk={disk} />
      </li>
      <li>
        <strong>Open Elizabeats</strong>
        Double-click Elizabeats in Applications. Apple hasn’t notarized this
        app, so macOS may say it can’t verify the developer.
      </li>
      <li>
        <strong>If macOS can’t verify the app</strong>
        If you trust this download, go to{" "}
        <b>System Settings → Privacy &amp; Security</b>. Click{" "}
        <b>Open Anyway</b> for Elizabeats and confirm with Touch ID or a
        password if prompted. You may need administrator access.
        <Image
          className={styles.security}
          src="/images/mac-security.svg"
          alt=""
          width={270}
          height={142}
        />
      </li>
    </ol>
  );
}

export function MacInstallDialog({
  url,
  format,
  onClose,
}: {
  url: string;
  format: MacFormat;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      className={styles.dialog}
      aria-labelledby="mac-guide-title"
      ref={dialog}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      <div>
        <header>
          <Image src="/icon.png" width={54} height={54} alt="" />
          <div>
            <h2 id="mac-guide-title">Installing Elizabeats on Mac</h2>
            <p>
              Download didn’t start? <a href={url}>Try again</a>
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </header>
        <MacInstallSteps format={format} />
        <footer>
          <a
            href="https://support.apple.com/en-us/102445"
            target="_blank"
            rel="noreferrer"
          >
            Apple’s guide to opening apps »
          </a>
          <button type="button" onClick={() => dialog.current?.close()}>
            Got it
          </button>
        </footer>
      </div>
    </dialog>
  );
}
