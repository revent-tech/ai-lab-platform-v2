import { Button } from "@repo/ui/components/button";
import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";
import type { SubmitStatus } from "@/lib/use-submission.ts";
import { LAST_STEP } from "./apply-data.ts";

/** Back, and the button that moves on, which on the last step sends the application. */
export function ApplyActions({
  step,
  status,
  canSend,
  onBack,
}: {
  step: number;
  status: SubmitStatus;
  /** Whether the last step may be sent now: terms loaded, no send out, spam check answered. */
  canSend: boolean;
  onBack: () => void;
}) {
  const t = useTranslations("partnersApply");
  const tf = useTranslations("formsApi");
  const sent = status === "sent";
  return (
    <div className="mt-[26px] flex items-center justify-between gap-3.5">
      {step > 0 && !sent ? (
        <Button type="button" variant="link" className="font-semibold" onClick={onBack}>
          {t("back")}
        </Button>
      ) : (
        <span />
      )}
      {!sent && (
        <Button type="submit" size="sm" disabled={step === LAST_STEP && !canSend}>
          {step < LAST_STEP ? t("next") : status === "sending" ? tf("sending") : t("sendNow")}
          <PIcon name="right" />
        </Button>
      )}
    </div>
  );
}
