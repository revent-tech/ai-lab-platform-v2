import { FOUNDER_CALL_URL, type IconName } from "@/data.ts";

export const SECTION_IDS = [
  "overview",
  "agents",
  "tour",
  "how",
  "integrations",
  "brief",
  "updates",
  "faq",
];
export const NAV_IDS = ["overview", "agents", "how"];

export const themeIcons = { system: "monitor", light: "sun", dark: "moon" } as const;

export const resources = [
  { href: "#tour", icon: "play", key: "tour" },
  { href: "#integrations", icon: "pulse", key: "integrations" },
  { href: "#brief", icon: "pages", key: "briefs" },
  { href: "#updates", icon: "growth", key: "updates" },
  { href: "#faq", icon: "support", key: "faqs" },
  { href: "/security", icon: "shield", key: "security" },
  { href: "/changelog", icon: "history", key: "changelog" },
  { href: FOUNDER_CALL_URL, icon: "hr", key: "founder" },
] as const satisfies readonly { href: string; icon: IconName; key: string }[];
