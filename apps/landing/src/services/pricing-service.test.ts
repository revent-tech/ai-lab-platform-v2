import { describe, expect, it, vi } from "vitest";
import { pricingFixture } from "../test/pricing-fixture.ts";
import { getPricing } from "./pricing-service.ts";

const answer = (body: unknown, status = 200) =>
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status })));
const request = { baseUrl: "https://app.test/api" };

describe("getPricing", () => {
  it("returns a well-formed answer, ignoring unknown fields", async () => {
    answer({ ...pricingFixture(), extra: true });
    expect(await getPricing(request)).toEqual(pricingFixture());
  });

  it("throws on a failing status", async () => {
    answer({}, 404);
    await expect(getPricing(request)).rejects.toThrow("returned 404");
  });

  it("throws on an unexpected shape", async () => {
    answer({ ...pricingFixture(), currency: "AED" });
    await expect(getPricing(request)).rejects.toThrow("unexpected shape");
  });
});
