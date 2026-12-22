import { describe, expect, it } from "vitest";
import { briefSchema, partnerSchema, type Msg } from "./form-schemas.ts";

/** Messages come back as their keys, so a test can tell which rule refused a value. */
const m: Msg = (key) => key;

const brief = {
  name: " Sara ",
  email: " Sara@Example.COM ",
  code: "AE",
  phone: "050 123 4567",
  company: "",
  website: "",
};

const partner = {
  ...brief,
  kind: "company" as const,
  registration: "",
  country: "AE",
  contact: "Sara",
  interest: "ready" as const,
  plan: "Sell agents",
  agree: true,
};

const errorsOf = (result: { error?: { issues: { path: PropertyKey[]; message: string }[] } }) =>
  Object.fromEntries(result.error?.issues.map((i) => [i.path.join("."), i.message]) ?? []);

describe("briefSchema", () => {
  it("trims, lowercases the email and reduces the phone to digits", () => {
    expect(briefSchema(m).parse(brief)).toMatchObject({
      name: "Sara",
      email: "sara@example.com",
      phone: "501234567",
    });
  });

  it("names what is missing", () => {
    const result = briefSchema(m).safeParse({ ...brief, name: "  ", email: "", phone: " " });
    expect(errorsOf(result)).toEqual({ name: "required", email: "required", phone: "required" });
  });

  it.each([
    [{ email: "sara@" }, "email", "email"],
    [{ name: "a".repeat(121) }, "name", "tooLong"],
    [{ website: "example.com" }, "website", "url"],
    [{ website: "ftp://example.com" }, "website", "url"],
    [{ phone: "12" }, "phone", "phoneDigits"],
    [{ phone: "+44 7700 900123" }, "phone", "phoneCountry"],
  ])("refuses %j", (change, field, message) => {
    expect(errorsOf(briefSchema(m).safeParse({ ...brief, ...change }))).toEqual({
      [field]: message,
    });
  });

  it("accepts a web address", () => {
    expect(briefSchema(m).safeParse({ ...brief, website: "https://example.com" }).success).toBe(
      true,
    );
  });
});

describe("partnerSchema", () => {
  it("accepts a complete application", () => {
    expect(partnerSchema(m).parse(partner)).toMatchObject({ phone: "501234567", agree: true });
  });

  it("needs a country and agreement to the terms", () => {
    const result = partnerSchema(m).safeParse({ ...partner, country: "", agree: false });
    expect(errorsOf(result)).toEqual({ country: "country", agree: "terms" });
  });
});
