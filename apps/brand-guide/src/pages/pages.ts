import type { ComponentType } from "react";
import { exampleGroups } from "@/guide/examples.ts";
import { ComponentsPage } from "@/pages/ComponentsPage.tsx";
import { FoundationsPage } from "@/pages/FoundationsPage.tsx";
import { MarketingPage } from "@/pages/MarketingPage.tsx";
import { PromptsPage } from "@/pages/PromptsPage.tsx";
import { ReelsPage } from "@/pages/ReelsPage.tsx";
import { StartPage } from "@/pages/StartPage.tsx";
import { StudioPage } from "@/pages/StudioPage.tsx";
import { VideoPage } from "@/pages/VideoPage.tsx";
import { promptGroups } from "@/prompts/prompts.ts";

export type Page = {
  id: string;
  title: string;
  text: string;
  /** The `id` and title of each Section on the page, for the second row of the navigation. */
  sections: (readonly [string, string])[];
  Component: ComponentType;
};

export const start: Page = {
  id: "start",
  title: "Start",
  text: "",
  sections: [],
  Component: StartPage,
};

export const topics: Page[] = [
  {
    id: "foundations",
    title: "Foundations",
    text: "What we say we do, logo, color, type, shape, the 14 agents and how we write.",
    sections: [
      ["positioning", "Positioning"],
      ["identity", "Logo"],
      ["colors", "Color"],
      ["typography", "Type"],
      ["shape", "Shape"],
      ["agents", "Agents"],
      ["voice", "Voice"],
    ],
    Component: FoundationsPage,
  },
  {
    id: "components",
    title: "Components",
    text: "Every interface component live, with the code that draws it.",
    sections: exampleGroups.map((group) => [group.id, group.title] as const),
    Component: ComponentsPage,
  },
  {
    id: "marketing",
    title: "Marketing",
    text: "Campaign graphics with captions, canvas sizes, copy, email and handouts.",
    sections: [
      ["campaigns", "Campaign graphics"],
      ["canvases", "Canvases"],
      ["copy", "Copy bank"],
      ["email", "Email"],
      ["handouts", "Handouts"],
      ["before-publishing", "Before publishing"],
    ],
    Component: MarketingPage,
  },
  {
    id: "studio",
    title: "Studio",
    text: "Make a campaign graphic: pick a campaign, change the words, size or theme, and download a PNG.",
    sections: [],
    Component: StudioPage,
  },
  {
    id: "video",
    title: "Video",
    text: "The films we have, and the overlays, motion and export settings for new ones.",
    sections: [
      ["films", "Films"],
      ["overlays-video", "Overlays"],
      ["motion", "Motion and sound"],
      ["export", "Export"],
    ],
    Component: VideoPage,
  },
  {
    id: "reels",
    title: "Reels",
    text: "Vertical video: a worked storyboard, safe areas, captions and files.",
    sections: [
      ["storyboard", "Storyboard"],
      ["safe-areas", "Safe areas"],
      ["captions", "Captions"],
      ["reel-files", "Files"],
    ],
    Component: ReelsPage,
  },
  {
    id: "prompts",
    title: "Prompts",
    text: "Copy-ready prompts for copy, images, video, reels, design and brand checks.",
    sections: [
      ["brand-context", "Brand context"],
      ...promptGroups.map((group) => [`prompts-${group.id}`, group.title] as const),
    ],
    Component: PromptsPage,
  },
];

/** The page a hash points at: a page's own id, or the id of one of its sections. */
export const pageOf = (id: string): Page =>
  topics.find((page) => page.id === id || page.sections.some(([section]) => section === id)) ??
  start;
