import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { useState } from "react";
import { useTranslations } from "use-intl";
import { steps } from "../data";
import { block, wrap } from "../lib/layout";
import { Preview } from "./preview/Preview.tsx";

export function How() {
  const t = useTranslations("how");
  const tAgents = useTranslations("agents");
  const [step, setStep] = useState(0);

  return (
    <section
      id="how"
      className={cn(
        wrap,
        block,
        "scroll-mt-[-50px] grid grid-cols-[1fr_1.15fr] items-start gap-[9%] pt-[50px] max-[950px]:gap-[5%] max-[780px]:grid-cols-1 max-[780px]:gap-8 max-[780px]:pt-[50px]",
      )}
    >
      <div>
        <Badge variant="eyebrow">{t("eyebrow")}</Badge>
        <h2>{t.rich("title", { br: () => <br /> })}</h2>
        <div>
          {steps.map((s, i) => (
            <button
              key={s}
              className="group block w-full border-t border-border py-[21px] text-start text-[21px] font-medium tracking-[-0.02em]"
              aria-pressed={i === step}
              onClick={() => setStep(i)}
            >
              <span className="me-[18px] text-sm text-muted-foreground group-aria-pressed:text-(--color-brand-purple)">
                0{i + 1}
              </span>
              {t(`steps.${s}.title`)}
              <p
                className="mt-[9px] ms-[35px] text-base font-normal tracking-[-0.02em]"
                hidden={i !== step}
              >
                {t(`steps.${s}.copy`)}
              </p>
            </button>
          ))}
        </div>
      </div>
      <div className="relative grid min-h-[490px] place-items-center rounded-[30px] bg-wash-soft p-[8%] max-[780px]:min-h-[400px] max-[560px]:p-[5%]">
        <div className="w-[min(100%,390px)] rounded-[21px] bg-popover p-7 text-start shadow-[0_16px_44px_rgb(22_24_55/.08)] dark:border dark:border-(--border-default) dark:shadow-[0_24px_60px_rgb(0_0_0/.4)] max-[560px]:p-5 *:animate-rise">
          <Preview key={step} step={step} />
        </div>
        <small className="absolute bottom-[6%] text-muted-foreground">
          {t("example", { agent: tAgents("growth-officer.name") })}
        </small>
      </div>
    </section>
  );
}
