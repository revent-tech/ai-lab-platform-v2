import { Badge } from "@repo/ui/components/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@repo/ui/components/collapsible";
import { cn } from "@repo/ui/lib/utils";
import { useState, type ReactNode } from "react";
import { useTranslations } from "use-intl";
import { CONTACT_CALL_URL } from "@/contact.ts";
import { anchor, block, split, wrap } from "@/lib/layout.ts";
import { FilmCover } from "@/components/marketing/FilmCover.tsx";
import { Overview } from "@/components/marketing/Overview.tsx";
import { Hero } from "./Hero.tsx";
import { PIcon, type PartnerIconName } from "@/components/marketing/icons.tsx";
import { BuildScene, IntroScene, PaidScene, Tiers } from "./Scenes.tsx";

const scenes = [IntroScene, BuildScene, PaidScene];
const benefitIcons: PartnerIconName[] = ["layers", "calendar", "link"];

function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn(wrap, block, anchor, className)}>
      {children}
    </section>
  );
}

/** Hero, how it works, tiers and the overview video. */
export function TopContent() {
  const t = useTranslations("partners");
  const [playing, setPlaying] = useState(false);
  const watch = () => setPlaying(true);
  const items = [0, 1, 2];
  return (
    <>
      <Hero onWatch={watch} />

      <Section id="how">
        <div className="text-center">
          <Badge variant="eyebrow" className="justify-center">
            {t("how.caption")}
          </Badge>
          <h2 className="mb-0">{t("how.title")}</h2>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-3 gap-6 max-[1120px]:gap-[18px] max-[740px]:mt-8 max-[740px]:max-w-[465px] max-[740px]:grid-cols-1 max-[740px]:gap-9">
          {items.map((i) => {
            const Scene = scenes[i]!;
            return (
              <article key={i} className="group">
                <Scene />
                <h3 className="mt-[26px] mb-3 flex items-baseline gap-3 text-[clamp(22px,1.92vw,28px)] leading-[1.08] max-[740px]:mt-5 max-[740px]:mb-2 max-[740px]:text-[23px]">
                  <span className="text-[.66em] text-brand">{`0${i + 1}`}</span>
                  <span>{t(`how.steps.${i}.title`)}</span>
                </h3>
                <p className="max-w-[39ch] text-[17px] max-[940px]:text-base max-[740px]:max-w-none">
                  {t(`how.steps.${i}.text`)}
                </p>
              </article>
            );
          })}
        </div>
      </Section>

      <div id="benefits" className={cn(anchor, "border-y border-border bg-card")}>
        <div className={cn(wrap, block, split)}>
          <div>
            <Badge variant="eyebrow">{t("benefits.caption")}</Badge>
            <h2 className="mb-5">{t("benefits.title")}</h2>
            <p>{t("benefits.lead")}</p>
            <ul className="mt-[30px] flex flex-col gap-[22px]">
              {items.map((i) => (
                <li key={i} className="flex items-start gap-[17px]">
                  <PIcon name={benefitIcons[i]!} className="mt-[3px] size-[18px] text-brand" />
                  <div>
                    <h3 className="text-[21px] leading-[1.3]">{t(`benefits.items.${i}.title`)}</h3>
                    <p className="mt-1.5 text-base">{t(`benefits.items.${i}.text`)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Collapsible className="mt-2">
              <CollapsibleTrigger>{t("benefits.agreement")}</CollapsibleTrigger>
              <CollapsibleContent>
                <p className="mt-3 text-[15px]">{t("benefits.agreementNote")}</p>
                <p className="mt-3 text-[15px]">{t("benefits.legal")}</p>
              </CollapsibleContent>
            </Collapsible>
          </div>
          <Tiers />
        </div>
      </div>

      <Section id="film" className={split}>
        <div>
          <Badge variant="eyebrow">{t("film.caption")}</Badge>
          <h2 className="mb-5">{t("film.title")}</h2>
          <p>{t("film.text")}</p>
          <a
            className="mt-6 flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
            href={CONTACT_CALL_URL}
            target="_blank"
            rel="noopener"
          >
            {t("film.book")}
            <PIcon name="up" />
          </a>
        </div>
        <FilmCover ns="partners.film" onWatch={watch} />
      </Section>
      <Overview ns="partners.film" open={playing} onOpenChange={setPlaying} />
    </>
  );
}
