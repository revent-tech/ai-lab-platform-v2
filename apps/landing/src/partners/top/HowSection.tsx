import { Badge } from "@repo/ui/components/badge";
import { useTranslations } from "use-intl";
import { BuildScene } from "../scenes/BuildScene.tsx";
import { IntroScene } from "../scenes/IntroScene.tsx";
import { PaidScene } from "../scenes/PaidScene.tsx";
import { Section } from "./Section.tsx";

const scenes = [IntroScene, BuildScene, PaidScene];

/** The three steps, each with its illustration. */
export function HowSection() {
  const t = useTranslations("partners");
  const items = [0, 1, 2];
  return (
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
  );
}
