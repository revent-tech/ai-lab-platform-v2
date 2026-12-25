import { Field, FieldHint } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function Email() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="email">{t("Work email", "البريد الإلكتروني للعمل")}</Label>
      <Input
        id="email"
        type="email"
        dir="ltr"
        autoComplete="email"
        placeholder="name@example.com"
        aria-describedby="email-hint"
      />
      <FieldHint id="email-hint">
        {t("Use your company email.", "استخدم بريدك الإلكتروني للعمل.")}
      </FieldHint>
    </Field>
  );
}
