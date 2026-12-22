import { describe, expect, it } from "vitest";
import type { Quiz } from "../store.ts";
import { briefPayload } from "./brief-payload.ts";

const data = {
  name: "Sara",
  email: "sara@example.com",
  code: "AE",
  phone: "501234567",
  company: "",
  website: "",
};

const quiz: Quiz = {
  step: 6,
  size: "midMarket",
  areas: ["sales"],
  pain: "  Follow-ups  ",
  hours: "h5to20",
  intent: "buildCustom",
  notes: " ",
};

describe("briefPayload", () => {
  it("sends a plain form without empty fields or answers", () => {
    expect(briefPayload(data, "en", null)).toEqual({
      source: "form",
      name: "Sara",
      email: "sara@example.com",
      phoneCountry: "AE",
      phoneNational: "501234567",
      locale: "en",
    });
  });

  it("maps the quick check's answers to the app's values", () => {
    const payload = briefPayload({ ...data, company: "Acme" }, "ar", quiz);
    expect(payload).toMatchObject({ source: "qualifier", company: "Acme", locale: "ar" });
    expect(payload.answers).toEqual({
      companySize: "mid-market",
      areas: ["sales"],
      pain: "Follow-ups",
      weeklyHours: "5-20",
      intent: "build-custom",
    });
  });

  it("passes unmapped keys through and leaves out skipped answers", () => {
    const skipped = { ...quiz, size: "smb", areas: [], pain: "", hours: "", intent: "" };
    expect(briefPayload(data, "en", skipped).answers).toEqual({ companySize: "smb" });
  });
});
