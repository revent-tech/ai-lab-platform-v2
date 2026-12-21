import { z } from "zod";
import { nationalNumberFor } from "./phone.ts";

/**
 * Validation for the two public forms, mirroring what the app's /api/public endpoints accept
 * (src/platform/bespoke-agents/validation.ts and src/platform/partners/validation.ts in
 * ai-lab-platform), so a form refuses a value before posting for the reason the app would. The
 * app stays the authority: these rules only save a round trip and say what is wrong in the
 * visitor's language.
 *
 * Each schema takes a translator so messages follow the page's locale. The form's values are the
 * schema's input; what it posts is the output (trimmed, the email lowercased, the phone as digits).
 */
export type Msg = (key: MessageKey, values?: { max: number }) => string;
export type MessageKey =
  | "required"
  | "email"
  | "phoneDigits"
  | "phoneCountry"
  | "url"
  | "tooLong"
  | "country"
  | "terms";

const isHttpUrl = (value: string) => {
  try {
    const { protocol } = new URL(value);
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
};

const required = (m: Msg, max: number) =>
  z.string().trim().min(1, m("required")).max(max, m("tooLong", { max }));
const optional = (m: Msg, max: number) => z.string().trim().max(max, m("tooLong", { max }));
const email = (m: Msg) =>
  z
    .string()
    .trim()
    .min(1, m("required"))
    .max(320, m("tooLong", { max: 320 }))
    .pipe(z.email(m("email")))
    .transform((value) => value.toLowerCase());
const website = (m: Msg) =>
  optional(m, 500).refine((value) => value === "" || isHttpUrl(value), m("url"));

/** Checks the phone against the chosen country and returns its digits. */
function withPhone<T extends z.ZodObject>(schema: T, m: Msg) {
  return schema
    .superRefine((data, ctx) => {
      const { code, phone } = data as { code: string; phone: string };
      if (!phone.trim()) {
        ctx.addIssue({ code: "custom", path: ["phone"], message: m("required") });
        return;
      }
      const result = nationalNumberFor(code, phone);
      if (!result.ok)
        ctx.addIssue({
          code: "custom",
          path: ["phone"],
          message: m(result.reason === "country" ? "phoneCountry" : "phoneDigits"),
        });
    })
    .transform((data) => {
      const { code, phone } = data as { code: string; phone: string };
      const result = nationalNumberFor(code, phone);
      return { ...data, phone: result.ok ? result.digits : phone };
    });
}

export const briefSchema = (m: Msg) =>
  withPhone(
    z.object({
      name: required(m, 120),
      email: email(m),
      code: z.string().min(1),
      phone: z.string(),
      company: optional(m, 200),
      website: website(m),
    }),
    m,
  );
export type BriefValues = z.input<ReturnType<typeof briefSchema>>;
export type BriefData = z.output<ReturnType<typeof briefSchema>>;

export const partnerSchema = (m: Msg) =>
  withPhone(
    z.object({
      kind: z.enum(["individual", "company"]),
      name: required(m, 200),
      registration: optional(m, 100),
      country: z.string().min(1, m("country")),
      website: website(m),
      contact: required(m, 120),
      email: email(m),
      code: z.string().min(1),
      phone: z.string(),
      interest: z.enum(["ready", "custom", "both"]),
      plan: required(m, 2000),
      agree: z.boolean().refine((value) => value, m("terms")),
    }),
    m,
  );
export type PartnerValues = z.input<ReturnType<typeof partnerSchema>>;
export type PartnerData = z.output<ReturnType<typeof partnerSchema>>;
