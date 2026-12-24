import type { MouseEvent as ReactMouseEvent, PointerEvent, RefObject } from "react";
import { useLocale, useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { APP_URL } from "@/data.ts";
import { localePath } from "@/i18n";
import { usePath } from "@/lib/path.tsx";
import { Icon } from "../Icon";
import { NAV_IDS } from "./constants.ts";
import { ResourcesMenu } from "./ResourcesMenu.tsx";
import { navItem } from "./styles.ts";

type Props = {
  navRef: RefObject<HTMLElement | null>;
  resourcesRef: RefObject<HTMLButtonElement | null>;
  navOpen: boolean;
  resOpen: boolean;
  setResOpen: (update: (open: boolean) => boolean) => void;
  active: string | null;
  onHoverOpen: (e: PointerEvent) => void;
  onHoverClose: (e: PointerEvent) => void;
  otherLocale: string;
  otherLocaleHref: string;
  onSwitchLanguage: (e: ReactMouseEvent<HTMLAnchorElement>) => void;
};

/** The main navigation: section links, pricing, Resources, and the small-screen extras. */
export function NavLinks({
  navRef,
  resourcesRef,
  navOpen,
  resOpen,
  setResOpen,
  active,
  onHoverOpen,
  onHoverClose,
  otherLocale,
  otherLocaleHref,
  onSwitchLanguage,
}: Props) {
  const t = useTranslations("header");
  const locale = useLocale();
  // Section links go to the home page, so they also work from other pages. Agents has its own
  // page, and is also marked while its section of the home page is in view.
  const home = localePath(locale);
  const pricing = localePath(locale, "/pricing");
  // The agent list and each agent's guide sit under Agents.
  const path = usePath();
  const onAgents = /\/agents\/|\/explore\/?$/.test(path);
  const current = (id: string) => (active === id ? "location" : undefined);
  const resourcesActive = active !== null && !NAV_IDS.includes(active);

  return (
    <nav
      ref={navRef}
      id="navigation"
      aria-label={t("navLabel")}
      className={cn(
        "relative flex items-center justify-center gap-0.5 max-[960px]:hidden",
        navOpen &&
          "animate-pop rounded-3xl border border-border bg-popover p-3 shadow-[0_18px_54px_rgb(22_24_55/.12)] max-[960px]:absolute max-[960px]:top-[calc(100%+9px)] max-[960px]:start-0 max-[960px]:flex max-[960px]:max-h-[calc(100dvh-102px)] max-[960px]:w-full max-[960px]:flex-col max-[960px]:items-stretch max-[960px]:justify-start max-[960px]:overflow-auto max-[960px]:text-base",
      )}
    >
      <a href={`${home}#overview`} className={navItem} aria-current={current("overview")}>
        <Icon name="grid" className="size-4 text-(--color-brand-purple) max-[960px]:order-1" />
        {t("product")}
      </a>
      <a
        href={localePath(locale, "/explore")}
        className={navItem}
        aria-current={onAgents ? "page" : current("agents")}
      >
        {t("agents")}
      </a>
      <a href={`${home}#how`} className={navItem} aria-current={current("how")}>
        {t("how")}
      </a>
      <a
        href={pricing}
        className={navItem}
        aria-current={path.replace(/\/$/, "") === pricing ? "page" : undefined}
      >
        {t("pricing")}
      </a>
      <ResourcesMenu
        open={resOpen}
        setOpen={setResOpen}
        buttonRef={resourcesRef}
        current={resourcesActive}
        home={home}
        onHoverOpen={onHoverOpen}
        onHoverClose={onHoverClose}
      />
      <a className={cn(navItem, "hidden text-brand max-[560px]:flex")} href={`${APP_URL}/login`}>
        {t("signIn")} <Icon name="up" />
      </a>
      <a
        className={cn(navItem, "hidden max-[560px]:flex")}
        href={otherLocaleHref}
        onClick={onSwitchLanguage}
        hrefLang={otherLocale}
        lang={otherLocale}
      >
        {t("otherLanguage")}
      </a>
    </nav>
  );
}
