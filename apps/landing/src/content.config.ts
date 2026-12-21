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

export const collections = { changelog };
