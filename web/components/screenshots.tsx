"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { showModal } from "../lib/modal";
import { screenshotUrl, type Screenshot } from "../lib/screenshots";
import styles from "../app/site.module.css";

export function ScreenshotPreview({
  shot,
  gallery = false,
  eager = false,
}: {
  shot: Screenshot;
  gallery?: boolean;
  eager?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  const { id, title, width, height, alt } = shot;
  const light = screenshotUrl(id, "light");
  const full = theme && screenshotUrl(id, theme);

  return (
    <>
      <a
        className={styles.frame}
        href={light}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
            return;
          event.preventDefault();
          setTheme("light");
          showModal(dialog.current);
        }}
      >
        <Image
          src={light}
          width={width}
          height={height}
          alt={alt}
          sizes={
            gallery
              ? "(max-width: 924px) 95vw, 828px"
              : "(max-width: 740px) 95vw, 518px"
          }
          loading={eager ? "eager" : "lazy"}
        />
        <span>
          <b aria-hidden="true">⊕</b> Click to enlarge
        </span>
      </a>
      <dialog
        className={styles.viewer}
        ref={dialog}
        aria-label={title + " screenshot"}
        onClose={() => setTheme(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          {(["light", "dark"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={theme === mode}
              onClick={() => setTheme(mode)}
            >
              {mode} mode
            </button>
          ))}
          <button type="button" onClick={() => dialog.current?.close()}>
            Close ×
          </button>
        </div>
        {full && (
          <a
            href={full}
            target="_blank"
            rel="noreferrer"
            title="Open full-size image"
          >
            <Image
              src={full}
              width={width}
              height={height}
              sizes="96vw"
              alt={alt + " in " + theme + " mode"}
              loading="eager"
            />
            <span>Open full-size image ↗</span>
          </a>
        )}
      </dialog>
    </>
  );
}
