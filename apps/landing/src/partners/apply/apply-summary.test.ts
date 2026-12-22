import { describe, expect, it } from "vitest";
import { empty } from "./apply-data.ts";
import { applyRows } from "./apply-summary.ts";

const data = {
  ...empty,
  name: "Acme",
  registration: "CN-1",
  country: "AE",
  contact: "Sara",
  email: "sara@example.com",
  phone: "501234567",
  plan: "Sell agents",
};
const lists = {
  countries: [["AE", "United Arab Emirates"]],
  codes: [["AE", "UAE (+971)"]],
} as const;
const f = (key: string) => key;

describe("applyRows", () => {
  it("labels a company's details with the country's name and dial code", () => {
    const rows = Object.fromEntries(applyRows({ data: { ...data, kind: "company" }, f, lists }));
    expect(rows).toMatchObject({
      applyingAs: "kindCompany",
      companyName: "Acme",
      registrationNumber: "CN-1",
      country: "United Arab Emirates",
      phone: "+971 501234567",
      interestedIn: "interestReadyMade",
    });
  });

  it("leaves out what an individual does not have", () => {
    const rows = Object.fromEntries(applyRows({ data: { ...data, country: "??" }, f, lists }));
    expect(rows).toMatchObject({ applyingAs: "kindIndividual", fullName: "Acme" });
    expect(Object.keys(rows)).not.toContain("registrationNumber");
    expect(Object.keys(rows)).not.toContain("country");
    expect(Object.keys(rows)).not.toContain("website");
  });
});
