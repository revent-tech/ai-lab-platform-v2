import { Button } from "@repo/ui/components/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@repo/ui/components/tooltip";
import { InfoIcon } from "lucide-react";
import { useText } from "@/guide/locale.ts";

export default function TooltipExample() {
  const t = useText();
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button size="sm" variant="outline">
          {t("Paid seats", "المقاعد المدفوعة")}
          <InfoIcon className="size-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        {t(
          "The number of team members covered by this plan.",
          "عدد أعضاء الفريق المشمولين في هذه الخطة.",
        )}
      </TooltipContent>
    </Tooltip>
  );
}
