/**
 * The app's public form endpoints, called from the visitor's browser; see docs/public-forms-api.md
 * in the app.
 */
import { APP_URL } from "../lib/env.ts";
import { track } from "../lib/events.ts";
import type { Locale } from "../lib/site.ts";
import { apiUrl } from "./api-url.ts";

/** The anti-spam fields that go with every form. */
export type SpamFields = { fax?: string; captchaToken?: string };

export type BespokeLeadRequest = SpamFields & {
  source: "qualifier" | "form";
  name: string;
  email: string;
  phoneCountry: string;
  phoneNational: string;
  company?: string;
  website?: string;
  locale: Locale;
  answers?: {
    companySize?: string;
    areas?: string[];
    pain?: string;
    weeklyHours?: string;
    intent?: string;
    notes?: string;
  };
};

export type PartnerApplicationRequest = SpamFields & {
  applicantKind: "individual" | "company";
  legalName: string;
  registrationNumber?: string;
  country: string;
  website?: string;
  contactPerson: string;
  email: string;
  phoneCountry: string;
  phoneNational: string;
  interestedIn: "ready-made" | "bespoke" | "both";
  plan: string;
  termsAccepted: boolean;
  termsVersion: string;
  locale: Locale;
};

export type FormError =
  | "invalid"
  | "captcha"
  | "rate-limited"
  | "terms-stale"
  | "error"
  | "network";
export type FormResponse = { ok: true } | { ok: false; error: FormError };

export type PartnerTermsRequest = { locale: Locale };
export type PartnerTermsResponse = { version: string; heading: string; terms: string[] };

const known = new Set<string>(["invalid", "captcha", "rate-limited", "terms-stale", "error"]);

const publicApi = (endpoint: string) => apiUrl(APP_URL, `api/public/${endpoint}`);

/** Posts a form as JSON to the app. A browser that cannot reach it is `network`. */
async function postForm(endpoint: string, request: object): Promise<FormResponse> {
  try {
    const res = await fetch(publicApi(endpoint), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(request),
    });
    const data: unknown = await res.json().catch(() => null);
    if (res.ok && (data as { ok?: unknown } | null)?.ok === true) {
      track("form_submitted", { form: endpoint });
      return { ok: true };
    }
    const code = (data as { error?: unknown } | null)?.error;
    const error = typeof code === "string" && known.has(code) ? (code as FormError) : "error";
    track("form_failed", { form: endpoint, error, status: res.status });
    return { ok: false, error };
  } catch {
    track("form_failed", { form: endpoint, error: "network" });
    return { ok: false, error: "network" };
  }
}

export const submitBespokeLead = (request: BespokeLeadRequest): Promise<FormResponse> =>
  postForm("bespoke-leads", request);

export const submitPartnerApplication = (
  request: PartnerApplicationRequest,
): Promise<FormResponse> => postForm("partner-applications", request);

/**
 * The partner terms the app records consent to, or `null` when they could not be read. The form
 * shows this wording and sends back its version, so the landing never keeps a copy that could
 * drift from what is stored.
 */
export async function getPartnerTerms({
  locale,
}: PartnerTermsRequest): Promise<PartnerTermsResponse | null> {
  try {
    const res = await fetch(publicApi("partner-terms"));
    if (!res.ok) return null;
    const data = (await res.json()) as {
      version?: unknown;
      heading?: Record<string, unknown>;
      terms?: Record<string, unknown>;
    };
    const terms = data.terms?.[locale];
    const heading = data.heading?.[locale];
    if (
      typeof data.version !== "string" ||
      typeof heading !== "string" ||
      !Array.isArray(terms) ||
      terms.length === 0 ||
      !terms.every((t) => typeof t === "string")
    )
      return null;
    return { version: data.version, heading, terms: terms as string[] };
  } catch {
    return null;
  }
}
