import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import type { FormError } from "@/services/forms-service.ts";

/**
 * Why a send failed, with the visitor's mail app as the way round it. The mail link holds what was
 * typed, so `ph-no-capture` keeps it out of session recordings.
 */
export function SubmitError({
  error,
  mailto,
  mailtoLabel,
  className,
}: {
  error: FormError | "";
  mailto: string;
  mailtoLabel: string;
  className?: string;
}) {
  const t = useTranslations("formsApi");
  if (!error) return null;
  return (
    <p role="alert" className={cn("ph-no-capture text-sm font-medium text-error", className)}>
      {t(`errors.${error}` as never)}{" "}
      <a className="underline underline-offset-[3px]" href={mailto}>
        {mailtoLabel}
      </a>
    </p>
  );
}
