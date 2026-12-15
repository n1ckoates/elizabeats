"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "../app/site.module.css";

export function Screenshots({ preview = false }: { preview?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [theme, setTheme] = useState("light");
  const alt =
    "Elizabeats with the on-air clock, a queue of tracks and talk breaks, and YouTube Music search results";
  return (
    <>
      <a
        className={preview ? styles.frame : undefined}
        href="/images/app-light.webp"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
            return;
          event.preventDefault();
          dialog.current?.showModal();
        }}
      >
        {preview ? (
          <>
            <Image
              src="/images/app-light.webp"
              width={2000}
              height={1149}
              alt={alt}
              loading="eager"
            />
            <span>
              <b aria-hidden="true">⊕</b> Click to enlarge
            </span>
          </>
        ) : (
          "Screenshots"
        )}
      </a>
      <dialog
        className={styles.viewer}
        ref={dialog}
        aria-label="Elizabeats screenshots"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          {["light", "dark"].map((mode) => (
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
        <a
          href={`/images/app-${theme}.webp`}
          target="_blank"
          rel="noreferrer"
          title="Open full-size image"
        >
          <Image
            src={`/images/app-${theme}.webp`}
            width={2000}
            height={1149}
            alt={alt}
          />
        </a>
      </dialog>
    </>
  );
}
