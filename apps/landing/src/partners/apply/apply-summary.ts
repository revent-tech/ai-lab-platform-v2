import type { PartnerData } from "@/lib/form-schemas.ts";
import { dialCode } from "@/lib/phone.ts";
import { interestKey } from "./apply-data.ts";

/** The application as label and value pairs, for the mail fallback. */
export function applyRows({
  data,
  f,
  lists,
}: {
  data: PartnerData;
  f: (key: string) => string;
  lists: {
    countries: readonly (readonly [string, string])[];
    codes: readonly (readonly [string, string])[];
  };
}): [string, string][] {
  const company = data.kind === "company";
  const rows: [string, string][] = [
    [f("applyingAs"), company ? f("kindCompany") : f("kindIndividual")],
    [company ? f("companyName") : f("fullName"), data.name],
    [f("registrationNumber"), company ? data.registration : ""],
    [f("contactPerson"), data.contact],
    [f("country"), lists.countries.find(([id]) => id === data.country)?.[1] ?? ""],
    [f("website"), data.website],
    [f("email"), data.email],
    [f("phone"), `${dialCode(lists.codes, data.code)} ${data.phone}`],
    [f("interestedIn"), f(interestKey[data.interest])],
    [f("plan"), data.plan],
  ];
  return rows.filter(([, value]) => value.trim());
}
