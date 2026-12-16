import Link from "next/link";
import { ScreenshotPreview } from "../../components/screenshots";
import { pageMetadata } from "../../lib/metadata";
import { screenshots } from "../../lib/screenshots";
import styles from "../site.module.css";

export const metadata = pageMetadata("/screenshots");

export default function ScreenshotsPage() {
  return (
    <div className={styles.gallery}>
      <h1>Elizabeats screenshots</h1>
      <p>
        Click any screenshot to enlarge it and switch between light and dark
        mode.
      </p>
      {screenshots.map((shot, index) => (
        <section key={shot.id} id={shot.id}>
          <h2>{shot.title}</h2>
          <p>{shot.description}</p>
          <ScreenshotPreview shot={shot} gallery eager={index === 0} />
        </section>
      ))}
      <Link href="/download">Download Elizabeats »</Link>
    </div>
  );
}
