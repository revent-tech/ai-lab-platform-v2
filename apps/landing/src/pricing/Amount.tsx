import type { ReactNode } from "react";
import { useTranslations } from "use-intl";

export function Amount({ price, children }: { price: string; children?: ReactNode }) {
  const t = useTranslations("pricing");
  return (
    <div className="mt-[38px] flex flex-wrap items-baseline gap-1 max-[900px]:mt-[26px]">
      <strong className="font-heading text-[clamp(47px,4vw,62px)] leading-[1.15] font-[650] tracking-[-0.045em] text-foreground">
        {price}
      </strong>
      <span className="text-muted-foreground">{t("perMonth")}</span>
      {children}
    </div>
  );
}
