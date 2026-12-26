import { Button } from "@repo/ui/components/button";
import { Field, FieldError } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { PasswordInput } from "@repo/ui/components/password-input";
import { useToast } from "@repo/ui/components/toast";
import { useState, type FormEvent } from "react";
import { useText } from "@/guide/locale.ts";

export default function SignIn() {
  const t = useText();
  const toast = useToast();
  const [invalid, setInvalid] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ok = e.currentTarget.checkValidity();
    setInvalid(!ok);
    if (ok) toast(t("Both fields look right.", "الحقلان صحيحان."));
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-[18px]">
      <h3 className="text-[26px] leading-tight tracking-[-0.04em]">
        {t("Sign in", "تسجيل الدخول")}
      </h3>
      <Field>
        <Label htmlFor="sign-in-email">{t("Work email", "البريد الإلكتروني للعمل")}</Label>
        <Input
          id="sign-in-email"
          type="email"
          dir="ltr"
          required
          placeholder="name@example.com"
          aria-invalid={invalid || undefined}
          aria-describedby="sign-in-error"
        />
      </Field>
      <Field>
        <Label htmlFor="sign-in-password">{t("Password", "كلمة المرور")}</Label>
        <PasswordInput
          id="sign-in-password"
          required
          showLabel={t("Show", "إظهار")}
          hideLabel={t("Hide", "إخفاء")}
          aria-invalid={invalid || undefined}
          aria-describedby="sign-in-error"
        />
      </Field>
      <FieldError id="sign-in-error">
        {invalid && t("Enter your email and password.", "أدخل بريدك الإلكتروني وكلمة المرور.")}
      </FieldError>
      <Button type="submit">{t("Sign in", "تسجيل الدخول")}</Button>
    </form>
  );
}
