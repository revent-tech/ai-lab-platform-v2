import { Field } from "@repo/ui/components/field";
import { Label } from "@repo/ui/components/label";
import { PasswordInput } from "@repo/ui/components/password-input";
import { useText } from "@/guide/locale.ts";

export default function Password() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="password">{t("Password", "كلمة المرور")}</Label>
      <PasswordInput
        id="password"
        placeholder={t("Enter your password", "أدخل كلمة المرور")}
        showLabel={t("Show", "إظهار")}
        hideLabel={t("Hide", "إخفاء")}
      />
    </Field>
  );
}
