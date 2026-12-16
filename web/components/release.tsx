import { Suspense } from "react";
import { latestRelease, platforms } from "../lib/downloads";
import { softwareJsonLd } from "../lib/metadata";
import { getLatestRelease } from "../lib/site-release";

async function FileSize({ filename }: { filename: string }) {
  const release = await getLatestRelease();
  const size = release?.sizes[filename];
  return size ? <span>{size}</span> : null;
}

// The client picks the platform. Only the size labels need release data.
export const sizeLabels = Object.fromEntries(
  platforms.map(({ id, filename }) => [
    id,
    <Suspense key={id} fallback={null}>
      <FileSize filename={filename} />
    </Suspense>,
  ]),
);

export async function ReleaseInfo({
  showNotes = false,
}: {
  showNotes?: boolean;
}) {
  const release = await getLatestRelease();
  if (!release) return <a href={latestRelease}>Latest release</a>;
  return (
    <>
      {showNotes ? "GitHub release" : "Release"} <b>{release.version}</b> ·{" "}
      <time dateTime={release.published}>{release.date}</time>
      {showNotes && (
        <>
          {" · "}
          <a href={release.url}>Release notes</a>
        </>
      )}
    </>
  );
}

export async function ReleaseNotes() {
  const release = await getLatestRelease();
  if (!release) return <a href={latestRelease}>Latest release notes »</a>;
  const { published, date, version, url, notes } = release;
  return (
    <>
      <time dateTime={published}>{date}</time>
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
    </>
  );
}

export async function SoftwareMetadata() {
  const release = await getLatestRelease();
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: softwareJsonLd(release) }}
    />
  );
}
