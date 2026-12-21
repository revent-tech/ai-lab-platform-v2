import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { agents, type AgentSlug } from "./data.ts";

const agentSlugs = agents.map((a) => a.slug) as [AgentSlug, ...AgentSlug[]];

/**
 * One Markdown file per release and language: `changelog/<locale>/<year>-W<week>.md`. Every
 * release needs both an English and an Arabic file.
 *
 * Front matter:
 * - `title`, `summary`, `date`: shown on /changelog and in the home page teaser.
 * - `agents`: optional agent slugs (see src/data.ts), shown as links to their guides.
 * - `cover` and `coverAlt`: optional cover image, relative to the Markdown file, such as
 *   `../images/2026-W47.webp`. Without one, the release shows its agent's artwork.
 *
 * The body is the full entry, with one `###` heading per change. Images in the body use plain
 * Markdown, `![What it shows](../images/name.webp)`, and are resized at build time.
 */
const changelog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/changelog" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        summary: z.string(),
        // YAML reads an unquoted 2026-12-18 as a date; keep it as a plain YYYY-MM-DD string.
        date: z.date().transform((d) => d.toISOString().slice(0, 10)),
        agents: z.array(z.enum(agentSlugs)).default([]),
        cover: image().optional(),
        coverAlt: z.string().optional(),
      })
      .refine((d) => !d.cover || d.coverAlt, {
        message: "Describe the cover image in coverAlt",
        path: ["coverAlt"],
      }),
});

/**
 * Base URL of the app's API, such as https://ailab.revent.store/api. Set it in the environment or
 * in apps/landing/.env (astro.config.mjs loads that file). Unset, content from the API is empty.
 */
const { APP_API_URL } = process.env;

/** URL of an app API endpoint, such as `public/changelog`, with its query parameters. */
const appApi = (path: string, params: Record<string, string> = {}) => {
  const url = new URL(path.replace(/^\//, ""), APP_API_URL!.replace(/\/?$/, "/"));
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  return url;
};

const media = z.object({ url: z.string().url(), alt: z.string().min(1) });

type ApiMedia = { url: string; alt: string };
type ApiRelease = { week: string; cover?: ApiMedia; items?: { image?: ApiMedia }[] };

/** Whether a URL serves an image; checked once per URL. */
const imageChecks = new Map<string, Promise<boolean>>();
const isImage = (url: string) => {
  let check = imageChecks.get(url);
  if (!check) {
    check = fetch(url, { method: "HEAD" })
      .then((res) => res.ok && (res.headers.get("content-type") ?? "").startsWith("image/"))
      .catch(() => false);
    imageChecks.set(url, check);
  }
  return check;
};

/** The media if its image loads; otherwise undefined, with a build warning. */
const keepIfLoads = async (m: ApiMedia | undefined) => {
  if (!m || (await isImage(m.url))) return m;
  console.warn(`Changelog API: skipping image that does not load: ${m.url}`);
  return undefined;
};

/**
 * Releases from the app's changelog API, fetched once per language at build time. Ids are
 * `<locale>/<week>`, like the Markdown files. Empty when APP_API_URL is unset, and the
 * pages then use the Markdown files instead. A failing API fails the build rather than ship an
 * old list, but an image that does not load is left out with a warning.
 */
const changelogApi = defineCollection({
  loader: async () => {
    if (!APP_API_URL) return [];
    const fetchLocale = async (locale: "en" | "ar") => {
      const url = appApi("public/changelog", { locale });
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Changelog API: ${url} returned ${res.status}`);
      const { releases } = (await res.json()) as { releases: ApiRelease[] };
      return Promise.all(
        releases.map(async (r) => ({
          ...r,
          id: `${locale}/${r.week}`,
          cover: await keepIfLoads(r.cover),
          items: await Promise.all(
            (r.items ?? []).map(async (item) => ({
              ...item,
              image: await keepIfLoads(item.image),
            })),
          ),
        })),
      );
    };
    return (await Promise.all([fetchLocale("en"), fetchLocale("ar")])).flat();
  },
  schema: z.object({
    week: z.string().regex(/^\d{4}-W\d{2}$/),
    publishedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    title: z.string(),
    summary: z.string(),
    cover: media.optional(),
    // Slugs the landing does not know are dropped rather than failing the build.
    agents: z
      .array(z.string())
      .default([])
      .transform((slugs) =>
        slugs.filter((s): s is AgentSlug => agentSlugs.includes(s as AgentSlug)),
      ),
    items: z
      .array(
        z.object({
          title: z.string(),
          summary: z.string(),
          category: z.enum(["feature", "improvement", "fix"]).optional(),
          image: media.optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { changelog, changelogApi };
