import { describe, expect, it, vi } from "vitest";
import { getChangelog } from "./changelog-service.ts";

const request = { baseUrl: "https://app.test/api", locale: "ar" as const };

describe("getChangelog", () => {
  it("asks for one language", async () => {
    const fetch = vi.fn().mockResolvedValue(new Response('{"releases":[]}'));
    vi.stubGlobal("fetch", fetch);
    expect(await getChangelog(request)).toEqual({ releases: [] });
    expect(String(fetch.mock.calls[0]![0])).toBe("https://app.test/api/public/changelog?locale=ar");
  });

  it("throws on a failing status", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));
    await expect(getChangelog(request)).rejects.toThrow("returned 500");
  });
});
