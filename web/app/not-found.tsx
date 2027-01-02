import type { Metadata } from "next";
import Link from "next/link";
import styles from "./site.module.css";

export const metadata: Metadata = { title: "Page not found – Elizabeats" };

export default function NotFound() {
  return (
    <div className={styles.detail}>
      <h1>Page not found</h1>
      <p>Sorry, there’s nothing at this address.</p>
      <Link href="/">Back to the home page »</Link>
    </div>
  );
}
