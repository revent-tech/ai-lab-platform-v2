import source from "@kit/Source/agents.json";

const artwork = import.meta.glob<string>("@kit/Artwork/Web/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

const imageFor = (slug: string) =>
  Object.entries(artwork).find(([file]) => file.endsWith(`/${slug}.webp`))?.[1] ?? "";

/** The kit's 14 agents, each with the URL of its artwork. */
export const agents = source.map((agent) => ({ ...agent, image: imageFor(agent.slug) }));

export type Agent = (typeof agents)[number];

export function agent(slug: string): Agent {
  const found = agents.find((a) => a.slug === slug);
  if (!found) throw new Error(`The kit has no agent "${slug}".`);
  return found;
}
