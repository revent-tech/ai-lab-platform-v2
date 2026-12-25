import { Field } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function ReadOnly() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="read-only">{t("Work email", "البريد الإلكتروني للعمل")}</Label>
      <Input id="read-only" type="email" dir="ltr" defaultValue="team@example.com" readOnly />
    </Field>
  );
}
