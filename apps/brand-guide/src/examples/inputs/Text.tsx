import { Field } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function Text() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="text">{t("Full name", "الاسم الكامل")}</Label>
      <Input id="text" autoComplete="name" placeholder={t("Samira Ali", "سميرة علي")} />
    </Field>
  );
}
