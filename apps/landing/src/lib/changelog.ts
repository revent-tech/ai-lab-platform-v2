import { agentArt, agents, tones } from "../data.ts";
import type { Locale } from "./site.ts";

export type Category = "feature" | "improvement" | "fix";

/** An image URL from the API, with its description. */
export type Media = { src: string; alt: string };

export type ReleaseItem = { title: string; summary: string; category?: Category; image?: Media };

/** A release, in one shape for the page and the teaser. */
export type Release = {
  /** Release id such as 2026-W46; also the anchor on /changelog. */
  week: string;
  locale: string;
  date: string;
  title: string;
  summary: string;
  agents: readonly string[];
  cover?: Media;
  items: ReleaseItem[];
};

/** A release from the `changelog` collection. */
type Entry = {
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

const toRelease = ({ id, data }: Entry): Release => {
  const { week, publishedOn, title, summary, agents, cover, items } = data;
  const media = (m?: { url: string; alt: string }) => m && { src: m.url, alt: m.alt };
  return {
    week,
    locale: id.split("/")[0]!,
    date: publishedOn,
    title,
    summary,
    agents,
    cover: media(cover),
    items: items.map((i) => ({ ...i, image: media(i.image) })),
  };
};

/**
 * The releases of one language, newest first. Fails the build when a release exists in only one
 * language, so Arabic cannot fall behind.
 */
export function releasesFor(entries: Entry[], locale: Locale): Release[] {
  const all = entries.map(toRelease);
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
  const agent = releaseAgents(release.agents)[0];
  const art = agent?.art ?? weekNumber(release.week) % tones.length;
  return {
    art,
    artSrc: agent ? agentArt(agent.slug, 320) : `/media/${art}-320.webp`,
    tone: tones[art]!,
  };
}
