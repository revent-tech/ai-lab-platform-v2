import type { BriefData } from "@/lib/form-schemas.ts";
import type { Locale } from "@/lib/site.ts";
import type { BespokeLeadRequest } from "@/services/forms-service.ts";
import type { Quiz } from "../store.ts";

/** The quick check stores its option keys; the app's lead form wants these values. */
const sizeValue: Record<string, string> = { midMarket: "mid-market" };
const hoursValue: Record<string, string> = {
  under5: "under-5",
  h5to20: "5-20",
  h20to50: "20-50",
  h50plus: "50-plus",
};
const intentValue: Record<string, string> = {
  seePossible: "see-possible",
  tryAgent: "try-agent",
  buildCustom: "build-custom",
  asap: "asap",
};

/** The app's `bespoke-leads` body for the checked details, with the quick check's answers if done. */
export function briefPayload(
  data: BriefData,
  locale: Locale,
  quiz: Quiz | null,
): BespokeLeadRequest {
  return {
    source: quiz ? "qualifier" : "form",
    name: data.name,
    email: data.email,
    phoneCountry: data.code,
    phoneNational: data.phone,
    company: data.company || undefined,
    website: data.website || undefined,
    locale,
    answers: quiz
      ? {
          companySize: quiz.size ? (sizeValue[quiz.size] ?? quiz.size) : undefined,
          areas: quiz.areas.length > 0 ? quiz.areas : undefined,
          pain: quiz.pain.trim() || undefined,
          weeklyHours: quiz.hours ? (hoursValue[quiz.hours] ?? quiz.hours) : undefined,
          intent: quiz.intent ? (intentValue[quiz.intent] ?? quiz.intent) : undefined,
          notes: quiz.notes.trim() || undefined,
        }
      : undefined,
  };
}
