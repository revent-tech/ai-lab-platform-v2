import type { GuideSlug, IconName } from "../data";

export const toolLogos = [
  "google",
  "drive",
  "slack",
  "gmail",
  "telegram",
  "calendar",
  "meta_instagram",
] as const;
type Tool = (typeof toolLogos)[number];

type GuideArt = {
  // Walkthrough targets for the metric, status and detail cards, in that order.
  steps: readonly [number, number, number];
  connections: readonly [Tool | IconName, Tool | IconName];
  paid?: boolean;
  inputs?: boolean;
};

export const guideArt: Record<GuideSlug, GuideArt> = {
  "growth-officer": {
    steps: [3, 2, 1],
    connections: ["google", "meta_instagram"],
  },
  "sales-officer": {
    steps: [1, 3, 2],
    connections: ["gmail", "calendar"],
  },
  "candidate-screen": {
    steps: [1, 3, 4],
    connections: ["pages", "hr"],
    inputs: true,
  },
  "business-pulse": {
    steps: [2, 3, 4],
    connections: ["drive", "slack"],
    paid: true,
  },
  "seo-war-room": {
    steps: [2, 3, 4],
    connections: ["google", "slack"],
  },
  "customer-copilot": {
    steps: [0, 2, 3],
    connections: ["support", "gmail"],
  },
  "ceo-brain": {
    steps: [1, 2, 3],
    connections: ["gmail", "telegram"],
  },
  "business-dashboard": {
    steps: [3, 2, 4],
    connections: ["google", "sales"],
    paid: true,
  },
  "offer-letter": {
    steps: [0, 3, 2],
    connections: ["pages", "printer"],
    inputs: true,
  },
  "contract-sentinel": {
    steps: [1, 3, 2],
    connections: ["drive", "pages"],
  },
  "procurement-officer": {
    steps: [1, 3, 4],
    connections: ["gmail", "grid"],
  },
  "cap-table-officer": {
    steps: [2, 4, 3],
    connections: ["pages", "shield"],
    inputs: true,
  },
  "brand-radar": {
    steps: [2, 3, 4],
    connections: ["search", "slack"],
    inputs: true,
  },
  "signature-generator": {
    steps: [1, 3, 2],
    connections: ["grid", "pages"],
    inputs: true,
  },
};
