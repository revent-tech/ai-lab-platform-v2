import maxCover from "@/assets/max-film-cover.webp";

/** Where the landing's films are served from; the same origin as in apps/landing/src/lib/media.ts. */
const MEDIA_ORIGIN = "https://media.reventailab.com";

const files = import.meta.glob<string>(
  ["@landing/tour/*.{jpg,vtt}", "@landing/custom-agents/*.{jpg,vtt}"],
  { eager: true, query: "?url", import: "default" },
);
const local = (file: string) =>
  Object.entries(files).find(([path]) => path.endsWith(`/${file}`))?.[1];

/** Films on the media server come in both languages and themes. */
export const hostedFilms = [
  {
    id: "tour",
    title: "Product tour",
    text: "A narrated walk through the workspace, on the landing page.",
    spec: "2 min 26 s, 1600 × 900 for the web, master 1920 × 1080 at 30 fps",
  },
  {
    id: "custom-agents",
    title: "Custom agents",
    text: "How a custom agent is briefed and built, on the partners and custom agents pages.",
    spec: "1 min 28 s, 1600 × 900 for the web, master 1920 × 1080 at 30 fps",
  },
];

export type HostedFilm = (typeof hostedFilms)[number];

export const filmFiles = (id: string, locale: string, theme: string) => ({
  video: `${MEDIA_ORIGIN}/media/${id}/${locale}-${theme}.mp4`,
  poster: local(`${id}/${locale}-${theme}.jpg`),
  captions: local(`${id}/${locale}.vtt`),
});

export const maxFilm = {
  title: "Revent Max, 2 months free",
  text: "The launch offer film, with 3D scenes and its own score. It is not on the media server: the master and its project are in docs/marketing/max-plan-video, which Git ignores, so ask for the file.",
  spec: "40 s, 1920 × 1080, 60 fps, English",
  cover: maxCover,
};
