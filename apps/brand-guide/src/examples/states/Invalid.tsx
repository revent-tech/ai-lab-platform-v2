import { Field, FieldError } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function Invalid() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="error">{t("Work email", "البريد الإلكتروني للعمل")}</Label>
      <Input
        id="error"
        type="email"
        dir="ltr"
        defaultValue="samira@"
        aria-invalid
        aria-describedby="error-text"
      />
      <FieldError id="error-text">
        {t("Enter a complete email address.", "أدخل عنوان بريد إلكتروني كاملًا.")}
      </FieldError>
    </Field>
  );
}
