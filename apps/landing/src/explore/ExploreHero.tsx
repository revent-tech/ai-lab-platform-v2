import { useTranslations } from "use-intl";
import { Badge } from "@repo/ui/components/badge";
import { agents } from "@/data.ts";
import { gradientText } from "@/lib/layout.ts";
import { HeroArt } from "./HeroArt.tsx";

export function ExploreHero() {
  const t = useTranslations("explore");
  return (
    <section className="relative isolate overflow-hidden px-[5%] pt-[clamp(56px,5.6vw,96px)] pb-[clamp(60px,6vw,104px)] text-center max-[950px]:pt-11 max-[950px]:pb-12">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 mask-[linear-gradient(transparent,black_45%)] bg-[radial-gradient(ellipse_40%_85%_at_4%_80%,color-mix(in_srgb,var(--color-brand-teal)_14%,transparent),transparent),radial-gradient(ellipse_40%_85%_at_96%_70%,color-mix(in_srgb,var(--color-brand-purple)_15%,transparent),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--text-muted)_.85px,transparent_1px)] bg-size-[18px_18px] bg-center opacity-[.26] mask-[linear-gradient(transparent,black_52%,transparent)]"
      />
      <HeroArt />
      <Badge className="mx-auto">{t("eyebrow")}</Badge>
      <h1 className="mx-auto mt-6 mb-5 text-[clamp(50px,6vw,96px)] leading-[1.08] tracking-[-0.035em] max-[950px]:text-[clamp(42px,8.4vw,68px)]">
        {t.rich("title", {
          br: () => <br />,
          em: (chunks) => <em className={gradientText}>{chunks}</em>,
        })}
      </h1>
      <p className="mx-auto max-w-[560px] text-[clamp(17px,1.4vw,21px)] text-balance">
        {t("subtitle", { count: String(agents.length) })}
      </p>
    </section>
  );
}
