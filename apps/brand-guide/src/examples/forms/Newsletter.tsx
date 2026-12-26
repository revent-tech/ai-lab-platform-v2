import { Button } from "@repo/ui/components/button";
import { Checkbox } from "@repo/ui/components/checkbox";
import { Field, FieldHint } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useToast } from "@repo/ui/components/toast";
import { useText } from "@/guide/locale.ts";

export default function Newsletter() {
  const t = useText();
  const toast = useToast();
  return (
    <form
      className="grid gap-[18px]"
      onSubmit={(e) => {
        e.preventDefault();
        toast(t("The form is complete.", "النموذج مكتمل."));
      }}
    >
      <h3 className="text-[26px] leading-tight tracking-[-0.04em]">
        {t("Newsletter", "النشرة البريدية")}
      </h3>
      <Field>
        <Label htmlFor="newsletter-email">{t("Work email", "البريد الإلكتروني للعمل")}</Label>
        <Input
          id="newsletter-email"
          type="email"
          dir="ltr"
          required
          placeholder="name@example.com"
          aria-describedby="newsletter-hint"
        />
        <FieldHint id="newsletter-hint">{t("One email a month.", "رسالة واحدة كل شهر.")}</FieldHint>
      </Field>
      <div className="flex items-center gap-2.5">
        <Checkbox id="newsletter-arabic" />
        <Label htmlFor="newsletter-arabic" className="cursor-pointer text-base font-normal">
          {t("Send it in Arabic", "أرسلها بالعربية")}
        </Label>
      </div>
      <Button type="submit">{t("Subscribe", "اشترك")}</Button>
    </form>
  );
}
