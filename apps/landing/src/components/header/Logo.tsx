import { useLocale, useTranslations } from "use-intl";
import { localePath } from "@/i18n";
import { scrollToTop } from "@/lib/scroll.ts";

export function Logo() {
  const common = useTranslations("common");
  const locale = useLocale();
  return (
    <a className="flex items-center justify-center" href={localePath(locale)} onClick={scrollToTop}>
      {/* The brand kit sets the lockup's minimum width at 132px; below that, use the mark alone. */}
      <img
        className="h-auto w-36 max-[1100px]:w-[132px] max-[560px]:hidden dark:hidden"
        src="/media/revent-lab-logo.svg"
        width="144"
        height="30"
        alt={common("logoAlt")}
      />
      <img
        className="hidden h-auto w-36 max-[1100px]:w-[132px] max-[560px]:hidden dark:block max-[560px]:dark:hidden"
        src="/media/revent-lab-logo-dark.svg"
        width="144"
        height="30"
        alt={common("logoAlt")}
      />
      <img
        className="hidden size-9 max-[560px]:block"
        src="/media/revent-mark.svg"
        width="36"
        height="35"
        alt={common("logoAlt")}
      />
    </a>
  );
}
