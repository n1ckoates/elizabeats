import type { Metadata, Viewport } from "next";
import { Source_Sans_3 } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { Navigation } from "../components/navigation";
import { repository } from "../lib/downloads";
import { siteUrl } from "../lib/metadata";
import "./globals.css";
import styles from "./site.module.css";

const sourceSans = Source_Sans_3({ subsets: ["latin"] });

export const viewport: Viewport = { themeColor: "#adcfec" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={sourceSans.className}>
        <div className={styles.site}>
          <header>
            <Link href="/" className={styles.masthead}>
              <Image
                src="/icon.png"
                alt=""
                width={131}
                height={131}
                loading="eager"
              />
              <div>
                <span>Elizabeats</span>
                <b>Free radio playout software for DJs</b>
              </div>
            </Link>
            <Navigation />
          </header>
          <main>{children}</main>
          <footer className={styles.footer}>
            <span>
              © 2026 <a href="https://nickoates.com">Nick Oates</a>
            </span>
            <span>
              <Link href="/privacy">Privacy</Link> ·{" "}
              <a href={repository + "/blob/HEAD/LICENSE"}>MIT License</a> ·{" "}
              <a href={repository}>GitHub</a>
            </span>
          </footer>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
