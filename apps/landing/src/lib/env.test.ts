import { beforeEach, describe, expect, it, vi } from "vitest";

beforeEach(() => vi.resetModules());

describe("env", () => {
  it("trims trailing slashes and reads the noindex switch", async () => {
    vi.stubEnv("PUBLIC_APP_URL", "https://app.test//");
    vi.stubEnv("PUBLIC_NOINDEX", "true");
    const env = await import("./env.ts");
    expect(env.APP_URL).toBe("https://app.test");
    expect(env.NOINDEX).toBe(true);
  });

  it("names a missing variable", async () => {
    vi.stubEnv("PUBLIC_SITE_URL", "");
    await expect(import("./env.ts")).rejects.toThrow("Set PUBLIC_SITE_URL");
  });
});
