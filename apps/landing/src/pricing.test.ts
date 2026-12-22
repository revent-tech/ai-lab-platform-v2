import { beforeEach, describe, expect, it, vi } from "vitest";
import { agents } from "./data.ts";
import type { PricingResponse } from "./services/pricing-service.ts";
import { pricingFixture } from "./test/pricing-fixture.ts";

/** pricing.ts reads its data when imported, so each case imports it afresh. */
const load = (data: PricingResponse | null) => {
  vi.doMock("virtual:pricing", () => ({ default: data }));
  return import("./pricing.ts");
};

beforeEach(() => vi.resetModules());

describe("pricing with the app's data", () => {
  it("splits the agents by tier", async () => {
    const { freeAgents, proAgents } = await load(pricingFixture());
    expect(freeAgents).toEqual([agents[0]!.slug]);
    expect(proAgents).toHaveLength(agents.length - 1);
  });

  it("builds the paid cards and the comparison, leaving out unlabelled features", async () => {
    const { paidPlans, compareRows, defaultInterval } = await load(pricingFixture());
    expect(paidPlans.map((p) => [p.tier, p.art])).toEqual([
      ["pro", 0],
      ["max", 2],
    ]);
    expect(compareRows.map((r) => r.key)).toEqual(["agents", "seats", "trial", "encryption"]);
    expect(defaultInterval).toBe("month");
  });

  it("works out what a yearly plan saves", async () => {
    const { paidPlans, yearlyDeal, usd } = await load(pricingFixture());
    expect(yearlyDeal(paidPlans[0]!)).toEqual({ perMonth: 79, saving: 120, percent: 11 });
    expect(usd(1068)).toBe("$1,068");
  });

  it("fails on an agent without a tier", async () => {
    await expect(load({ ...pricingFixture(), agents: [] })).rejects.toThrow("no tier");
  });

  it("fails on an agent that needs Max", async () => {
    const data = pricingFixture();
    data.agents[1]!.minTier = "max";
    await expect(load(data)).rejects.toThrow("needs Max");
  });
});

describe("pricing without the app", () => {
  it("shows no prices", async () => {
    const { pricingAvailable, paidPlans, compareRows, freeAgents, defaultInterval } =
      await load(null);
    expect(pricingAvailable).toBe(false);
    expect([paidPlans, compareRows, freeAgents]).toEqual([[], [], []]);
    expect(defaultInterval).toBe("year");
  });
});
