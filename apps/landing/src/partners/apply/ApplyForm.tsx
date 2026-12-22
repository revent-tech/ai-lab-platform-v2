import { Card } from "@repo/ui/components/card";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { SubmitSuccess } from "@/components/form/SubmitSuccess.tsx";
import { ApplyActions } from "./ApplyActions.tsx";
import { ApplyProgress } from "./ApplyProgress.tsx";
import { ProfileStep } from "./ProfileStep.tsx";
import { ReachStep } from "./ReachStep.tsx";
import { TermsStep } from "./TermsStep.tsx";
import { useApplyForm } from "./use-apply-form.ts";

/** The card with the three steps, which gives way to the welcome once the application is sent. */
export function ApplyForm() {
  const t = useTranslations("partnersApply");
  const {
    control,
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
  } = useApplyForm();
  const done = submission.status === "sent" && sent;
  const legends = [t("whoTitle"), t("reachTitle"), f("readTerms")];

  return (
    <Card asChild>
      <form
        ref={form}
        data-track="partner-applications"
        onSubmit={submit}
        noValidate
        autoComplete="off"
        // Before the island hydrates, a submit does nothing: the default would reload the page
        // with the details in the address bar.
        method="dialog"
        className="scroll-mt-4 p-[clamp(24px,3.1vw,42px)] max-[740px]:p-[22px]"
      >
        <ApplyProgress step={step} />
        <fieldset className="relative min-w-0">
          <legend
            ref={legend}
            tabIndex={-1}
            className={cn(
              "mb-5 text-[25px] leading-[1.24] font-medium outline-none",
              done && "sr-only",
            )}
          >
            {legends[step]}
          </legend>
          {done ? (
            <SubmitSuccess
              name={sent.name}
              email={sent.email}
              title={t("sentTitle", { name: sent.name })}
              text={t("sentText")}
            />
          ) : (
            <>
              {step === 0 && (
                <ProfileStep
                  control={control}
                  label={legends[0]!}
                  f={f}
                  countries={lists.countries}
                />
              )}
              {step === 1 && <ReachStep control={control} f={f} codes={lists.codes} />}
              {step === 2 && (
                <TermsStep
                  control={control}
                  f={f}
                  terms={terms}
                  onRetryTerms={reloadTerms}
                  submission={submission}
                  mailto={mailto}
                />
              )}
            </>
          )}
        </fieldset>
        <ApplyActions
          step={step}
          status={submission.status}
          canSend={submission.canSend && !!terms}
          onBack={() => goTo(step - 1)}
        />
      </form>
    </Card>
  );
}
