import { brandTags } from "@/prompts/brand-values.ts";
import { parseTemplate, readMarkdown } from "@/prompts/template.ts";

/** Every prompt is a Markdown file, src/prompts/<group>/<order>-<name>.md. See the README there. */
const files = import.meta.glob<string>("./*/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

function promptsIn(group: string) {
  return Object.keys(files)
    .filter((path) => path.startsWith(`./${group}/`))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((path) => {
      const { meta, body } = readMarkdown(files[path]!);
      const { title, use, tool, attach } = meta;
      if (!title || !use || !tool) throw new Error(`${path} needs a title, a use and a tool.`);
      try {
        return { id: path, title, use, tool, attach, ...parseTemplate(body, brandTags) };
      } catch (error) {
        throw new Error(`${path}: ${(error as Error).message}`, { cause: error });
      }
    });
}

export type Prompt = ReturnType<typeof promptsIn>[number];

export const promptGroups = [
  { id: "copy", title: "Copy", text: "Posts, ads, email and pages, in either language." },
  {
    id: "images",
    title: "Images",
    text: "Image models change shapes and spell badly, so give them the real artwork and add the logo and words yourself.",
  },
  {
    id: "video",
    title: "Video",
    text: "From an idea to a script, shots, voice and music, or a film built in code.",
  },
  { id: "reels", title: "Reels", text: "Short vertical video that works with the sound off." },
  {
    id: "design",
    title: "Design and code",
    text: "Screens, pages and slides that use our own components.",
  },
  { id: "review", title: "Checks", text: "Run one of these on anything before it goes out." },
].map((group) => ({ ...group, prompts: promptsIn(group.id) }));
