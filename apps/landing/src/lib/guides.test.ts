import { describe, expect, it } from "vitest";
import { guides } from "../data.ts";
import { guideHref, isGuide } from "./guides.ts";

describe("guides", () => {
  it("knows which agents have a guide", () => {
    expect(isGuide(guides[0]!)).toBe(true);
    expect(isGuide("unknown")).toBe(false);
  });

  it("links to the guide in the page's language", () => {
    expect(guideHref("en", "ceo-brain")).toBe("/agents/ceo-brain");
    expect(guideHref("ar", "ceo-brain")).toBe("/ar/agents/ceo-brain");
  });
});
