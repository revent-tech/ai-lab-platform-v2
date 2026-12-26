import { Field } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function Number() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="number">{t("Team size", "عدد أفراد الفريق")}</Label>
      <Input id="number" type="number" min={1} max={5000} placeholder="10" />
    </Field>
  );
}
