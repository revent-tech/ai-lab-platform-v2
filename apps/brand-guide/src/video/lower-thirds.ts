import { agents } from "@/guide/agents.ts";

const files = import.meta.glob<string>("@kit/Reels/Lower-thirds/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

/** The transparent name label of each agent, for bright and dark footage. */
export const lowerThirds = agents.map(({ slug, name }) => {
  const url = (theme: "light" | "dark") => {
    const found = Object.entries(files).find(([path]) => path.endsWith(`/${slug}-${theme}.png`));
    if (!found) throw new Error(`The kit has no ${theme} lower third for "${slug}".`);
    return found[1];
  };
  return { slug, name, light: url("light"), dark: url("dark") };
});
