import { cn } from "@repo/ui/lib/utils";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { link } from "@/guide/guide-styles.ts";
import { wrap } from "@/lib/layout";

const guideLinks = [
  ["workflow", "workflow"],
  ["audience", "audience"],
  ["connections", "connections"],
  ["tiers", "plans"],
  ["questions", "faq"],
] as const;

export function GuideNav({ inputs }: { inputs?: boolean }) {
  const t = useTranslations("guide");
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = guideLinks.map(([id]) => document.getElementById(id)!);
    const update = () => {
      const bar = nav.current;
      if (!bar) return;
      const style = getComputedStyle(bar);
      const edge =
        bar.getBoundingClientRect().bottom + parseFloat(style.getPropertyValue("--anchor-gap")) + 2;
      const padding = parseFloat(style.getPropertyValue("--guide-padding"));
      const current = sections.findLast(
        (section) => section.getBoundingClientRect().top + padding <= edge,
      );
      setActive(current?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav
      ref={nav}
      aria-label={t("sectionsLabel")}
      className="sticky top-[calc(var(--bar-bottom)+8px)] z-[5] h-(--guide-nav) border-y border-(--border-default) bg-background print:hidden"
    >
      <div
        className={cn(
          wrap,
          "flex h-full items-center gap-[clamp(18px,3vw,46px)] text-[15px] font-medium max-[1000px]:text-sm max-[640px]:grid max-[640px]:grid-cols-3 max-[640px]:grid-rows-2 max-[640px]:gap-x-1 max-[640px]:gap-y-0 max-[390px]:text-xs",
        )}
      >
        {guideLinks.map(([id, key]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className="relative flex h-full items-center leading-tight aria-[current=location]:text-brand aria-[current=location]:shadow-[inset_0_-2px_0_var(--color-brand-purple)] max-[640px]:justify-center max-[640px]:text-center"
          >
            {inputs && key === "connections" ? t("inputs") : t(`nav.${key}`)}
          </a>
        ))}
        <button
          type="button"
          onClick={() => print()}
          title={t("print")}
          className={cn(
            link,
            "ms-auto flex h-full items-center justify-center gap-2 hover:underline max-[720px]:w-10 max-[640px]:ms-0 max-[640px]:w-full",
          )}
        >
          <Icon name="printer" className="size-[18px]" />
          <span className="max-[720px]:sr-only">{t("print")}</span>
        </button>
      </div>
    </nav>
  );
}
