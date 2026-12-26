import planner from "@kit/Marketing/Post planner.csv?raw";
import { parseCsv } from "@/lib/csv.ts";
import { presets } from "@/studio/presets.ts";

const images = import.meta.glob<string>("@kit/Campaigns/Web/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});

/** The kit's planned posts, each with its graphic. The planner is the only source of the text. */
export const campaigns = parseCsv(planner).map((row, i) => {
  const name = row.File!.replace(".png", "");
  const image = Object.entries(images).find(([file]) => file.endsWith(`/${name}.jpg`))?.[1];
  if (!image) throw new Error(`The kit has no graphic for "${row.File}".`);
  return {
    file: `${name}.jpg`,
    // The studio keeps the planner's order.
    preset: presets[i]!.id,
    title: name.replace(/^\d+-/, "").replaceAll("-", " "),
    image,
    channel: row["Channel suggestion"]!,
    locale: row.Language === "AR" ? ("ar" as const) : ("en" as const),
    caption: row.Caption!,
    alt: row["Alt text"]!,
    url: row.Destination!,
    status: row.Status!,
  };
});

export type Campaign = (typeof campaigns)[number];

const isSpotlight = (campaign: Campaign) => campaign.channel === "Agent spotlight";

export const campaignSets = [
  { id: "general", title: "General", campaigns: campaigns.filter((c) => !isSpotlight(c)) },
  { id: "spotlights", title: "Agent spotlights", campaigns: campaigns.filter(isSpotlight) },
];
