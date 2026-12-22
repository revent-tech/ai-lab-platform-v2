import { Button } from "@repo/ui/components/button";
import { Input } from "@repo/ui/components/input";
import type { Control } from "react-hook-form";
import { useLocale, useTranslations } from "use-intl";
import { FormField } from "@/components/form/FormField.tsx";
import { Honeypot } from "@/components/form/Honeypot.tsx";
import { PhoneField } from "@/components/form/PhoneField.tsx";
import { SubmitError } from "@/components/form/SubmitError.tsx";
import { Turnstile } from "@/components/form/Turnstile.tsx";
import { PIcon } from "@/components/marketing/icons.tsx";
import type { BriefData, BriefValues } from "@/lib/form-schemas.ts";
import type { Submission } from "@/lib/use-submission.ts";

/** The brief's inputs, the spam checks and the send button. */
export function BriefFields({
  control,
  codes,
  f,
  submission,
  mailto,
}: {
  control: Control<BriefValues, unknown, BriefData>;
  codes: readonly (readonly [string, string])[];
  f: (key: string) => string;
  submission: Submission;
  mailto: string;
}) {
  const t = useTranslations("customAgentsBuild");
  const tf = useTranslations("formsApi");
  const locale = useLocale();
  return (
    <div className="relative grid gap-[17px]">
      <FormField control={control} name="name" id="brief-name" text={f("name")}>
        {(field) => <Input dir="auto" {...field} />}
      </FormField>
      <FormField control={control} name="email" id="brief-email" text={f("email")}>
        {(field) => <Input type="email" dir="ltr" placeholder="name@company.com" {...field} />}
      </FormField>
      <PhoneField
        control={control}
        id="brief-phone"
        text={f("phone")}
        codeLabel={f("phoneCountryLabel")}
        codes={codes}
      />
      <FormField
        control={control}
        name="company"
        id="brief-company"
        text={f("company")}
        optional={f("optional")}
      >
        {(field) => <Input dir="auto" {...field} />}
      </FormField>
      <FormField
        control={control}
        name="website"
        id="brief-website"
        text={f("website")}
        optional={f("optional")}
      >
        {(field) => <Input type="url" dir="ltr" placeholder="https://" {...field} />}
      </FormField>
      <Honeypot value={submission.fax} onChange={submission.setFax} />
      <Turnstile
        language={locale}
        onToken={submission.setToken}
        onUnavailable={submission.markCaptchaUnavailable}
        resetKey={submission.attempts}
      />
      <SubmitError error={submission.error} mailto={mailto} mailtoLabel={t("send")} />
      <Button type="submit" className="mt-1.5" disabled={!submission.canSend}>
        {submission.status === "sending" ? tf("sending") : t("sendNow")}
        <PIcon name="right" />
      </Button>
    </div>
  );
}
