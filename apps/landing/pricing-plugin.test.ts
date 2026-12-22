import { describe, expect, it, vi } from "vitest";
import { pricingData } from "./pricing-plugin.mjs";
import { pricingFixture } from "./src/test/pricing-fixture.ts";

const plugin = () => pricingData("https://app.test/api");

describe("pricingData", () => {
  it("serves only virtual:pricing", async () => {
    const { resolveId, load } = plugin();
    expect(resolveId("virtual:pricing")).toBe("\0virtual:pricing");
    expect(resolveId("other")).toBeUndefined();
    expect(await load("other")).toBeUndefined();
  });

  it("fetches once and serves the data as a module", async () => {
    const fetch = vi.fn().mockResolvedValue(Response.json(pricingFixture()));
    vi.stubGlobal("fetch", fetch);
    const { load } = plugin();
    const code = await load("\0virtual:pricing");
    expect(await load("\0virtual:pricing")).toBe(code);
    expect(code).toBe(`export default ${JSON.stringify(pricingFixture())};`);
    expect(fetch).toHaveBeenCalledOnce();
  });

  it("warns and serves null when the app is down", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("refused")));
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(await plugin().load("\0virtual:pricing")).toBe("export default null;");
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("refused"));
  });
});
