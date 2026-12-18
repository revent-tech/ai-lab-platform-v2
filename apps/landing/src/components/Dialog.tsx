import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@repo/ui/components/dialog";
import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { steps } from "../data";
import { buttonRow } from "../lib/layout";
import { Svg } from "./Icon";
import { Preview } from "./Preview";

export type DialogState = { kind: "tour"; step: number } | null;

type Props = {
  content: DialogState;
  onChange: (content: DialogState) => void;
};

export function AppDialog({ content, onChange }: Props) {
  const tCommon = useTranslations("common");
  // Keep the last content mounted while the dialog animates closed.
  const [shown, setShown] = useState(content);
  if (content && content !== shown) setShown(content);

  return (
    <Dialog open={content !== null} onOpenChange={(open) => !open && onChange(null)}>
      <DialogContent closeLabel={tCommon("close")}>
        <div>{shown?.kind === "tour" && <TourStep step={shown.step} onChange={onChange} />}</div>
      </DialogContent>
    </Dialog>
  );
}

function TourStep({ step, onChange }: { step: number; onChange: Props["onChange"] }) {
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
