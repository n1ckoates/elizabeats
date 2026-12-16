"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { repository } from "../lib/downloads";
import styles from "../app/site.module.css";

export function Navigation() {
  const path = usePathname();
  return (
    <nav aria-label="Main" className={styles.nav}>
      <Link href="/" aria-current={path === "/" ? "page" : undefined}>
        Home
      </Link>
      <Link
        href="/download"
        aria-current={path === "/download" ? "page" : undefined}
      >
        Download
      </Link>
      <Link
        href="/screenshots"
        aria-current={path === "/screenshots" ? "page" : undefined}
      >
        Screenshots
      </Link>
      <a href={repository + "/releases"}>Release notes</a>
      <a href={repository}>Source code</a>
      <a href={repository + "/issues"}>Report a bug »</a>
    </nav>
  );
}
