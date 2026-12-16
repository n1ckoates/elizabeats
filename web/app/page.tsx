import { QuickDownload } from "../components/installers";
import { ScreenshotPreview } from "../components/screenshots";
import { repository } from "../lib/downloads";
import { pageMetadata, softwareJsonLd } from "../lib/metadata";
import { screenshots } from "../lib/screenshots";
import { getLatestRelease } from "../lib/site-release";
import styles from "./site.module.css";

export const metadata = pageMetadata("/");

export default async function Home() {
  const release = await getLatestRelease();
  const { version, published, date, url, notes, downloads } = release;
  const releaseDate = <time dateTime={published}>{date}</time>;
  return (
    <div className={styles.home}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: softwareJsonLd(release) }}
      />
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
          <QuickDownload downloads={downloads}>
            <div className={styles.version}>
              Release <b>{version}</b> · {releaseDate}
            </div>
          </QuickDownload>
        </section>
        <section className={styles.news}>
          <h2>What’s new</h2>
          <div>
            {releaseDate}
            <a href={url}>Elizabeats {version} released</a>
            {notes.titles.length === 1 && <strong>{notes.titles[0]}</strong>}
            {notes.titles.length > 1 && (
              <ul>
                {notes.titles.map((title, i) => (
                  <li key={i}>{title}</li>
                ))}
              </ul>
            )}
            {notes.description && <p>{notes.description}</p>}
            {notes.more && <a href={url}>All changes »</a>}
            <a href={repository + "/releases"}>Older releases »</a>
          </div>
        </section>
      </aside>
    </div>
  );
}
