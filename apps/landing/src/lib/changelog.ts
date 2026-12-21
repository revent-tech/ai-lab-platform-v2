import { agents, tones } from "../data.ts";
import type { Locale } from "./site.ts";

/** The shape of a changelog collection entry that this module reads. */
export type ChangelogEntry = {
  id: string;
  data: { title: string; summary: string; date: string; agents: readonly string[] };
};

export type Release<E extends ChangelogEntry = ChangelogEntry> = E["data"] & {
  /** Release id such as 2026-W46; also the anchor on /changelog. */
  week: string;
  entry: E;
};

/** What the home page teaser needs from a release. */
export type TeaserRelease = { week: string; date: string; title: string; summary: string };

/** Entry ids look like `en/2026-w46`: Astro lowercases them. */
const parse = (id: string) => {
  const [locale, week] = id.split("/");
  return { locale, week: week!.toUpperCase() };
};

/**
 * The releases of one language, newest first. Fails the build when a release exists in only one
 * language, so Arabic cannot fall behind.
 */
export function releasesFor<E extends ChangelogEntry>(entries: E[], locale: Locale): Release<E>[] {
  const weeks = (l: Locale) =>
    new Set(entries.filter((e) => parse(e.id).locale === l).map((e) => parse(e.id).week));
  const en = weeks("en");
  const ar = weeks("ar");
  const missing = [
    ...[...en].filter((w) => !ar.has(w)).map((w) => `${w} has no Arabic file`),
    ...[...ar].filter((w) => !en.has(w)).map((w) => `${w} has no English file`),
  ];
  if (missing.length) throw new Error(`Changelog files are out of step: ${missing.join("; ")}`);

  return entries
    .filter((e) => parse(e.id).locale === locale)
    .map((entry) => ({ ...entry.data, week: parse(entry.id).week, entry }))
    .sort((a, b) => b.date.localeCompare(a.date) || b.week.localeCompare(a.week));
}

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
