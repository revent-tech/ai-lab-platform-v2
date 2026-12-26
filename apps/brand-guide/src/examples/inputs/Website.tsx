import { Field } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function Website() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="website">{t("Website", "الموقع الإلكتروني")}</Label>
      <Input id="website" type="url" dir="ltr" placeholder="https://example.com" />
    </Field>
  );
}
