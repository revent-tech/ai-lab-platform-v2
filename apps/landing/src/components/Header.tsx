import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent,
} from "react";
import { useLocale, useTranslations } from "use-intl";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { APP_URL, FOUNDER_CALL_URL, type IconName } from "../data";
import { localePath, saveLocaleCookie, switchPath } from "../i18n";
import { usePath } from "../lib/path";
import { scrollToTop } from "../lib/scroll";
import { useTheme } from "../lib/theme";
import { Icon } from "./Icon";

const SECTION_IDS = [
  "overview",
  "agents",
  "tour",
  "how",
  "integrations",
  "brief",
  "updates",
  "faq",
];
const NAV_IDS = ["overview", "agents", "how"];

const themeIcons = { system: "monitor", light: "sun", dark: "moon" } as const;

const navItem =
  "flex items-center gap-[7px] rounded-[30px] px-[clamp(10px,1.05vw,17px)] py-2.5 whitespace-nowrap transition-colors duration-200 hover:bg-muted hover:text-brand aria-[current]:bg-[linear-gradient(105deg,rgb(89_134_216/.11),rgb(137_92_223/.13))] aria-[current]:text-brand aria-expanded:bg-[linear-gradient(105deg,rgb(89_134_216/.11),rgb(137_92_223/.13))] aria-expanded:text-brand dark:hover:bg-(--color-navy-700) dark:hover:text-foreground dark:aria-[current]:bg-(--color-navy-700) dark:aria-[current]:text-foreground dark:aria-expanded:bg-(--color-navy-700) dark:aria-expanded:text-foreground max-[1100px]:px-2.5 max-[960px]:justify-between max-[960px]:rounded-[14px] max-[960px]:px-4 max-[960px]:py-3";

const resources = [
  { href: "#tour", icon: "play", key: "tour" },
  { href: "#integrations", icon: "pulse", key: "integrations" },
  { href: "#brief", icon: "pages", key: "briefs" },
  { href: "#updates", icon: "growth", key: "updates" },
  { href: "#faq", icon: "support", key: "faqs" },
  { href: "/security", icon: "shield", key: "security" },
  { href: "/changelog", icon: "history", key: "changelog" },
  { href: FOUNDER_CALL_URL, icon: "hr", key: "founder" },
] as const satisfies readonly { href: string; icon: IconName; key: string }[];

/** Resting state: a plain surface pill with no border or shadow. */
const barRest = "h-[74px] border-transparent bg-popover/95 shadow-none dark:bg-transparent";

/** Scrolled state: tinted glass with a bright edge. */
const barGlass =
  "h-[66px] border-(--border-default) bg-[linear-gradient(110deg,rgb(17_197_206/.14),color-mix(in_srgb,var(--surface-elevated)_62%,transparent)_45%,rgb(137_92_223/.16))] shadow-[0_10px_40px_rgb(58_63_110/.18),inset_0_1px_0_rgb(255_255_255/.85)] dark:border-transparent dark:shadow-[0_12px_35px_rgb(0_0_0/.25)] dark:[background:linear-gradient(color-mix(in_srgb,var(--color-navy-900)_94%,transparent),color-mix(in_srgb,var(--color-navy-900)_94%,transparent))_padding-box,linear-gradient(115deg,color-mix(in_srgb,var(--color-brand-teal)_42%,transparent),color-mix(in_srgb,var(--color-brand-blue)_30%,transparent),color-mix(in_srgb,var(--color-brand-purple)_55%,transparent))_border-box]";

export function Header() {
  const t = useTranslations("header");
  const common = useTranslations("common");
  const locale = useLocale();
  const otherLocale = locale === "en" ? "ar" : "en";
  // Section links go to the home page, so they also work from other pages.
  const home = localePath(locale);
  const pricing = localePath(locale, "/pricing");
  // An agent's guide sits under Agents.
  const path = usePath();
  const onGuide = /\/agents\//.test(path);
  // The section is added when the link is followed (see switchLanguage).
  const otherLocaleHref = switchPath(otherLocale, path, "");
  const { preference, next, cycle } = useTheme();
  // Just before the language link is followed: refresh the section it keeps, and save the
  // choice for the app's pages, such as /login and /app.
  const switchLanguage = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.href = switchPath(otherLocale);
    saveLocaleCookie(otherLocale);
  };
  const [navOpen, setNavOpen] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const resourcesRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  // On desktop with a mouse, the Resources menu also opens on hover.
  const canHover = (e: PointerEvent) =>
    e.pointerType === "mouse" && matchMedia("(min-width: 961px)").matches;
  const hoverOpen = (e: PointerEvent) => {
    if (!canHover(e)) return;
    clearTimeout(hoverTimer.current);
    setResOpen(true);
  };
  const hoverClose = (e: PointerEvent) => {
    if (!canHover(e)) return;
    hoverTimer.current = window.setTimeout(() => setResOpen(false), 150);
  };
  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  // Pin the bar and highlight the nav item for the section in view.
  useEffect(() => {
    function update() {
      // Two thresholds, so the bar does not flip back and forth while the scroll rests near one.
      setPinned((was) => (was ? window.scrollY > 8 : window.scrollY > 24));
      const threshold = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 4;
      let id: string | null = null;
      for (const sectionId of SECTION_IDS) {
        const el = document.getElementById(sectionId);
        if (!el) continue;
        if (
          el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop) <=
          threshold
        )
          id = sectionId;
      }
      setActive(id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Close menus when the layout leaves the mobile breakpoint.
  useEffect(() => {
    const query = matchMedia("(max-width: 960px)");
    const close = () => {
      setNavOpen(false);
      setResOpen(false);
    };
    query.addEventListener("change", close);
    return () => query.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    const closeAll = () => {
      setNavOpen(false);
      setResOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("#menu, #resources")) closeAll();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (resOpen) {
        setResOpen(false);
        resourcesRef.current?.focus();
      } else if (navOpen) {
        setNavOpen(false);
        menuRef.current?.focus();
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closeAll();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [navOpen, resOpen]);

  useEffect(() => {
    if (navOpen) navRef.current?.querySelector("a")?.focus({ preventScroll: true });
  }, [navOpen]);

  const current = (id: string) => (active === id ? "location" : undefined);
  const resourcesActive = active !== null && !NAV_IDS.includes(active);

  return (
    <header
      ref={headerRef}
      className={cn(
        "pointer-events-none sticky top-0 z-10 h-[92px] print:hidden pt-[18px] transition-[padding] duration-250 max-[960px]:h-[76px] max-[960px]:pt-3 max-[560px]:h-[72px]",
        pinned && "pt-2.5",
      )}
    >
      {/*
        The bar is the content column (wrap, 90%) plus its padding and border on each side, so
        the logo and the last button line up with the page's content edges. A 6–12px minimum margin keeps
        it off the window edge on narrow screens. Change both together.
      */}
      <div
        className={cn(
          "pointer-events-auto relative mx-auto flex w-[min(1246px,calc(90%+54px),calc(100%-24px))] items-center justify-between rounded-[50px] border border-transparent backdrop-blur-2xl backdrop-saturate-200 px-[26px] text-[15px] font-medium transition-[box-shadow,height,border-color] duration-300 max-[1100px]:w-[min(calc(90%+42px),calc(100%-24px))] max-[1100px]:px-5 max-[1100px]:text-sm max-[960px]:h-16 max-[960px]:w-[min(calc(90%+38px),calc(100%-16px))] max-[960px]:px-[18px] max-[560px]:h-[60px] max-[560px]:w-[min(calc(90%+26px),calc(100%-12px))] max-[560px]:px-3",
          pinned ? barGlass : barRest,
        )}
      >
        <a
          className="flex items-center justify-center"
          href={localePath(locale)}
          onClick={scrollToTop}
        >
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
            href={`${home}#agents`}
            className={navItem}
            aria-current={onGuide ? "page" : current("agents")}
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
          <button
            ref={resourcesRef}
            id="resources"
            className={cn(navItem, "group")}
            aria-controls="links"
            aria-expanded={resOpen}
            aria-current={resourcesActive ? "location" : undefined}
            onPointerEnter={hoverOpen}
            onPointerLeave={hoverClose}
            onClick={(e) => {
              // A mouse click on a hover-opened menu keeps it open; keyboard and touch toggle.
              if (e.detail > 0 && resOpen && matchMedia("(min-width: 961px)").matches) return;
              setResOpen((open) => !open);
            }}
          >
            {t("resources")}{" "}
            <Icon
              name="down"
              className="w-3.5 transition-transform duration-200 group-aria-expanded:rotate-180"
            />
          </button>
          <div
            id="links"
            hidden={!resOpen}
            onPointerEnter={hoverOpen}
            onPointerLeave={hoverClose}
            className="animate-pop absolute top-[calc(100%+22px)] before:absolute before:inset-x-0 before:-top-[22px] before:h-[22px] before:content-[''] -end-[62px] grid w-[411px] grid-cols-2 gap-1 rounded-3xl border border-border bg-popover p-3 shadow-[0_18px_54px_rgb(22_24_55/.12)] max-[960px]:static max-[960px]:w-full max-[960px]:border-0 max-[960px]:p-1 max-[960px]:shadow-none max-[560px]:grid-cols-1"
          >
            {resources.map((r) => (
              <a
                key={r.key}
                href={
                  r.href.startsWith("#")
                    ? home + r.href
                    : r.href.startsWith("/")
                      ? localePath(locale, r.href)
                      : r.href
                }
                className="flex items-center gap-2.5 rounded-[13px] px-2.5 py-3 text-sm hover:bg-muted hover:text-brand max-[960px]:gap-[7px] max-[960px]:p-2 max-[960px]:whitespace-normal"
              >
                <Icon
                  name={r.icon}
                  className="box-content shrink-0 rounded-[9px] bg-secondary p-[7px] text-brand"
                />
                {t(`links.${r.key}`)}
              </a>
            ))}
          </div>
          <a
            className={cn(navItem, "hidden text-brand max-[560px]:flex")}
            href={`${APP_URL}/login`}
          >
            {t("signIn")} <Icon name="up" />
          </a>
          <a
            className={cn(navItem, "hidden max-[560px]:flex")}
            href={otherLocaleHref}
            onClick={switchLanguage}
            hrefLang={otherLocale}
            lang={otherLocale}
          >
            {t("otherLanguage")}
          </a>
        </nav>
        <div className="flex items-center justify-center gap-[22px] whitespace-nowrap max-[1100px]:gap-[13px] max-[560px]:gap-[7px]">
          <a
            href={otherLocaleHref}
            onClick={switchLanguage}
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
            onClick={() => {
              setNavOpen((open) => !open);
              setResOpen(false);
            }}
          >
            <span className="h-0.5 w-[17px] rounded-sm bg-foreground transition-transform duration-[230ms] group-aria-expanded:translate-y-[3.5px] group-aria-expanded:rotate-45"></span>
            <span className="h-0.5 w-[17px] rounded-sm bg-foreground transition-transform duration-[230ms] group-aria-expanded:-translate-y-[3.5px] group-aria-expanded:-rotate-45"></span>
          </Button>
        </div>
      </div>
    </header>
  );
}
