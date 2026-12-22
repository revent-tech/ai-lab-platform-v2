import { describe, expect, it, vi } from "vitest";
import { onTrack } from "../lib/events.ts";
import {
  getPartnerTerms,
  submitBespokeLead,
  submitPartnerApplication,
  type BespokeLeadRequest,
  type PartnerApplicationRequest,
} from "./forms-service.ts";

const answer = (body: unknown, status = 200) => {
  const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));
  vi.stubGlobal("fetch", fetch);
  return fetch;
};
const unreachable = () => vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError()));

const lead = { name: "Sara" } as BespokeLeadRequest;

describe("submitting a form", () => {
  it("posts JSON to the app", async () => {
    const fetch = answer({ ok: true });
    expect(await submitBespokeLead(lead)).toEqual({ ok: true });
    expect(fetch).toHaveBeenCalledWith(
      new URL("https://app.test/api/public/bespoke-leads"),
      expect.objectContaining({ method: "POST", body: JSON.stringify(lead) }),
    );
  });

  it("posts partner applications to their own endpoint", async () => {
    const fetch = answer({ ok: true });
    await submitPartnerApplication({} as PartnerApplicationRequest);
    expect(String(fetch.mock.calls[0]![0])).toContain("public/partner-applications");
  });

  it("passes on an error the app names", async () => {
    answer({ ok: false, error: "rate-limited" }, 429);
    expect(await submitBespokeLead(lead)).toEqual({ ok: false, error: "rate-limited" });
  });

  it.each([
    [{ error: "teapot" }, 418],
    [{ ok: false }, 200],
    [{ ok: true }, 500],
    [null, 200],
  ])("treats %j with status %i as a general error", async (body, status) => {
    answer(body, status);
    expect(await submitBespokeLead(lead)).toEqual({ ok: false, error: "error" });
  });

  it("reports an unreachable app as a network error", async () => {
    unreachable();
    expect(await submitBespokeLead(lead)).toEqual({ ok: false, error: "network" });
  });

  it("reports the outcome without anything the visitor typed", async () => {
    const listen = vi.fn();
    onTrack(listen);
    answer({ ok: true });
    await submitBespokeLead(lead);
    answer({ error: "captcha" }, 400);
    await submitBespokeLead(lead);
    unreachable();
    await submitBespokeLead(lead);
    expect(listen.mock.calls).toEqual([
      ["form_submitted", { form: "bespoke-leads" }],
      ["form_failed", { form: "bespoke-leads", error: "captcha", status: 400 }],
      ["form_failed", { form: "bespoke-leads", error: "network" }],
    ]);
  });
});

describe("getPartnerTerms", () => {
  const body = { version: "v3", heading: { en: "Terms" }, terms: { en: ["One"] } };

  it("returns the terms in the page's language", async () => {
    answer(body);
    expect(await getPartnerTerms({ locale: "en" })).toEqual({
      version: "v3",
      heading: "Terms",
      terms: ["One"],
    });
  });

  it.each([
    ["no version", { ...body, version: undefined }],
    ["no heading", { ...body, heading: {} }],
    ["an empty list", { ...body, terms: { en: [] } }],
    ["a term that is not text", { ...body, terms: { en: [1] } }],
  ])("is null with %s", async (_, broken) => {
    answer(broken);
    expect(await getPartnerTerms({ locale: "en" })).toBeNull();
  });

  it("is null when the app refuses or cannot be reached", async () => {
    answer(body, 503);
    expect(await getPartnerTerms({ locale: "en" })).toBeNull();
    unreachable();
    expect(await getPartnerTerms({ locale: "en" })).toBeNull();
  });
});
