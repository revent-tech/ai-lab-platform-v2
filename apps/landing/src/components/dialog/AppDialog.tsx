import { Dialog, DialogContent } from "@repo/ui/components/dialog";
import { useState } from "react";
import { useTranslations } from "use-intl";
import { TourStep } from "./TourStep.tsx";
import type { DialogState } from "./types.ts";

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
