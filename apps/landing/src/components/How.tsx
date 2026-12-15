import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { useState } from "react";
import { steps } from "../data";
import { block, wrap } from "../lib/layout";
import { Preview } from "./Preview";

export function How() {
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
        <Badge variant="eyebrow">How it works</Badge>
        <h2>
          Four steps to
          <br />
          your first draft.
        </h2>
        <div>
          {steps.map((s, i) => (
            <button
              key={s.title}
              className="group block w-full border-t border-border py-[21px] text-left text-[21px] font-medium tracking-[-0.01em]"
              aria-pressed={i === step}
              onClick={() => setStep(i)}
            >
              <span className="mr-[18px] text-sm text-muted-foreground group-aria-pressed:text-(--color-brand-purple)">
                0{i + 1}
              </span>
              {s.title}
              <p
                className="mt-[9px] ml-[35px] text-base font-normal tracking-[-0.01em]"
                hidden={i !== step}
              >
                {s.copy}
              </p>
            </button>
          ))}
        </div>
      </div>
      <div className="relative grid min-h-[490px] place-items-center rounded-[30px] bg-wash-soft p-[8%] max-[780px]:min-h-[400px] max-[560px]:p-[5%]">
        <div className="w-[min(100%,390px)] rounded-[21px] bg-popover p-7 text-left shadow-[0_16px_44px_rgb(22_24_55/.08)] dark:border dark:border-(--border-default) dark:shadow-[0_24px_60px_rgb(0_0_0/.4)] max-[560px]:p-5 *:animate-rise">
          <Preview key={step} step={step} />
        </div>
        <small className="absolute bottom-[6%] text-muted-foreground">
          Interactive example · Growth Officer
        </small>
      </div>
    </section>
  );
}
