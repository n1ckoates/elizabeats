import { Suspense } from "react";
import { InstallerList } from "../../components/installers";
import { MacInstallSteps } from "../../components/mac-install";
import { ReleaseInfo, sizeLabels } from "../../components/release";
import { latestRelease, repository } from "../../lib/downloads";
import { pageMetadata } from "../../lib/metadata";
import styles from "../site.module.css";

export const metadata = pageMetadata("/download");

export default function DownloadPage() {
  return (
    <div className={styles.detail}>
      <h1>Download Elizabeats</h1>
      <p>
        <Suspense fallback={<a href={latestRelease}>Latest release</a>}>
          <ReleaseInfo showNotes />
        </Suspense>
      </p>
      <InstallerList sizes={sizeLabels} />
      <h2 id="mac">Installing Elizabeats on Mac</h2>
      <p>
        Check <b>About This Mac</b> in the Apple menu. Choose Apple Silicon for
        an Apple chip or Intel for an Intel processor.
      </p>
      <MacInstallSteps />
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
