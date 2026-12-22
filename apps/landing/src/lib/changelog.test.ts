import { describe, expect, it } from "vitest";
import { releaseAgents, releaseArt, releasesFor, teaser, weekNumber } from "./changelog.ts";

const entry = (locale: string, week: string, publishedOn: string) => ({
  id: `${locale}/${week}`,
  data: {
    week,
    publishedOn,
    title: week,
    summary: "S",
    agents: [],
    cover: { url: "https://cdn.test/a.webp", alt: "A" },
    items: [{ title: "One", summary: "S" }],
  },
});

const both = (week: string, date: string) => [entry("en", week, date), entry("ar", week, date)];

describe("releasesFor", () => {
  it("returns one language, newest first", () => {
    const entries = [...both("2026-W46", "2026-11-13"), ...both("2026-W47", "2026-11-20")];
    const releases = releasesFor(entries, "ar");
    expect(releases.map((r) => [r.locale, r.week])).toEqual([
      ["ar", "2026-W47"],
      ["ar", "2026-W46"],
    ]);
    expect(releases[0]!.cover).toEqual({ src: "https://cdn.test/a.webp", alt: "A" });
    expect(teaser(releases[0]!)).toEqual({
      week: "2026-W47",
      date: "2026-11-20",
      title: "2026-W47",
      summary: "S",
    });
  });

  it.each([
    ["en", "no Arabic version"],
    ["ar", "no English version"],
  ])("fails when a release is only in %s", (locale, message) => {
    expect(() => releasesFor([entry(locale, "2026-W47", "2026-11-20")], "en")).toThrow(message);
  });
});

describe("release artwork", () => {
  it("skips unknown agents and keeps the order given", () => {
    const agents = releaseAgents(["ceo-brain", "unknown", "growth-officer"]);
    expect(agents.map((a) => a.slug)).toEqual(["ceo-brain", "growth-officer"]);
  });

  it("picks artwork from the week number when no agent is named", () => {
    expect(weekNumber("2026-W47")).toBe(47);
    const art = releaseArt({ week: "2026-W47", agents: [] });
    expect(art.artSrc).toBe(`/media/${art.art}-320.webp`);
    expect(art.tone).toBeDefined();
  });

  it("uses the first agent's artwork", () => {
    expect(releaseArt({ week: "2026-W47", agents: ["ceo-brain"] }).artSrc).toContain("ceo-brain");
  });
});
