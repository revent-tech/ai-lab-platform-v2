export { APP_URL } from "./lib/env.ts";
export const FOUNDER_CALL_URL = "https://calendly.com/dhananjay_revent/30-min-with-dhananjay";

/** Brand colours behind each artwork; cards tint them per theme. */
export const tones = [
  "var(--color-brand-purple)",
  "var(--color-brand-teal)",
  "var(--color-accent-amber)",
  "var(--color-brand-blue)",
  "var(--color-accent-magenta)",
  "var(--color-accent-green)",
  "var(--color-accent-sky)",
];

export type IconName =
  | "grid"
  | "pages"
  | "shield"
  | "history"
  | "right"
  | "left"
  | "up"
  | "next"
  | "down"
  | "close"
  | "play"
  | "pause"
  | "check"
  | "growth"
  | "sales"
  | "hr"
  | "exec"
  | "support"
  | "search"
  | "pulse"
  | "sun"
  | "moon"
  | "monitor"
  | "clock"
  | "calendar"
  | "printer";

/** Department filters, in order; labels are under `departments` in the locale files. */
export const departments = [
  "all",
  "leadership",
  "analytics",
  "marketing",
  "sales",
  "hr",
  "operations",
  "finance",
  "brand",
  "design",
] as const;

export type Department = Exclude<(typeof departments)[number], "all">;

/** Each agent's fixed data. Its name and copy are under `agents.<slug>` in the locale files. */
export const agents = [
  { slug: "growth-officer", department: "marketing", art: 0, icon: "growth" },
  { slug: "sales-officer", department: "sales", art: 2, icon: "sales" },
  { slug: "candidate-screen", department: "hr", art: 4, icon: "hr" },
  { slug: "business-pulse", department: "analytics", art: 5, icon: "pulse" },
  { slug: "seo-war-room", department: "analytics", art: 6, icon: "search" },
  { slug: "customer-copilot", department: "operations", art: 3, icon: "support" },
  { slug: "ceo-brain", department: "leadership", art: 1, icon: "exec" },
  { slug: "business-dashboard", department: "analytics", art: 3, icon: "sales" },
  { slug: "offer-letter", department: "hr", art: 1, icon: "hr" },
  { slug: "contract-sentinel", department: "operations", art: 2, icon: "search" },
  { slug: "procurement-officer", department: "operations", art: 6, icon: "pulse" },
  { slug: "cap-table-officer", department: "finance", art: 5, icon: "sales" },
  { slug: "brand-radar", department: "brand", art: 4, icon: "growth" },
  { slug: "signature-generator", department: "design", art: 0, icon: "exec" },
] as const satisfies readonly {
  slug: string;
  department: Department;
  art: number;
  icon: IconName;
}[];

export type AgentSlug = (typeof agents)[number]["slug"];

/**
 * An agent's own illustration. `art` only picks the brand tone (see `tones`); the picture is the
 * agent's dedicated form from the brand kit, in 640, 320 and 160 px.
 */
export const agentArt = (slug: AgentSlug, size?: 160 | 320) =>
  `/media/agents/${slug}${size ? `-${size}` : ""}.webp`;

export const featuredAgents = agents.slice(0, 7);

/** The four "how it works" steps; copy is under `how.steps.<key>`. */
export const steps = ["workspace", "connect", "install", "review"] as const;

/** Every listed agent has an English and Arabic guide. */
export const guides = agents.map(({ slug }) => slug);
export type GuideSlug = AgentSlug;
