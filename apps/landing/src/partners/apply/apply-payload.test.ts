import { describe, expect, it } from "vitest";
import { empty } from "./apply-data.ts";
import { applyPayload } from "./apply-payload.ts";

const data = {
  ...empty,
  name: "Acme",
  registration: "CN-1",
  country: "AE",
  contact: "Sara",
  email: "sara@example.com",
  phone: "501234567",
  plan: "Sell agents",
  agree: true,
};

describe("applyPayload", () => {
  it("sends the app's field names and the terms version shown", () => {
    expect(applyPayload({ ...data, kind: "company", interest: "custom" }, "ar", "v3")).toEqual({
      applicantKind: "company",
      legalName: "Acme",
      registrationNumber: "CN-1",
      country: "AE",
      website: undefined,
      contactPerson: "Sara",
      email: "sara@example.com",
      phoneCountry: "AE",
      phoneNational: "501234567",
      interestedIn: "bespoke",
      plan: "Sell agents",
      termsAccepted: true,
      termsVersion: "v3",
      locale: "ar",
    });
  });

  it("drops a registration number typed before switching to individual", () => {
    expect(applyPayload(data, "en", "v3").registrationNumber).toBeUndefined();
  });
});
