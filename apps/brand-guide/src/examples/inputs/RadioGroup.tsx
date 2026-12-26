import { Label } from "@repo/ui/components/label";
import { RadioGroup, RadioGroupItem } from "@repo/ui/components/radio-group";
import { useText } from "@/guide/locale.ts";

export default function RadioGroupExample() {
  const t = useText();
  return (
    <div className="grid gap-2">
      <Label id="language" asChild>
        <span>{t("Preferred language", "اللغة المفضلة")}</span>
      </Label>
      <RadioGroup aria-labelledby="language" defaultValue="en" className="gap-6">
        <div className="flex items-center gap-2.5">
          <RadioGroupItem id="language-en" value="en" />
          <Label htmlFor="language-en" className="cursor-pointer text-base font-normal">
            English
          </Label>
        </div>
        <div className="flex items-center gap-2.5">
          <RadioGroupItem id="language-ar" value="ar" />
          <Label htmlFor="language-ar" lang="ar" className="cursor-pointer text-base font-normal">
            العربية
          </Label>
        </div>
      </RadioGroup>
    </div>
  );
}
