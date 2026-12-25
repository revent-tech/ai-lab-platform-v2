import { Alert } from "@repo/ui/components/alert";
import { CheckIcon } from "lucide-react";
import { useText } from "@/guide/locale.ts";

export default function ReviewNote() {
  const t = useText();
  return (
    <Alert variant="note">
      <CheckIcon className="size-5 shrink-0" />
      <div>
        <b className="font-semibold">{t("Ready for review", "جاهز للمراجعة")}</b>
        <p className="text-muted-foreground">
          {t("Check the draft before approving it.", "راجع المسودة قبل اعتمادها.")}
        </p>
      </div>
    </Alert>
  );
}
