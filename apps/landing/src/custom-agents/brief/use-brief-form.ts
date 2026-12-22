import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocale, useTranslations } from "use-intl";
import { briefSchema, type BriefData, type BriefValues, type Msg } from "@/lib/form-schemas.ts";
import { mailtoLink } from "@/lib/mailto.ts";
import { useSubmission } from "@/lib/use-submission.ts";
import { partnerLists } from "@/partners-data.ts";
import { submitBespokeLead } from "@/services/forms-service.ts";
import { quizComplete, useQuiz } from "../store.ts";
import { briefPayload } from "./brief-payload.ts";
import { briefRows } from "./brief-summary.ts";

const empty: BriefValues = { name: "", email: "", code: "AE", phone: "", company: "", website: "" };

/** The brief form's state: its fields, the check's answers, and sending them to the team. */
export function useBriefForm() {
  const t = useTranslations("customAgentsBuild");
  const tq = useTranslations("customAgentsQuiz");
  const tf = useTranslations("formsApi");
  const locale = useLocale() as "en" | "ar";
  const codes = partnerLists[locale].codes;
  const quizState = useQuiz();
  const quiz = quizComplete(quizState) ? quizState : null;

  const m: Msg = (key, values) => tf(`validation.${key}` as never, values as never) as string;
  // The schema's messages follow the locale, so it is rebuilt only when that changes.
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  const schema = useMemo(() => briefSchema(m), [locale]);
  const { control, handleSubmit } = useForm<BriefValues, unknown, BriefData>({
    resolver: zodResolver(schema),
    defaultValues: empty,
    mode: "onTouched",
  });
  const submission = useSubmission(submitBespokeLead);
  // The values that were sent: trimmed, the email lowercased, the phone as digits.
  const [sent, setSent] = useState<BriefData | null>(null);

  // Valid details go straight to the team: there is no separate page to review them.
  const submit = handleSubmit(async (data) => {
    setSent(data);
    await submission.send(briefPayload(data, locale, quiz));
  });

  const f = (key: string) => t(`form.${key}` as never) as string;
  const mailto = sent
    ? mailtoLink(
        t("emailSubject"),
        briefRows({
          data: sent,
          codes,
          f,
          tq: (key) => tq(key as never),
          quiz,
          separator: locale === "ar" ? "، " : ", ",
          answer: (key) => tq(key as never),
        }),
      )
    : "";

  return { control, submit, submission, sent, codes, hasQuiz: !!quiz, mailto, f };
}
