import { agents } from "../data.ts";
import type { PricingResponse } from "../services/pricing-service.ts";

/** A well-formed `GET /public/pricing` answer: the first agent is free, the rest are Pro. */
export const pricingFixture = (): PricingResponse => ({
  currency: "USD",
  defaultInterval: "month",
  plans: [
    { tier: "free" },
    { tier: "pro", monthly: 89, yearly: 948, seats: 5, trialDays: 14 },
    { tier: "max", monthly: 239, yearly: 2868, seats: 20, trialDays: 0 },
  ],
  agents: agents.map((a, i) => ({ slug: a.slug, minTier: i === 0 ? "free" : "pro" })),
  features: [
    { key: "encryption", tiers: { free: true, pro: true, max: true } },
    { key: "unlabelled", tiers: { free: false, pro: false, max: true } },
  ],
});
