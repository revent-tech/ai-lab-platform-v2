import type { BriefData } from "@/lib/form-schemas.ts";
import { dialCode } from "@/lib/phone.ts";
import { STEPS, type Quiz } from "../store.ts";

type Translate = (key: string) => string;

/** The brief as label and value pairs, for the mail fallback: the details, then the check's answers. */
export function briefRows({
  data,
  codes,
  f,
  tq,
  quiz,
  separator,
  answer,
}: {
  data: BriefData;
  codes: readonly (readonly [string, string])[];
  f: Translate;
  tq: Translate;
  quiz: Quiz | null;
  /** What joins several chosen areas: a comma in the page's own script. */
  separator: string;
  /** The label for one of the check's choices, such as `options.size.smb`. */
  answer: (key: string) => string;
}): [string, string][] {
  const answerFor = (key: (typeof STEPS)[number]) => {
    if (!quiz) return "";
    if (key === "pain" || key === "notes") return quiz[key].trim();
    if (key === "areas") return quiz.areas.map((a) => answer(`options.areas.${a}`)).join(separator);
    const v = quiz[key];
    return v ? answer(`options.${key}.${v}`) : "";
  };
  const rows: [string, string][] = [
    [f("name"), data.name],
    [f("email"), data.email],
    [f("phone"), `${dialCode(codes, data.code)} ${data.phone}`],
    [f("company"), data.company],
    [f("website"), data.website],
    ...(quiz ? STEPS.map((k) => [tq(`q.${k}`), answerFor(k)] as [string, string]) : []),
  ];
  return rows.filter(([, v]) => v.trim());
}
