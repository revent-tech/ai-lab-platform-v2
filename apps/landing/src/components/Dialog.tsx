import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@repo/ui/components/dialog";
import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@repo/ui/lib/utils";
import { APP_URL, agents, steps, tones } from "../data";
import { buttonRow } from "../lib/layout";
import { Svg } from "./Icon";
import { Preview } from "./Preview";

export type DialogState = { kind: "agent"; index: number } | { kind: "tour"; step: number } | null;

type Props = {
  content: DialogState;
  onChange: (content: DialogState) => void;
};

export function AppDialog({ content, onChange }: Props) {
  // Keep the last content mounted while the dialog animates closed.
  const [shown, setShown] = useState(content);
  if (content && content !== shown) setShown(content);

  return (
    <Dialog open={content !== null} onOpenChange={(open) => !open && onChange(null)}>
      <DialogContent>
        <div>
          {shown?.kind === "agent" && <AgentDetails index={shown.index} />}
          {shown?.kind === "tour" && <TourStep step={shown.step} onChange={onChange} />}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function AgentDetails({ index }: { index: number }) {
  const a = agents[index];
  if (!a) return null;
  return (
    <>
      <div
        className="relative mb-5 grid place-items-center rounded-[30px] border border-transparent p-5 bg-[color-mix(in_srgb,var(--tone)_24%,white)] dark:border-[color-mix(in_srgb,var(--tone)_36%,var(--background))] dark:bg-[radial-gradient(ellipse_at_50%_58%,color-mix(in_srgb,var(--tone)_27%,var(--background)),color-mix(in_srgb,var(--tone)_10%,var(--background)))]"
        style={{ "--tone": tones[a.art] } as CSSProperties}
      >
        <img className="w-[175px]" draggable="false" alt="" src={`/media/${a.art}.webp`} />
      </div>
      <Badge variant="eyebrow">{a.department}</Badge>
      <DialogTitle asChild>
        <h3>{a.name}</h3>
      </DialogTitle>
      <DialogDescription className="mt-3.5 mb-[22px]">{a.description}</DialogDescription>
      <Button asChild>
        <a href={`${APP_URL}/agents/${a.slug}`}>
          Explore {a.name} <Svg name="up" />
        </a>
      </Button>
    </>
  );
}

function TourStep({ step, onChange }: { step: number; onChange: Props["onChange"] }) {
  const forwardRef = useRef<HTMLButtonElement>(null);
  const current = steps[step];

  useEffect(() => {
    forwardRef.current?.focus();
  }, [step]);

  if (!current) return null;
  return (
    <>
      <Badge variant="eyebrow">Product tour · {step + 1} of 4</Badge>
      <DialogTitle asChild>
        <h3>{current.title}</h3>
      </DialogTitle>
      <DialogDescription className="mt-3.5 mb-[22px]">{current.copy}</DialogDescription>
      <div className="mx-auto my-[25px] w-full rounded-[21px] bg-popover p-7 text-left shadow-[0_16px_44px_rgb(22_24_55/.08)] dark:border dark:border-(--border-default) max-[560px]:p-5">
        <Preview key={step} step={step} />
      </div>
      <div className={cn(buttonRow, "justify-between")}>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onChange(step ? { kind: "tour", step: step - 1 } : null)}
        >
          {step ? "Back" : "Exit tour"}
        </Button>
        <Button
          ref={forwardRef}
          size="sm"
          onClick={() => onChange(step === 3 ? null : { kind: "tour", step: step + 1 })}
        >
          {step === 3 ? "Finish tour" : "Next"}
          <Svg name="right" />
        </Button>
      </div>
    </>
  );
}
