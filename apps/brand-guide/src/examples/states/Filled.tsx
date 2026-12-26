import { Field } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function Filled() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="filled">{t("Work email", "البريد الإلكتروني للعمل")}</Label>
      <Input id="filled" type="email" dir="ltr" defaultValue="samira@example.com" />
    </Field>
  );
}
