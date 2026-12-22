import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { agents, type AgentSlug } from "./data.ts";
import { getChangelog, type ApiMedia, type ApiRelease } from "./services/changelog-service.ts";

const agentSlugs = agents.map((a) => a.slug) as [AgentSlug, ...AgentSlug[]];

/**
 * Base URL of the app's API, such as https://ailab.revent.store/api. Set it in the environment or
 * in apps/landing/.env; astro.config.mjs loads that file and stops when it is missing.
 */
const { APP_API_URL } = process.env;

const media = z.object({ url: z.string().url(), alt: z.string().min(1) });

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
 * Releases from the app's changelog API, fetched once per language at build time, with ids
 * `<locale>/<week>`. A failing API fails the build rather than ship an old list, but an image
 * that does not load is left out with a warning. In `astro dev` an unreachable API only warns and
 * the changelog is empty, so the rest of the site keeps working without the app running.
 */
const changelog = defineCollection({
  loader: async () => {
    const fetchLocale = async (locale: "en" | "ar") => {
      let releases: ApiRelease[];
      try {
        ({ releases } = await getChangelog({ baseUrl: APP_API_URL!, locale }));
      } catch (error) {
        if (!import.meta.env.DEV) throw error;
        console.warn("Changelog API unavailable, skipping the changelog in dev:", error);
        return [];
      }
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

export const collections = { changelog };
