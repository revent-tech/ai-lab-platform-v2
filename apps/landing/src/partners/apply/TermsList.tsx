import { Button } from "@repo/ui/components/button";
import { useTranslations } from "use-intl";
import type { PartnerTermsResponse } from "@/services/forms-service.ts";

/** The terms as the app has them: the list, a loading line, or a way to try again. */
export function TermsList({
  terms,
  onRetry,
}: {
  /** `undefined` while loading, `null` when they could not be read. */
  terms: PartnerTermsResponse | null | undefined;
  onRetry: () => void;
}) {
  const t = useTranslations("partnersApply");
  if (terms) {
    return (
      <ol className="ps-5 [&>li]:mb-3 [&>li]:list-decimal [&>li]:text-[15px] [&>li]:leading-[1.6] [&>li]:text-muted-foreground">
        {terms.terms.map((term) => (
          <li key={term}>{term}</li>
        ))}
      </ol>
    );
  }
  if (terms === undefined) {
    return (
      <p role="status" className="text-[15px]">
        {t("termsLoading")}
      </p>
    );
  }
  return (
    <div role="alert" className="text-[15px]">
      <p className="font-medium text-error">{t("termsFailed")}</p>
      <Button type="button" variant="link" className="font-semibold" onClick={onRetry}>
        {t("termsRetry")}
      </Button>
    </div>
  );
}
