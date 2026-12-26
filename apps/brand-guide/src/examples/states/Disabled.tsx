import { Field } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function Disabled() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="disabled">{t("Work email", "البريد الإلكتروني للعمل")}</Label>
      <Input id="disabled" type="email" dir="ltr" placeholder="name@example.com" disabled />
    </Field>
  );
}
