import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { DialogDescription, DialogTitle } from "@repo/ui/components/dialog";
import { useEffect, useRef } from "react";
import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { steps } from "@/data.ts";
import { buttonRow } from "@/lib/layout.ts";
import { Svg } from "../icon/Svg.tsx";
import { Preview } from "../preview/Preview.tsx";
import type { DialogState } from "./types.ts";

export function TourStep({
  step,
  onChange,
}: {
  step: number;
  onChange: (content: DialogState) => void;
}) {
  const t = useTranslations("dialog");
  const tHow = useTranslations("how");
  const forwardRef = useRef<HTMLButtonElement>(null);
  const current = steps[step];
  const last = steps.length - 1;

  useEffect(() => {
    forwardRef.current?.focus();
  }, [step]);

  if (!current) return null;
  return (
    <>
      <Badge variant="eyebrow">
        {t("tourStep", { step: String(step + 1), total: String(steps.length) })}
      </Badge>
      <DialogTitle asChild>
        <h3>{tHow(`steps.${current}.title`)}</h3>
      </DialogTitle>
      <DialogDescription className="mt-3.5 mb-[22px]">
        {tHow(`steps.${current}.copy`)}
      </DialogDescription>
      <div className="mx-auto my-[25px] w-full rounded-[21px] bg-popover p-7 text-start shadow-[0_16px_44px_rgb(22_24_55/.08)] dark:border dark:border-(--border-default) max-[560px]:p-5">
        <Preview key={step} step={step} />
      </div>
      <div className={cn(buttonRow, "justify-between")}>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onChange(step ? { kind: "tour", step: step - 1 } : null)}
        >
          {step ? t("back") : t("exit")}
        </Button>
        <Button
          ref={forwardRef}
          size="sm"
          onClick={() => onChange(step === last ? null : { kind: "tour", step: step + 1 })}
        >
          {step === last ? t("finish") : t("next")}
          <Svg name="right" />
        </Button>
      </div>
    </>
  );
}
