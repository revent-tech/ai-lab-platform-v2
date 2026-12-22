import { beforeEach, describe, expect, it, vi } from "vitest";

type Loaded = { id: string; cover?: unknown; items: { image?: unknown }[] };

/** The changelog collection, with Astro's `defineCollection` passing its definition through. */
const collection = async () => {
  vi.doMock("astro:content", () => ({ defineCollection: (definition: unknown) => definition }));
  vi.stubEnv("APP_API_URL", "https://app.test/api");
  const { collections } = await import("./content.config.ts");
  return collections.changelog as unknown as {
    loader: () => Promise<Loaded[]>;
    schema: { parse: (value: unknown) => { agents: string[]; items: unknown[] } };
  };
};

const good = { url: "https://cdn.test/a.webp", alt: "A" };
const broken = { url: "https://cdn.test/missing.webp", alt: "B" };
const release = {
  week: "2026-W47",
  cover: good,
  items: [{ title: "One", image: broken }, { title: "Two" }],
};

const app = (changelog: (url: URL) => Response) =>
  vi.stubGlobal("fetch", async (url: URL | string, init?: RequestInit) => {
    if (init?.method !== "HEAD") return changelog(new URL(url));
    if (String(url) === broken.url) return new Response(null, { status: 404 });
    return new Response(null, { headers: { "content-type": "image/webp" } });
  });

beforeEach(() => {
  vi.resetModules();
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

describe("changelog collection", () => {
  it("loads both languages and drops images that do not load", async () => {
    app(() => Response.json({ releases: [release] }));
    const entries = await (await collection()).loader();
    expect(entries.map((e) => e.id)).toEqual(["en/2026-W47", "ar/2026-W47"]);
    expect(entries[0]!.cover).toEqual(good);
    expect(entries[0]!.items.map((i) => i.image)).toEqual([undefined, undefined]);
  });

  it("is empty when either language fails", async () => {
    app((url) =>
      url.searchParams.get("locale") === "ar"
        ? new Response("", { status: 500 })
        : Response.json({ releases: [release] }),
    );
    expect(await (await collection()).loader()).toEqual([]);
  });

  it("drops agents the landing does not know", async () => {
    const { schema } = await collection();
    const parsed = schema.parse({
      week: "2026-W47",
      publishedOn: "2026-11-20",
      title: "T",
      summary: "S",
      agents: ["ceo-brain", "unknown"],
    });
    expect(parsed.agents).toEqual(["ceo-brain"]);
    expect(parsed.items).toEqual([]);
  });
});
