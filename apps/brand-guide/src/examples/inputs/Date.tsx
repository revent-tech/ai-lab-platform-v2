import { Field } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function Date() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="date">{t("Preferred date", "التاريخ المفضل")}</Label>
      <Input id="date" type="date" />
    </Field>
  );
}
