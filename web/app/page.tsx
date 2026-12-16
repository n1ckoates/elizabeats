import { Suspense } from "react";
import { QuickDownload } from "../components/installers";
import {
  ReleaseInfo,
  ReleaseNotes,
  sizeLabels,
  SoftwareMetadata,
} from "../components/release";
import { ScreenshotPreview } from "../components/screenshots";
import { latestRelease, repository } from "../lib/downloads";
import { pageMetadata } from "../lib/metadata";
import { screenshots } from "../lib/screenshots";
import styles from "./site.module.css";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <div className={styles.home}>
      <Suspense fallback={null}>
        <SoftwareMetadata />
      </Suspense>
      <article>
        <div className={styles.intro}>
          <h1>Welcome to Elizabeats!</h1>
          <p>
            Elizabeats is free, open source radio playout software for DJs.
            Search your music folder and YouTube Music, then queue up tracks and
            talk breaks in the order you want them to air.
          </p>
        </div>
        <ScreenshotPreview shot={screenshots[0]} eager />
        <section className={styles.features}>
          <h2>Features</h2>
          <ul>
            <li>Time your talk breaks with the on-air clock.</li>
            <li>Set the length of crossfades between tracks.</li>
            <li>Restore your queue after a crash.</li>
            <li>Check the play log to see what aired and when.</li>
          </ul>
        </section>
      </article>
      <aside>
        <section className={styles.download}>
          <h2>Download Elizabeats</h2>
          <QuickDownload sizes={sizeLabels}>
            <div className={styles.version}>
              <Suspense fallback="Latest release">
                <ReleaseInfo />
              </Suspense>
            </div>
          </QuickDownload>
        </section>
        <section className={styles.news}>
          <h2>What’s new</h2>
          <div>
            <Suspense
              fallback={<a href={latestRelease}>Latest release notes »</a>}
            >
              <ReleaseNotes />
            </Suspense>
            <a href={repository + "/releases"}>Older releases »</a>
          </div>
        </section>
      </aside>
    </div>
  );
}
