import { Card } from "@repo/ui/components/card";
import { useTranslations } from "use-intl";
import { PrivacyNote } from "@/components/form/PrivacyNote.tsx";
import { SubmitSuccess } from "@/components/form/SubmitSuccess.tsx";
import { BriefFields } from "./BriefFields.tsx";
import { QuizNote } from "./QuizNote.tsx";
import { useBriefForm } from "./use-brief-form.ts";

/** The card with the brief form, which gives way to the thank-you once it is sent. */
export function BriefForm() {
  const t = useTranslations("customAgentsBuild");
  const { control, submit, submission, sent, codes, hasQuiz, mailto, f } = useBriefForm();
  const done = submission.status === "sent" && sent;

  return (
    <Card asChild>
      <form
        data-track="bespoke-leads"
        onSubmit={submit}
        noValidate
        autoComplete="off"
        // Before hydration a submit does nothing, rather than reload with details in the URL.
        method="dialog"
        className="scroll-mt-2.5 p-[clamp(24px,3.1vw,42px)] max-[740px]:p-[22px]"
      >
        {done ? (
          <SubmitSuccess name={sent.name} email={sent.email} text={t("sentText")} />
        ) : (
          <>
            <h3 className="mb-5">{t("formTitle")}</h3>
            {hasQuiz && <QuizNote />}
            <BriefFields
              control={control}
              codes={codes}
              f={f}
              submission={submission}
              mailto={mailto}
            />
            <PrivacyNote className="mt-6 text-sm" text={f("privacy")} linkText={t("privacyLink")} />
          </>
        )}
      </form>
    </Card>
  );
}
