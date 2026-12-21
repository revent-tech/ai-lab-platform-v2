import type { PointerEvent, RefObject } from "react";
import { useLocale, useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { localePath } from "@/i18n";
import { Icon } from "../Icon";
import { resources } from "./constants.ts";
import { navItem } from "./styles.ts";

type Props = {
  open: boolean;
  setOpen: (update: (open: boolean) => boolean) => void;
  buttonRef: RefObject<HTMLButtonElement | null>;
  current: boolean;
  home: string;
  onHoverOpen: (e: PointerEvent) => void;
  onHoverClose: (e: PointerEvent) => void;
};

/** The Resources button and the panel of links it opens. */
export function ResourcesMenu({
  open,
  setOpen,
  buttonRef,
  current,
  home,
  onHoverOpen,
  onHoverClose,
}: Props) {
  const t = useTranslations("header");
  const locale = useLocale();
  return (
    <>
      <button
        ref={buttonRef}
        id="resources"
        className={cn(navItem, "group")}
        aria-controls="links"
        aria-expanded={open}
        aria-current={current ? "location" : undefined}
        onPointerEnter={onHoverOpen}
        onPointerLeave={onHoverClose}
        onClick={(e) => {
          // A mouse click on a hover-opened menu keeps it open; keyboard and touch toggle.
          if (e.detail > 0 && open && matchMedia("(min-width: 961px)").matches) return;
          setOpen((wasOpen) => !wasOpen);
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
        hidden={!open}
        onPointerEnter={onHoverOpen}
        onPointerLeave={onHoverClose}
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
    </>
  );
}
