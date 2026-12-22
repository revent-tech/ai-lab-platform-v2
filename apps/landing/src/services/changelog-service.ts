/** The app's changelog endpoint, read at build time by src/content.config.ts. */
import type { Locale } from "../lib/site.ts";
import { apiUrl } from "./api-url.ts";

export type ChangelogRequest = { baseUrl: string; locale: Locale };

export type ApiMedia = { url: string; alt: string };

/** A release as sent; the `changelog` collection's schema validates it. */
export type ApiRelease = {
  week: string;
  publishedOn: string;
  title: string;
  summary: string;
  agents?: string[];
  cover?: ApiMedia;
  items?: {
    title: string;
    summary: string;
    category?: "feature" | "improvement" | "fix";
    image?: ApiMedia;
  }[];
};

export type ChangelogResponse = { releases: ApiRelease[] };

/** Throws when the API cannot be reached or does not answer with success. */
export async function getChangelog({
  baseUrl,
  locale,
}: ChangelogRequest): Promise<ChangelogResponse> {
  const url = apiUrl(baseUrl, "public/changelog", { locale });
  const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`Changelog API: ${url} returned ${res.status}`);
  return (await res.json()) as ChangelogResponse;
}
