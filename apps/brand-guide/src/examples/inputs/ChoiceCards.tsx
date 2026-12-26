import { RadioCard, RadioGroup } from "@repo/ui/components/radio-group";
import { Building2Icon, UserIcon } from "lucide-react";
import { useText } from "@/guide/locale.ts";

export default function ChoiceCards() {
  const t = useText();
  return (
    <RadioGroup aria-label={t("Account type", "نوع الحساب")} defaultValue="company">
      <RadioCard value="company">
        <Building2Icon className="size-[18px]" />
        {t("Company", "شركة")}
      </RadioCard>
      <RadioCard value="person">
        <UserIcon className="size-[18px]" />
        {t("Individual", "فرد")}
      </RadioCard>
    </RadioGroup>
  );
}
