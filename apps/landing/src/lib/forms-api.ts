import { APP_URL } from "./env.ts";

/** What the app's public form endpoints answer; see docs/public-forms-api.md in the app. */
export type FormError =
  | "invalid"
  | "captcha"
  | "rate-limited"
  | "terms-stale"
  | "error"
  | "network";
export type FormResult = { ok: true } | { ok: false; error: FormError };

const known = new Set<string>(["invalid", "captcha", "rate-limited", "terms-stale", "error"]);

/** Posts a form as JSON to the app. A browser that cannot reach it is `network`. */
export async function postForm(
  endpoint: "bespoke-leads" | "partner-applications",
  body: object,
): Promise<FormResult> {
  try {
    const res = await fetch(`${APP_URL}/api/public/${endpoint}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const data: unknown = await res.json().catch(() => null);
    if (res.ok && (data as { ok?: unknown } | null)?.ok === true) return { ok: true };
    const error = (data as { error?: unknown } | null)?.error;
    return {
      ok: false,
      error: typeof error === "string" && known.has(error) ? (error as FormError) : "error",
    };
  } catch {
    return { ok: false, error: "network" };
  }
}

export type PartnerTerms = { version: string; heading: string; terms: string[] };

/**
 * The partner terms the app records consent to. The form shows this wording and sends back its
 * version, so the landing never keeps a copy that could drift from what is stored.
 */
export async function fetchPartnerTerms(locale: "en" | "ar"): Promise<PartnerTerms | null> {
  try {
    const res = await fetch(`${APP_URL}/api/public/partner-terms`);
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
