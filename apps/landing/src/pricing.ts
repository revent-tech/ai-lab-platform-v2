import pricing from "virtual:pricing";
import { agents, type AgentSlug } from "./data";

/**
 * Plans, agent tiers and plan features come from the app's `GET /public/pricing`, fetched when the
 * site is built or started (see pricing-plugin.mjs), so a price change needs a rebuild but no edit
 * here. If that read fails, `pricingAvailable` is false, the lists here are empty and no prices are shown. Prices are whole US dollars; `yearly` is the total for the year.
 */
export const pricingAvailable = pricing !== null;
const [, pro, max] = pricing?.plans ?? [];

/** The artwork on each paid card is the landing's choice, not the app's. */
export const paidPlans =
  pro && max
    ? [
        { ...pro, art: 0 },
        { ...max, art: 2 },
      ]
    : [];

export type PaidPlan = (typeof paidPlans)[number];

const tierOf = (slug: AgentSlug) => {
  if (!pricing) return undefined;
  const tier = pricing.agents.find((a) => a.slug === slug)?.minTier;
  if (!tier) throw new Error(`Pricing API: no tier for the agent "${slug}".`);
  if (tier === "max") throw new Error(`Pricing API: "${slug}" needs Max; the pages only show Pro.`);
  return tier;
};

/** Agents only Pro and above unlock. */
export const proAgents: AgentSlug[] = agents
  .filter((a) => tierOf(a.slug) === "pro")
  .map((a) => a.slug);

/** Agents a Free workspace can use, with their free features only. */
export const freeAgents = agents.filter((a) => tierOf(a.slug) === "free").map((a) => a.slug);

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

/** Features the page has a label for; the app may list others, which are left out. */
const known = new Set<string>(["encryption", "full", "learning", "scheduled", "experts"]);

/** The plan comparison table, one row per feature, with Free, Pro and Max cells. */
export const compareRows: { key: Feature; cells: readonly [Cell, Cell, Cell] }[] =
  pricing && pro && max
    ? [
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
        ...pricing.features
          .filter((f) => known.has(f.key))
          .map((f) => ({
            key: f.key as Feature,
            cells: [f.tiers.free, f.tiers.pro, f.tiers.max] as const,
          })),
      ]
    : [];

export type Interval = "month" | "year";

/** The view the page opens with, as on the app's page; `?billing=monthly` overrides it. */
export const defaultInterval: Interval = pricing?.defaultInterval ?? "year";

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
