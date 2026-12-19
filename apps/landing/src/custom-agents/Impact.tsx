import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { useAppear } from "@/components/marketing/appear.ts";
import { block, wrap } from "@/lib/layout.ts";

/** Reported results, on the dark brand surface in both themes. */
const tones = [
  "text-[color-mix(in_srgb,var(--color-brand-teal)_55%,white)]",
  "text-[color-mix(in_srgb,var(--color-brand-blue)_55%,white)]",
  "text-[color-mix(in_srgb,var(--color-accent-magenta)_40%,white)]",
];

export function Impact() {
  const t = useTranslations("customAgents.impact");
  const [ref, running] = useAppear();
  const stats = t.raw("stats") as { value: string; label: string }[];
  return (
    <section
      id="impact"
      className="bg-(--color-navy-900) bg-[radial-gradient(ellipse_at_95%_0,color-mix(in_srgb,var(--color-brand-indigo)_62%,transparent),transparent_60%),radial-gradient(ellipse_at_10%_100%,color-mix(in_srgb,var(--color-brand-purple)_19%,transparent),transparent_63%)] [--fg:var(--text-on-brand)] [--fg-2:color-mix(in_srgb,var(--text-on-brand)_72%,transparent)] text-(--fg) [&_h2]:text-(--fg)"
    >
      <div className={cn(wrap, block)}>
        <div className="mb-[18px] flex items-center gap-[9px] text-sm font-medium before:size-[9px] before:rounded-[3px] text-(--fg) before:bg-(--color-accent-sky) before:content-['']">
          {t("caption")}
        </div>
        <h2 className="mb-0 text-[clamp(36px,3.7vw,54px)]">{t("title")}</h2>
        <div
          ref={ref}
          className="mt-[50px] mb-9 grid grid-cols-3 max-[740px]:grid-cols-1 max-[740px]:gap-8"
        >
          {stats.map((s, i) => (
            <div
              key={s.value}
              className="flex flex-col items-start gap-1 border-s border-white/20 ps-[12%] pe-[4%] first:border-0 first:ps-0 max-[740px]:border-0 max-[740px]:ps-0"
            >
              <strong
                dir="ltr"
                style={{ animationDelay: `${i * 0.12}s` }}
                className={cn(
                  "text-[clamp(56px,5.3vw,78px)] leading-[1.1] font-medium tracking-[-0.06em]",
                  tones[i],
                  running && "animate-lift",
                )}
              >
                {s.value}
              </strong>
              <b className="mt-2.5 text-(--fg) text-[clamp(17px,1.55vw,22px)] font-medium">
                {s.label}
              </b>
              {i === 0 && <small className="text-[15px] text-(--fg-2)">{t("hours")}</small>}
            </div>
          ))}
        </div>
        <p className="border-t border-white/20 pt-6 text-[15px] text-(--fg-2)">{t("note")}</p>
      </div>
    </section>
  );
}
