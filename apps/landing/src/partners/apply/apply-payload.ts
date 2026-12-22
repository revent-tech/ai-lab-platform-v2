import type { PartnerData } from "@/lib/form-schemas.ts";
import type { Locale } from "@/lib/site.ts";
import type { PartnerApplicationRequest } from "@/services/forms-service.ts";
import { interestValue } from "./apply-data.ts";

/** The app's `partner-applications` body for the checked details and the terms version shown. */
export function applyPayload(
  data: PartnerData,
  locale: Locale,
  termsVersion: string,
): PartnerApplicationRequest {
  return {
    applicantKind: data.kind,
    legalName: data.name,
    registrationNumber: data.kind === "company" ? data.registration || undefined : undefined,
    country: data.country,
    website: data.website || undefined,
    contactPerson: data.contact,
    email: data.email,
    phoneCountry: data.code,
    phoneNational: data.phone,
    interestedIn: interestValue[data.interest],
    plan: data.plan,
    termsAccepted: data.agree,
    termsVersion,
    locale,
  };
}
