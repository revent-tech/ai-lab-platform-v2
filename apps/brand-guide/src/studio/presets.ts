import { agents } from "@/guide/agents.ts";
import type { FormatId } from "@/studio/formats.ts";

export type Design = {
  format: FormatId;
  dark: boolean;
  /** Slug of the agent whose artwork is shown. */
  artwork: string;
  headline: string;
  text: string;
  action: string;
};

export type Preset = {
  id: string;
  name: string;
  /** The text is about this artwork's agent, so the artwork cannot be changed. */
  locked: boolean;
  design: Design;
};

const general = (
  id: string,
  name: string,
  design: Partial<Design> & Pick<Design, "format" | "artwork" | "headline">,
  locked = false,
): Preset => ({
  id,
  name,
  locked,
  design: { dark: false, text: "", action: "", ...design },
});

/** The kit's 12 campaigns, in the order of its post planner. */
export const generalPresets = [
  general("launch", "Launch", {
    format: "link",
    dark: true,
    artwork: "growth-officer",
    headline: "Your AI workforce,\nready on day one.",
    text: "Bring sales, marketing and operations into one workspace.",
    action: "Explore the agents",
  }),
  general("human-approval", "Human approval", {
    format: "square",
    artwork: "ceo-brain",
    headline: "AI drafts.\nYou decide.",
    text: "Review the work before anything gets published or paid for.",
    action: "See how it works",
  }),
  general(
    "marketing",
    "Marketing",
    {
      format: "portrait",
      dark: true,
      artwork: "growth-officer",
      headline: "A week of posts.\nOne brief.",
      text: "Growth Officer drafts a calendar in Arabic and English for your team to review.",
      action: "Meet Growth Officer",
    },
    true,
  ),
  general(
    "sales",
    "Sales",
    {
      format: "story",
      artwork: "sales-officer",
      headline: "From a lead to\na proposal.",
      text: "Sales Officer uses your playbook to draft proposals in Arabic and English.",
      action: "Meet Sales Officer",
    },
    true,
  ),
  general(
    "support",
    "Support",
    {
      format: "video",
      artwork: "customer-copilot",
      headline: "Two languages.\nOne support team.",
      text: "Customer Copilot drafts replies from your FAQs and policies.",
      action: "See Customer Copilot",
    },
    true,
  ),
  general("product-tour", "Product tour", {
    format: "video",
    dark: true,
    artwork: "seo-war-room",
    headline: "Inside Revent\nAI Lab.",
    text: "See how your team can work with AI agents in one workspace.",
    action: "Watch the tour",
  }),
  general("brand-banner", "Brand banner", {
    format: "banner",
    artwork: "ceo-brain",
    headline: "Your AI workforce.",
  }),
  general("email", "Email", {
    format: "email",
    dark: true,
    artwork: "candidate-screen",
    headline: "Meet your AI team.",
  }),
  general("arabic-review", "Arabic review", {
    format: "portrait",
    artwork: "growth-officer",
    headline: "وكلاء الذكاء الاصطناعي\nيُعدّون المسودة.\nوالقرار لك.",
    text: "راجع المحتوى ووافق عليه قبل النشر.",
    action: "اكتشف كيف نعمل",
  }),
  general(
    "arabic-support",
    "Arabic support",
    {
      format: "story",
      dark: true,
      artwork: "customer-copilot",
      headline: "لغتان.\nفريق دعم واحد.",
      text: "جهّز ردودًا بالعربية والإنجليزية استنادًا إلى سياسات شركتك.",
      action: "استكشف الوكلاء",
    },
    true,
  ),
  general("team", "Team", {
    format: "square",
    artwork: "business-pulse",
    headline: "One workspace.\nYour whole team.",
    text: "Choose the agents you need and connect the tools you already use.",
    action: "Get started",
  }),
  general("source-data", "Source data", {
    format: "portrait",
    artwork: "seo-war-room",
    headline: "See where the\nnumbers came from.",
    text: "Follow the sources behind your agent’s recommendations.",
    action: "Explore Revent AI Lab",
  }),
];

/** One for each agent, from the kit's data, alternating light and dark. */
export const spotlightPresets: Preset[] = agents.map((agent, i) => ({
  id: agent.slug,
  name: agent.name,
  locked: true,
  design: {
    format: "portrait",
    dark: i % 2 === 1,
    artwork: agent.slug,
    headline: agent.name,
    text: agent.summary,
    action: "Explore the agent",
  },
}));

export const presets = [...generalPresets, ...spotlightPresets];
