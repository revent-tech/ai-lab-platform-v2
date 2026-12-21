import type { Control } from "react-hook-form";
import type { PartnerData, PartnerValues } from "@/lib/form-schemas.ts";

export type Kind = "individual" | "company";
export type Interest = "ready" | "custom" | "both";
export type PartnerControl = Control<PartnerValues, unknown, PartnerData>;

export const empty: PartnerValues = {
  kind: "individual",
  name: "",
  registration: "",
  country: "",
  website: "",
  contact: "",
  email: "",
  code: "AE",
  phone: "",
  interest: "ready",
  plan: "",
  agree: false,
};

/** The fields each step asks for, so a step is checked before the next one opens. */
export const stepFields = [
  ["kind", "name", "registration", "country", "website"],
  ["contact", "email", "code", "phone", "interest", "plan"],
  ["agree"],
] as const;

export const LAST_STEP = stepFields.length - 1;

/** The app's value for each interest the form offers. */
export const interestValue = { ready: "ready-made", custom: "bespoke", both: "both" } as const;

/** The label key for each interest. */
export const interestKey = {
  ready: "interestReadyMade",
  custom: "interestBespoke",
  both: "interestBoth",
} as const;
