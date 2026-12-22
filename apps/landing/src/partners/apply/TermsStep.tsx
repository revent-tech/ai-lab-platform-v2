import { useLocale, useTranslations } from "use-intl";
import { Honeypot } from "@/components/form/Honeypot.tsx";
import { PrivacyNote } from "@/components/form/PrivacyNote.tsx";
import { SubmitError } from "@/components/form/SubmitError.tsx";
import { Turnstile } from "@/components/form/Turnstile.tsx";
import type { PartnerTermsResponse } from "@/services/forms-service.ts";
import type { Submission } from "@/lib/use-submission.ts";
import { AgreeField } from "./AgreeField.tsx";
import type { PartnerControl } from "./apply-data.ts";
import { TermsList } from "./TermsList.tsx";

/** The last step: read the terms, accept them, and the spam checks that go with sending. */
export function TermsStep({
  control,
  f,
  terms,
  onRetryTerms,
  submission,
  mailto,
}: {
  control: PartnerControl;
  f: (key: string) => string;
  terms: PartnerTermsResponse | null | undefined;
  onRetryTerms: () => void;
  submission: Submission;
  mailto: string;
}) {
  const t = useTranslations("partnersApply");
  const tf = useTranslations("formsApi");
  const locale = useLocale();
  const stale = submission.error === "terms-stale";
  return (
    <>
      <TermsList terms={terms} onRetry={onRetryTerms} />
      {stale && (
        <p role="alert" className="mt-3 text-sm font-medium text-error">
          {tf("errors.terms-stale")}
        </p>
      )}
      <AgreeField control={control} text={f("agree")} />
      <PrivacyNote className="text-[15px]" text={f("privacy")} linkText={t("privacyLink")} />
      <Honeypot value={submission.fax} onChange={submission.setFax} />
      <Turnstile
        language={locale}
        onToken={submission.setToken}
        onUnavailable={submission.markCaptchaUnavailable}
        resetKey={submission.attempts}
      />
      <SubmitError
        className="mt-4"
        error={stale ? "" : submission.error}
        mailto={mailto}
        mailtoLabel={t("send")}
      />
    </>
  );
}
