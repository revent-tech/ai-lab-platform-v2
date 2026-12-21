import { useTranslations } from "use-intl";

export function Mark({ included }: { included: boolean }) {
  const t = useTranslations("pricing.compare.values");
  return (
    <>
      <span
        aria-hidden="true"
        className={included ? "text-[19px] text-primary" : "text-muted-foreground"}
      >
        {included ? "✓" : "—"}
      </span>
      <span className="sr-only">{t(included ? "included" : "unavailable")}</span>
    </>
  );
}
