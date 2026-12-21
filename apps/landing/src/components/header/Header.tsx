import { cn } from "@repo/ui/lib/utils";
import { HeaderActions } from "./HeaderActions.tsx";
import { Logo } from "./Logo.tsx";
import { NavLinks } from "./NavLinks.tsx";
import { barGlass, barRest } from "./styles.ts";
import { useHeaderMenus } from "./useHeaderMenus.ts";
import { useLanguageSwitch } from "./useLanguageSwitch.ts";
import { useScrollState } from "./useScrollState.ts";

export function Header() {
  const { otherLocale, otherLocaleHref, switchLanguage } = useLanguageSwitch();
  const { pinned, active } = useScrollState();
  const menus = useHeaderMenus();

  return (
    <header
      ref={menus.headerRef}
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
        <Logo />
        <NavLinks
          navRef={menus.navRef}
          resourcesRef={menus.resourcesRef}
          navOpen={menus.navOpen}
          resOpen={menus.resOpen}
          setResOpen={menus.setResOpen}
          active={active}
          onHoverOpen={menus.hoverOpen}
          onHoverClose={menus.hoverClose}
          otherLocale={otherLocale}
          otherLocaleHref={otherLocaleHref}
          onSwitchLanguage={switchLanguage}
        />
        <HeaderActions
          menuRef={menus.menuRef}
          navOpen={menus.navOpen}
          onToggleNav={() => {
            menus.setNavOpen((open) => !open);
            menus.setResOpen(false);
          }}
          otherLocale={otherLocale}
          otherLocaleHref={otherLocaleHref}
          onSwitchLanguage={switchLanguage}
        />
      </div>
    </header>
  );
}
