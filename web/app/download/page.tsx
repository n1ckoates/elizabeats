import { InstallerList } from "../../components/installers";
import { repository } from "../../lib/downloads";
import { release } from "../../lib/site-release";
import styles from "../site.module.css";

export const metadata = {
  title: "Download Elizabeats",
  description:
    "Download Elizabeats installers and portable versions for Mac, Windows and Linux.",
};

export default function DownloadPage() {
  return (
    <div className={styles.detail}>
      <h1>Download Elizabeats</h1>
      <p>
        Version <b>{release.version}</b> ·{" "}
        <time dateTime={release.published}>{release.date}</time> ·{" "}
        <a href={release.url}>Release notes</a>
      </p>
      <InstallerList downloads={release.downloads} />
      <h2>Which file should I choose?</h2>
      <p>
        On a Mac, open the Apple menu and choose <b>About This Mac</b>. If you
        see an Apple chip, choose Apple Silicon. If you see an Intel processor,
        choose Intel.
      </p>
      <p>
        Use the installer for a standard installation on Mac or Windows. For a
        portable copy, unzip the archive and run Elizabeats from the extracted
        folder. On Linux, make the AppImage executable and open it.
      </p>
      <a href={repository + "/releases"}>Older releases »</a>
    </div>
  );
}
