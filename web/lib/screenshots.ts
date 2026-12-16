export const screenshots = [
  {
    id: "app",
    title: "On air",
    description:
      "Line up tracks and talk breaks before your show. The on-air clock counts down to the end of the track, your next break and the top of the hour.",
    alt: "Elizabeats playing Paper Rings with two talk breaks in the queue and 5:35 until the next break",
    width: 2000,
    height: 1149,
  },
  {
    id: "search",
    title: "Finding music",
    description:
      "Search your music folder and YouTube Music together. Choose Play next for a request or Add to queue to save it for later in the show.",
    alt: "Olivia Rodrigo search results with Play next highlighted in the track menu during a talk break",
    width: 2880,
    height: 1654,
  },
  {
    id: "log",
    title: "Play history",
    description:
      "See which tracks aired, which you skipped and when you took a break. Select a date to look up an earlier show or copy the play log to share it.",
    alt: "Play log listing tracks and breaks by start time, with Completed, Skipped and Playing labels",
    width: 2880,
    height: 1654,
  },
  {
    id: "playback",
    title: "Playback settings",
    description:
      "Choose how long adjacent tracks overlap. Set a crossfade of up to 15 seconds or turn it off to let each track finish before the next one starts.",
    alt: "Playback settings with the crossfade duration menu open and 3 seconds selected",
    width: 2880,
    height: 1654,
  },
] as const;

export type Screenshot = (typeof screenshots)[number];

export function screenshotUrl(id: Screenshot["id"], theme: "light" | "dark") {
  return `/images/${id}-${theme}.webp`;
}
