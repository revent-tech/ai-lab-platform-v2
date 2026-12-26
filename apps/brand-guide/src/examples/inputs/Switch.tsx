import { Label } from "@repo/ui/components/label";
import { Switch } from "@repo/ui/components/switch";
import { useText } from "@/guide/locale.ts";

export default function SwitchExample() {
  const t = useText();
  return (
    <div className="flex items-center gap-2.5">
      <Switch id="notifications" defaultChecked />
      <Label htmlFor="notifications" className="cursor-pointer text-base font-normal">
        {t("Email notifications", "إشعارات البريد الإلكتروني")}
      </Label>
    </div>
  );
}
