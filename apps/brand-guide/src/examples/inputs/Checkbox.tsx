import { Checkbox } from "@repo/ui/components/checkbox";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function CheckboxExample() {
  const t = useText();
  return (
    <div className="flex items-center gap-2.5">
      <Checkbox id="news" defaultChecked />
      <Label htmlFor="news" className="cursor-pointer text-base font-normal">
        {t("Send me product news", "أرسل لي أخبار المنتج")}
      </Label>
    </div>
  );
}
