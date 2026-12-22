import { describe, expect, it } from "vitest";
import { guides } from "../data.ts";
import { localePath, LOCALES, messagesFor, PAGES, pageMeta, pick, structuredData } from "./site.ts";

describe("localePath", () => {
  it.each([
    ["en", "/", "/"],
    ["en", "/pricing", "/pricing"],
    ["ar", "/", "/ar/"],
    ["ar", "/pricing", "/ar/pricing"],
  ] as const)("%s %s", (locale, path, expected) => {
    expect(localePath(locale, path)).toBe(expected);
  });
});

describe.each(LOCALES)("page metadata in %s", (locale) => {
  it("has a title for every page", () => {
    for (const page of Object.keys(PAGES)) {
      expect(pageMeta(page, locale).title, page).toBeTruthy();
    }
  });

  it("picks only the namespaces asked for", () => {
    expect(pick(locale, "faq")).toEqual({ faq: messagesFor(locale).faq });
  });

  it("describes the home page and the guides to search engines", () => {
    expect(structuredData("home", locale, "/", "D")).toHaveLength(3);
    const slug = guides[0]!;
    expect(structuredData(`guide:${slug}`, locale, `/agents/${slug}`, "D")).toHaveLength(2);
    expect(structuredData("pricing", locale, "/pricing", "D")).toEqual([]);
  });
});
