import { QuickDownload } from "../components/installers";
import { Screenshots } from "../components/screenshots";
import { repository } from "../lib/downloads";
import { release } from "../lib/site-release";
import styles from "./site.module.css";

export default function Home() {
  const { version, published, date, url, notes, downloads } = release;
  const releaseDate = <time dateTime={published}>{date}</time>;
  return (
    <div className={styles.home}>
      <article>
        <div className={styles.intro}>
          <h1>Welcome to Elizabeats!</h1>
          <p>
            Elizabeats is a free, open source program for radio DJs. Search your
            music folder and YouTube Music, then queue up tracks and talk breaks
            in the order you want them to air.
          </p>
        </div>
        <Screenshots preview />
      </article>
      <aside>
        <section className={styles.download}>
          <h2>Download Elizabeats</h2>
          <QuickDownload downloads={downloads}>
            <div className={styles.version}>
              Version <b>{version}</b> &nbsp; • &nbsp; {releaseDate}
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
