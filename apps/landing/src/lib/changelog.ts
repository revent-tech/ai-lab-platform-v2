import type { ImageMetadata } from "astro";
import { agents, tones } from "../data.ts";
import type { Locale } from "./site.ts";

export type Category = "feature" | "improvement" | "fix";

/** A local image from a Markdown file, or an image URL from the API. */
export type Media = { src: ImageMetadata | string; alt: string };

export type ReleaseItem = { title: string; summary: string; category?: Category; image?: Media };

/** A release from either source, in one shape for the page and the teaser. */
export type Release<E = unknown> = {
  /** Release id such as 2026-W46; also the anchor on /changelog. */
  week: string;
  locale: string;
  date: string;
  title: string;
  summary: string;
  agents: readonly string[];
  cover?: Media;
  /** Changes from the API. Markdown releases have their body in `entry` instead. */
  items?: ReleaseItem[];
  /** The Markdown entry, to render its body. */
  entry?: E;
};

/** A Markdown file from the `changelog` collection. */
type MarkdownEntry = {
  id: string;
  data: {
    title: string;
    summary: string;
    date: string;
    agents: readonly string[];
    cover?: ImageMetadata;
    coverAlt?: string;
  };
};

/** A release from the `changelogApi` collection. */
type ApiEntry = {
  id: string;
  data: {
    week: string;
    publishedOn: string;
    title: string;
    summary: string;
    agents: readonly string[];
    cover?: { url: string; alt: string };
    items: {
      title: string;
      summary: string;
      category?: Category;
      image?: { url: string; alt: string };
    }[];
  };
};

/** Ids are `<locale>/<week>`; Astro lowercases the Markdown ones. */
const parse = (id: string) => {
  const [locale, week] = id.split("/");
  return { locale: locale!, week: week!.toUpperCase() };
};

const fromMarkdown = <E extends MarkdownEntry>(entry: E): Release<E> => {
  const { title, summary, date, agents, cover, coverAlt } = entry.data;
  return {
    ...parse(entry.id),
    date,
    title,
    summary,
    agents,
    cover: cover && { src: cover, alt: coverAlt! },
    entry,
  };
};

const fromApi = <E>(entry: ApiEntry): Release<E> => {
  const { publishedOn, title, summary, agents, cover, items } = entry.data;
  const media = (m?: { url: string; alt: string }) => m && { src: m.url, alt: m.alt };
  return {
    ...parse(entry.id),
    date: publishedOn,
    title,
    summary,
    agents,
    cover: media(cover),
    items: items.map((i) => ({ ...i, image: media(i.image) })),
  };
};

/**
 * The releases of one language, newest first: from the API when it is configured, otherwise from
 * the Markdown files. Fails the build when a release exists in only one language, so Arabic
 * cannot fall behind.
 */
export function releasesFor<E extends MarkdownEntry>(
  sources: { api: ApiEntry[]; markdown: E[] },
  locale: Locale,
): Release<E>[] {
  const all: Release<E>[] = sources.api.length
    ? sources.api.map((e) => fromApi<E>(e))
    : sources.markdown.map(fromMarkdown);
  const weeks = (l: Locale) => new Set(all.filter((r) => r.locale === l).map((r) => r.week));
  const en = weeks("en");
  const ar = weeks("ar");
  const missing = [
    ...[...en].filter((w) => !ar.has(w)).map((w) => `${w} has no Arabic version`),
    ...[...ar].filter((w) => !en.has(w)).map((w) => `${w} has no English version`),
  ];
  if (missing.length) throw new Error(`Changelog languages are out of step: ${missing.join("; ")}`);

  return all
    .filter((r) => r.locale === locale)
    .sort((a, b) => b.date.localeCompare(a.date) || b.week.localeCompare(a.week));
}

/** What the home page teaser needs from a release. */
export type TeaserRelease = { week: string; date: string; title: string; summary: string };

export const teaser = ({ week, date, title, summary }: Release): TeaserRelease => ({
  week,
  date,
  title,
  summary,
});

/** Week number of a release id, such as 47 for 2026-W47. */
export const weekNumber = (week: string) => Number(week.split("-W")[1]);

/** The agents a release names, with their artwork, in the order given. */
export const releaseAgents = (slugs: readonly string[]) =>
  slugs.flatMap((slug) => agents.filter((a) => a.slug === slug));

/**
 * Artwork and brand tone for a release without a cover image: its first agent's, or one picked
 * from the week number so neighbouring releases differ.
 */
export function releaseArt(release: { week: string; agents: readonly string[] }) {
  const art = releaseAgents(release.agents)[0]?.art ?? weekNumber(release.week) % tones.length;
  return { art, tone: tones[art]! };
}
