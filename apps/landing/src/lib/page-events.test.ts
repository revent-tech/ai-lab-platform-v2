import { describe, expect, it } from "vitest";
import { ctaName, pageEvent } from "./page-events.ts";

describe("pageEvent", () => {
  it.each([
    ["/agents/growth-officer", ["agent_viewed", { agent: "growth-officer" }]],
    ["/ar/agents/growth-officer/", ["agent_viewed", { agent: "growth-officer" }]],
    ["/pricing", ["pricing_viewed", {}]],
    ["/ar/pricing/", ["pricing_viewed", {}]],
    ["/", null],
    ["/ar/", null],
    ["/architecture", null],
  ])("reads %s", (path, event) => expect(pageEvent(path)).toEqual(event));
});

describe("ctaName", () => {
  it.each([
    ["https://app.test/signup?next=/billing", "signup"],
    ["https://app.test/login", "login"],
    ["https://calendly.com/someone/30-min", "book_call"],
    ["https://wa.me/971500000000", "whatsapp"],
    ["https://app.test/api", null],
    ["https://other.test/signup", null],
    ["not a url", null],
  ])("names %s", (href, cta) => expect(ctaName(href, "https://app.test")).toBe(cta));
});
