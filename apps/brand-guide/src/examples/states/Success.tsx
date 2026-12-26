import { Field, FieldHint } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function Success() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="success">{t("Work email", "البريد الإلكتروني للعمل")}</Label>
      <Input
        id="success"
        type="email"
        dir="ltr"
        defaultValue="samira@example.com"
        aria-describedby="success-text"
      />
      <FieldHint id="success-text" tone="success">
        {t("This address can be used.", "يمكن استخدام هذا العنوان.")}
      </FieldHint>
    </Field>
  );
}
