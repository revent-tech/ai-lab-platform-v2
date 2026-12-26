import { Field } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function Search() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="search">{t("Search agents", "البحث عن وكيل")}</Label>
      <Input id="search" type="search" placeholder={t("Search by name", "ابحث بالاسم")} />
    </Field>
  );
}
