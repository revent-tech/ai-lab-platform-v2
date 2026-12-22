import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLocale, useTranslations } from "use-intl";
import {
  partnerSchema,
  type Msg,
  type PartnerData,
  type PartnerValues,
} from "@/lib/form-schemas.ts";
import { track } from "@/lib/events.ts";
import { mailtoLink } from "@/lib/mailto.ts";
import { useSubmission } from "@/lib/use-submission.ts";
import { partnerLists } from "@/partners-data.ts";
import { submitPartnerApplication } from "@/services/forms-service.ts";
import { applyPayload } from "./apply-payload.ts";
import { applyRows } from "./apply-summary.ts";
import { empty, LAST_STEP, stepFields } from "./apply-data.ts";
import { usePartnerTerms } from "./use-partner-terms.ts";

/** The application's state: its fields, the step it is on, the terms, and sending it. */
export function useApplyForm() {
  const t = useTranslations("partnersApply");
  const tf = useTranslations("formsApi");
  const locale = useLocale();
  const lang = locale === "ar" ? "ar" : "en";
  const lists = partnerLists[lang];

  const m: Msg = (key, values) => tf(`validation.${key}` as never, values as never) as string;
  // The schema's messages follow the locale, so it is rebuilt only when that changes.
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  const schema = useMemo(() => partnerSchema(m), [locale]);
  const {
    handleSubmit,
    trigger,
    control,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<PartnerValues, unknown, PartnerData>({
    resolver: zodResolver(schema),
    defaultValues: empty,
    mode: "onTouched",
  });
  const values = useWatch({ control });
  const submission = useSubmission(submitPartnerApplication);
  const { terms, reload: reloadTerms } = usePartnerTerms(lang);
  // The values that were sent: trimmed, the email lowercased, the phone as digits.
  const [sent, setSent] = useState<PartnerData | null>(null);

  const [step, setStep] = useState(0);
  const form = useRef<HTMLFormElement>(null);
  const legend = useRef<HTMLLegendElement>(null);
  const moved = useRef(false);
  // The name last copied into the contact person, so later edits to the name carry over until the
  // visitor changes the contact themselves.
  const copiedContact = useRef("");
  const goTo = (to: number) => {
    moved.current = true;
    setStep(to);
  };
  // After the visitor moves between steps, the new step's heading takes focus and the form scrolls in.
  useEffect(() => {
    if (!moved.current) return;
    legend.current?.focus({ preventScroll: true });
    form.current?.scrollIntoView({ block: "start" });
  }, [step]);

  const send = async (data: PartnerData) => {
    if (!terms) return;
    setSent(data);
    const result = await submission.send(applyPayload(data, lang, terms.version));
    if (!result.ok && result.error === "terms-stale") {
      // The wording changed since this page loaded: show the new one and ask again.
      setValue("agree", false);
      reloadTerms();
      goTo(LAST_STEP);
    }
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (step === 0 && values.kind !== "company") {
      const contact = getValues("contact");
      if (!contact || contact === copiedContact.current) {
        copiedContact.current = getValues("name");
        setValue("contact", copiedContact.current);
      }
    }
    if (step < LAST_STEP) {
      // Only this step's fields have to be right before the next one opens.
      if (await trigger([...stepFields[step]!], { shouldFocus: true })) {
        submission.clearError();
        track("form_step_completed", { form: "partner-applications", step: step + 1 });
        goTo(step + 1);
      }
      return;
    }
    if (!terms) return;
    // The last step sends the application: there is no separate page to review it.
    await handleSubmit(send, (problems) => {
      // Something on an earlier step is wrong: go back to the first step that has a problem.
      const first = stepFields.findIndex((names) => names.some((name) => name in problems));
      if (first >= 0 && first < step) goTo(first);
    })();
  };

  const f = (key: string) => t(`form.${key}` as never) as string;
  const mailto = sent ? mailtoLink(t("emailSubject"), applyRows({ data: sent, f, lists })) : "";

  return {
    control,
    errors,
    values,
    setValue,
    step,
    goTo,
    form,
    legend,
    submit,
    submission,
    sent,
    terms,
    reloadTerms,
    lists,
    mailto,
    f,
  };
}
