/** The app's pricing endpoint, read at build time by pricing-plugin.mjs. */
import { z } from "astro/zod";
import { apiUrl } from "./api-url.ts";

const dollars = z.number().int().positive();

const paid = {
  monthly: dollars,
  yearly: dollars,
  seats: z.number().int().positive(),
  trialDays: z.number().int().nonnegative(),
};

/** The shape of the app's `GET /public/pricing`; unknown fields are ignored. */
const schema = z.object({
  currency: z.literal("USD"),
  defaultInterval: z.enum(["month", "year"]),
  plans: z.tuple([
    z.object({ tier: z.literal("free") }),
    z.object({ tier: z.literal("pro"), ...paid }),
    z.object({ tier: z.literal("max"), ...paid }),
  ]),
  agents: z.array(z.object({ slug: z.string(), minTier: z.enum(["free", "pro", "max"]) })),
  features: z.array(
    z.object({
      key: z.string(),
      tiers: z.object({ free: z.boolean(), pro: z.boolean(), max: z.boolean() }),
    }),
  ),
});

export type PricingRequest = { baseUrl: string };
export type PricingResponse = z.infer<typeof schema>;

/** Throws on a failing or malformed answer. */
export async function getPricing({ baseUrl }: PricingRequest): Promise<PricingResponse> {
  const url = apiUrl(baseUrl, "public/pricing");
  const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`Pricing API: ${url} returned ${res.status}`);
  const parsed = schema.safeParse(await res.json());
  if (!parsed.success) {
    throw new Error(`Pricing API: ${url} sent an unexpected shape.\n${parsed.error.message}`);
  }
  return parsed.data;
}
