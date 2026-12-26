import { Field } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function Empty() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="empty">{t("Work email", "البريد الإلكتروني للعمل")}</Label>
      <Input id="empty" type="email" dir="ltr" placeholder="name@example.com" />
    </Field>
  );
}
