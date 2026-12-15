import { agents, type AgentSlug } from "./data";

/**
 * TODO(pricing): Replace these hardcoded plans with the app's live ones. The app reads them
 * from its database (`planConfigs`, the yearly-billing flag and the tier catalog; see
 * src/app/pricing/page.tsx in ai-lab-platform). Expose them from the app, for example as
 * GET /api/public/pricing, and fetch them at build time, so a price change needs no edit here.
 *
 * Copied from https://ailab.revent.store/pricing on 2026-12-15. Prices are whole US dollars.
 */
export const paidPlans = [
  { tier: "pro", monthly: 99, yearly: 1068, seats: 3, trialDays: 7, art: 0 },
  { tier: "max", monthly: 299, yearly: 2868, seats: 10, trialDays: 7, art: 2 },
] as const;

export type PaidPlan = (typeof paidPlans)[number];
const [pro, max] = paidPlans;

/** TODO(pricing): from the app's tier catalog. Agents only Pro and above unlock. */
export const proAgents: AgentSlug[] = ["business-dashboard", "business-pulse"];

/** Agents a Free workspace can use, with their free features only. */
export const freeAgents = agents.filter((a) => !proAgents.includes(a.slug)).map((a) => a.slug);

/**
 * A cell of the plan comparison: included, unavailable, or a number shown through the
 * `pricing.compare.values` message its first item names.
 */
export type Cell = boolean | readonly ["count" | "seats" | "days", number];

type Feature =
  | "agents"
  | "seats"
  | "trial"
  | "encryption"
  | "full"
  | "learning"
  | "scheduled"
  | "experts";

/**
 * The plan comparison table, one row per feature, with Free, Pro and Max cells.
 * TODO(pricing): from the app's tier catalog, with the plans above.
 */
export const compareRows: { key: Feature; cells: readonly [Cell, Cell, Cell] }[] = [
  {
    key: "agents",
    cells: [
      ["count", freeAgents.length],
      ["count", agents.length],
      ["count", agents.length],
    ],
  },
  { key: "seats", cells: [false, ["seats", pro.seats], ["seats", max.seats]] },
  { key: "trial", cells: [false, ["days", pro.trialDays], ["days", max.trialDays]] },
  { key: "encryption", cells: [true, true, true] },
  { key: "full", cells: [false, true, true] },
  { key: "learning", cells: [false, false, true] },
  { key: "scheduled", cells: [false, false, true] },
  { key: "experts", cells: [false, false, true] },
];

export type Interval = "month" | "year";

/** The view the page opens with, as on the app's page; `?billing=monthly` overrides it. */
export const defaultInterval: Interval = "year";

/** What a yearly plan costs per month, and what it saves against twelve monthly payments. */
export function yearlyDeal(plan: PaidPlan) {
  const full = plan.monthly * 12;
  return {
    perMonth: Math.round(plan.yearly / 12),
    saving: full - plan.yearly,
    percent: Math.round(((full - plan.yearly) / full) * 100),
  };
}

/** US dollars with Western digits in both languages, as the app shows them: $1,068. */
export const usd = (amount: number) => `$${amount.toLocaleString("en-US")}`;
