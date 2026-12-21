import type { MouseEvent as ReactMouseEvent, RefObject } from "react";
import { useTranslations } from "use-intl";
import { Button } from "@repo/ui/components/button";
import { APP_URL } from "@/data.ts";
import { useTheme } from "@/lib/theme.ts";
import { Icon } from "../Icon";
import { themeIcons } from "./constants.ts";

type Props = {
  menuRef: RefObject<HTMLButtonElement | null>;
  navOpen: boolean;
  onToggleNav: () => void;
  otherLocale: string;
  otherLocaleHref: string;
  onSwitchLanguage: (e: ReactMouseEvent<HTMLAnchorElement>) => void;
};

/** Language link, sign in, get started, theme toggle and the small-screen menu button. */
export function HeaderActions({
  menuRef,
  navOpen,
  onToggleNav,
  otherLocale,
  otherLocaleHref,
  onSwitchLanguage,
}: Props) {
  const t = useTranslations("header");
  const { preference, next, cycle } = useTheme();
  return (
    <div className="flex items-center justify-center gap-[22px] whitespace-nowrap max-[1100px]:gap-[13px] max-[560px]:gap-[7px]">
      <a
        href={otherLocaleHref}
        onClick={onSwitchLanguage}
        hrefLang={otherLocale}
        lang={otherLocale}
        aria-label={t("otherLanguageLabel")}
        className="max-[560px]:hidden"
      >
        {t("otherLanguage")}
      </a>
      <a href={`${APP_URL}/login`} className="max-[560px]:hidden">
        {t("signIn")}
      </a>
      <Button
        asChild
        size="sm"
        className="group h-[46px] bg-[linear-gradient(110deg,var(--color-brand-indigo),var(--color-navy-600)_160%)] ps-[22px] pe-[19px] font-medium shadow-[inset_0_1px_2px_rgb(255_255_255/.25),0_3px_7px_rgb(38_59_140/.16)] hover:bg-(--brand-hover) hover:bg-none dark:bg-none dark:shadow-none dark:hover:bg-(--primary-hover) max-[960px]:h-[42px] max-[960px]:px-[17px] max-[560px]:h-[39px] max-[560px]:px-3.5 max-[560px]:text-[13px] max-[360px]:px-2.5 [&_i]:transition-transform group-hover:[&_i]:translate-x-0.5 group-hover:[&_i]:-translate-y-0.5 rtl:group-hover:[&_i]:-translate-x-0.5"
      >
        <a href={`${APP_URL}/signup`}>
          {t("getStarted")} <Icon name="up" />
        </a>
      </Button>
      <Button
        type="button"
        variant="secondary"
        size="icon-lg"
        className="text-lg"
        aria-label={`${t(`theme.${preference}.label`)}. ${t(`theme.${next}.switchTo`)}`}
        title={`${t(`theme.${preference}.label`)}. ${t(`theme.${next}.switchTo`)}`}
        onClick={cycle}
      >
        <Icon name={themeIcons[preference]} />
      </Button>
      <Button
        ref={menuRef}
        id="menu"
        variant="secondary"
        size="icon-lg"
        className="group hidden flex-col gap-[5px] max-[960px]:flex"
        aria-label={t("toggleNav")}
        aria-controls="navigation"
        aria-expanded={navOpen}
        onClick={onToggleNav}
      >
        <span className="h-0.5 w-[17px] rounded-sm bg-foreground transition-transform duration-[230ms] group-aria-expanded:translate-y-[3.5px] group-aria-expanded:rotate-45"></span>
        <span className="h-0.5 w-[17px] rounded-sm bg-foreground transition-transform duration-[230ms] group-aria-expanded:-translate-y-[3.5px] group-aria-expanded:-rotate-45"></span>
      </Button>
    </div>
  );
}
