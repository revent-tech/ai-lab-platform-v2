import { partnerLists } from "@/partners-data.ts";

/**
 * The app's phone rules (src/platform/waitlist/phone.ts in ai-lab-platform), so the forms refuse
 * a number for the same reason the app would: a national number of 4 to 14 digits once
 * separators and the leading trunk zero are gone, with a pasted "+971…" or "00971…" accepted
 * only for the country that is selected.
 */

/** ISO code to dial code, read from the dial-code list the forms already show. */
const dialByCountry: Record<string, string> = Object.fromEntries(
  partnerLists.en.codes.flatMap(([id, label]) => {
    const dial = /\(\+(\d+)\)/.exec(label)?.[1];
    return dial ? [[id, dial]] : [];
  }),
);

const strip = (raw: string) => raw.replace(/[\s\-.()]/g, "");

/** The national number typed, resolved against the country chosen: its digits, or why not. */
export function nationalNumberFor(
  country: string,
  raw: string,
): { ok: true; digits: string } | { ok: false; reason: "country" | "digits" } {
  let value = raw;
  const prefixed = /^\s*(?:\+|00)\s*(\d[\d\s\-.()]*)$/.exec(raw);
  if (prefixed) {
    const dial = dialByCountry[country];
    const digits = strip(prefixed[1] ?? "");
    if (!dial || !digits.startsWith(dial)) return { ok: false, reason: "country" };
    value = digits.slice(dial.length);
  }
  const digits = strip(value).replace(/^0+/, "");
  return /^\d{4,14}$/.test(digits) ? { ok: true, digits } : { ok: false, reason: "digits" };
}

/** The dial code shown for a country in the code list, like "+971", or "" when it is unknown. */
export function dialCode(codes: readonly (readonly [string, string])[], country?: string) {
  return (
    codes
      .find(([id]) => id === country)?.[1]
      .match(/\(\+\d+\)/)?.[0]
      .slice(1, -1) ?? ""
  );
}
