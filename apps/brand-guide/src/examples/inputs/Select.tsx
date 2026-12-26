import { Field } from "@repo/ui/components/field";
import { Label } from "@repo/ui/components/label";
import { NativeSelect } from "@repo/ui/components/native-select";
import { useText } from "@/guide/locale.ts";

export default function Select() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="department">{t("Department", "القسم")}</Label>
      <NativeSelect id="department" defaultValue="">
        <option value="">{t("Choose a department", "اختر القسم")}</option>
        <option value="marketing">{t("Marketing", "التسويق")}</option>
        <option value="sales">{t("Sales", "المبيعات")}</option>
        <option value="operations">{t("Operations", "العمليات")}</option>
      </NativeSelect>
    </Field>
  );
}
