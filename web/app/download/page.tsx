import { InstallerList } from "../../components/installers";
import { MacInstallSteps } from "../../components/mac-install";
import { repository } from "../../lib/downloads";
import { release } from "../../lib/site-release";
import styles from "../site.module.css";

export const metadata = {
  title: "Download Elizabeats",
  description:
    "Get Elizabeats for Mac, Windows and Linux and learn how to open it for the first time.",
};

export default function DownloadPage() {
  return (
    <div className={styles.detail}>
      <h1>Download Elizabeats</h1>
      <p>
        GitHub release <b>{release.version}</b> ·{" "}
        <time dateTime={release.published}>{release.date}</time> ·{" "}
        <a href={release.url}>Release notes</a>
      </p>
      <InstallerList downloads={release.downloads} />
      <h2 id="mac">Installing Elizabeats on Mac</h2>
      <p>
        Check <b>About This Mac</b> in the Apple menu. Choose Apple Silicon for
        an Apple chip or Intel for an Intel processor.
      </p>
      <MacInstallSteps format={release.downloads.macFormat} />
      <h2>Windows</h2>
      <p>
        We recommend the Microsoft Store. Microsoft signs the app and handles
        updates. If you need the portable version, extract the entire ZIP and
        open <b>Elizabeats.exe</b>. The portable copy is unsigned and may
        trigger a SmartScreen warning.
      </p>
      <h2>Linux</h2>
      <p>Make the AppImage executable in your file manager, then open it.</p>
      <a href={repository + "/releases"}>Older releases »</a>
    </div>
  );
}
