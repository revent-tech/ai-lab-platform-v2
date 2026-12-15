import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { APP_URL, FOUNDER_CALL_URL, type IconName } from "../data";
import type { ThemePreference } from "../lib/theme";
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

const themeOptions: Record<ThemePreference, { icon: IconName; label: string }> = {
  system: { icon: "monitor", label: "System theme" },
  light: { icon: "sun", label: "Light theme" },
  dark: { icon: "moon", label: "Dark theme" },
};

const navItem =
  "flex items-center gap-[7px] rounded-[30px] px-[clamp(10px,1.05vw,17px)] py-2.5 whitespace-nowrap transition-colors duration-200 hover:bg-muted hover:text-brand aria-[current]:bg-[linear-gradient(105deg,rgb(89_134_216/.11),rgb(137_92_223/.13))] aria-[current]:text-brand aria-expanded:bg-[linear-gradient(105deg,rgb(89_134_216/.11),rgb(137_92_223/.13))] aria-expanded:text-brand dark:hover:bg-(--color-navy-700) dark:hover:text-foreground dark:aria-[current]:bg-(--color-navy-700) dark:aria-[current]:text-foreground dark:aria-expanded:bg-(--color-navy-700) dark:aria-expanded:text-foreground max-[1100px]:px-2.5 max-[960px]:justify-between max-[960px]:rounded-[14px] max-[960px]:px-4 max-[960px]:py-3";

const resources: { href: string; icon: IconName; label: string }[] = [
  { href: "#tour", icon: "play", label: "Video tour" },
  { href: "#integrations", icon: "pulse", label: "Integrations" },
  { href: "#brief", icon: "pages", label: "Product briefs" },
  { href: "#updates", icon: "growth", label: "Product updates" },
  { href: "#faq", icon: "support", label: "FAQs" },
  { href: `${APP_URL}/security`, icon: "shield", label: "Security" },
  { href: `${APP_URL}/changelog`, icon: "history", label: "Changelog" },
  { href: FOUNDER_CALL_URL, icon: "hr", label: "Talk to a founder" },
];

/** Resting state: a plain surface pill with no border or shadow. */
const barRest =
  "h-[74px] border-transparent bg-popover/95 shadow-none dark:bg-transparent dark:backdrop-blur-none";

/** Scrolled state: tinted glass with a bright edge. */
const barGlass =
  "h-[66px] border-(--border-default) bg-[linear-gradient(110deg,rgb(17_197_206/.14),color-mix(in_srgb,var(--surface-elevated)_62%,transparent)_45%,rgb(137_92_223/.16))] shadow-[0_10px_40px_rgb(58_63_110/.18),inset_0_1px_0_rgb(255_255_255/.85)] backdrop-blur-2xl backdrop-saturate-200 dark:border-transparent dark:backdrop-saturate-100 dark:shadow-[0_12px_35px_rgb(0_0_0/.25)] dark:[background:linear-gradient(color-mix(in_srgb,var(--color-navy-900)_94%,transparent),color-mix(in_srgb,var(--color-navy-900)_94%,transparent))_padding-box,linear-gradient(115deg,color-mix(in_srgb,var(--color-brand-teal)_42%,transparent),color-mix(in_srgb,var(--color-brand-blue)_30%,transparent),color-mix(in_srgb,var(--color-brand-purple)_55%,transparent))_border-box]";

export function Header() {
  const { preference, next, cycle } = useTheme();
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
      setPinned(window.scrollY > 18);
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
        "pointer-events-none sticky top-0 z-10 h-[92px] pt-[18px] transition-[padding] duration-250 max-[960px]:h-[76px] max-[960px]:pt-3 max-[560px]:h-[72px]",
        pinned && "pt-2.5",
      )}
    >
      <div
        className={cn(
          "pointer-events-auto relative mx-auto flex w-[min(1192px,94%)] items-center justify-between rounded-[50px] border border-transparent pr-3.5 pl-[26px] text-[15px] font-medium backdrop-blur-[18px] transition-[box-shadow,height,border-color] duration-300 max-[1100px]:pl-5 max-[1100px]:text-sm max-[960px]:h-16 max-[960px]:pr-[9px] max-[960px]:pl-[18px] max-[560px]:h-[60px] max-[560px]:pr-2 max-[560px]:pl-4",
          pinned ? barGlass : barRest,
        )}
      >
        <a className="flex items-center justify-center" href="/" onClick={scrollToTop}>
          <img
            className="h-auto w-36 max-[1100px]:w-[126px] max-[560px]:w-[115px] max-[360px]:w-[98px] dark:hidden"
            src="/media/revent-lab-logo.svg"
            alt="Revent Lab"
          />
          <img
            className="hidden h-auto w-36 max-[1100px]:w-[126px] max-[560px]:w-[115px] max-[360px]:w-[98px] dark:block"
            src="/media/revent-lab-logo-dark.svg"
            alt="Revent Lab"
          />
        </a>
        <nav
          ref={navRef}
          id="navigation"
          aria-label="Main"
          className={cn(
            "relative flex items-center justify-center gap-0.5 max-[960px]:hidden",
            navOpen &&
              "animate-pop rounded-3xl border border-border bg-popover p-3 shadow-[0_18px_54px_rgb(22_24_55/.12)] max-[960px]:absolute max-[960px]:top-[calc(100%+9px)] max-[960px]:left-0 max-[960px]:flex max-[960px]:max-h-[calc(100dvh-102px)] max-[960px]:w-full max-[960px]:flex-col max-[960px]:items-stretch max-[960px]:justify-start max-[960px]:overflow-auto max-[960px]:text-base",
          )}
        >
          <a href="#overview" className={navItem} aria-current={current("overview")}>
            <Icon name="grid" className="size-4 text-(--color-brand-purple) max-[960px]:order-1" />
            Product
          </a>
          <a href="#agents" className={navItem} aria-current={current("agents")}>
            Agents
          </a>
          <a href="#how" className={navItem} aria-current={current("how")}>
            How it works
          </a>
          <a href={`${APP_URL}/pricing`} className={navItem}>
            Pricing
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
            Resources{" "}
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
            className="animate-pop absolute top-[calc(100%+22px)] before:absolute before:inset-x-0 before:-top-[22px] before:h-[22px] before:content-[''] -right-[62px] grid w-[411px] grid-cols-2 gap-1 rounded-3xl border border-border bg-popover p-3 shadow-[0_18px_54px_rgb(22_24_55/.12)] max-[960px]:static max-[960px]:w-full max-[960px]:border-0 max-[960px]:p-1 max-[960px]:shadow-none max-[560px]:grid-cols-1"
          >
            {resources.map((r) => (
              <a
                key={r.label}
                href={r.href}
                className="flex items-center gap-2.5 rounded-[13px] px-2.5 py-3 text-sm hover:bg-muted hover:text-brand max-[960px]:gap-[7px] max-[960px]:p-2 max-[960px]:whitespace-normal"
              >
                <Icon
                  name={r.icon}
                  className="box-content shrink-0 rounded-[9px] bg-secondary p-[7px] text-brand"
                />
                {r.label}
              </a>
            ))}
          </div>
          <a
            className={cn(navItem, "hidden text-brand max-[560px]:flex")}
            href={`${APP_URL}/login`}
          >
            Sign in <Icon name="up" />
          </a>
        </nav>
        <div className="flex items-center justify-center gap-[22px] whitespace-nowrap max-[1100px]:gap-[13px] max-[560px]:gap-[7px]">
          <a href={`${APP_URL}/login`} className="max-[560px]:hidden">
            Sign in
          </a>
          <Button
            asChild
            size="sm"
            className="group h-[46px] bg-[linear-gradient(110deg,var(--color-brand-indigo),var(--color-navy-600)_160%)] pr-[19px] pl-[22px] font-medium shadow-[inset_0_1px_2px_rgb(255_255_255/.25),0_3px_7px_rgb(38_59_140/.16)] hover:bg-(--brand-hover) hover:bg-none dark:bg-none dark:shadow-none dark:hover:bg-(--primary-hover) max-[960px]:h-[42px] max-[960px]:px-[17px] max-[560px]:h-[39px] max-[560px]:px-3.5 max-[560px]:text-[13px] max-[360px]:px-2.5 [&_i]:transition-transform group-hover:[&_i]:translate-x-0.5 group-hover:[&_i]:-translate-y-0.5"
          >
            <a href={`${APP_URL}/signup`}>
              Get started <Icon name="up" />
            </a>
          </Button>
          <button
            type="button"
            className="grid size-[42px] place-content-center rounded-full bg-secondary text-lg hover:text-brand dark:hover:bg-(--color-navy-700) dark:hover:text-foreground max-[560px]:size-[39px]"
            aria-label={`${themeOptions[preference].label}. Switch to ${themeOptions[next].label.toLowerCase()}`}
            title={`${themeOptions[preference].label} (click for ${themeOptions[next].label.toLowerCase()})`}
            onClick={cycle}
          >
            <Icon name={themeOptions[preference].icon} />
          </button>
          <button
            ref={menuRef}
            id="menu"
            className="group hidden size-[42px] place-content-center gap-[5px] rounded-full bg-secondary max-[960px]:grid max-[560px]:size-[39px]"
            aria-label="Toggle navigation"
            aria-controls="navigation"
            aria-expanded={navOpen}
            onClick={() => {
              setNavOpen((open) => !open);
              setResOpen(false);
            }}
          >
            <span className="h-0.5 w-[17px] rounded-sm bg-foreground transition-transform duration-[230ms] group-aria-expanded:translate-y-[3.5px] group-aria-expanded:rotate-45"></span>
            <span className="h-0.5 w-[17px] rounded-sm bg-foreground transition-transform duration-[230ms] group-aria-expanded:-translate-y-[3.5px] group-aria-expanded:-rotate-45"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
