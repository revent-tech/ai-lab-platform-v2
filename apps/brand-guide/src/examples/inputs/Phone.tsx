import { Field, FieldHint } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { NativeSelect } from "@repo/ui/components/native-select";
import { useText } from "@/guide/locale.ts";

const CODES = ["971", "966", "965", "973", "974", "968", "91", "44", "1"];

export default function Phone() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="phone">{t("Phone number", "رقم الهاتف")}</Label>
      <div dir="ltr" className="grid grid-cols-[112px_1fr] gap-2.5">
        <NativeSelect aria-label={t("Calling code", "مفتاح الدولة")}>
          {CODES.map((code) => (
            <option key={code}>+{code}</option>
          ))}
        </NativeSelect>
        <Input id="phone" type="tel" placeholder="501234567" aria-describedby="phone-hint" />
      </div>
      <FieldHint id="phone-hint">
        {t("Leave out the country code.", "اكتب الرقم دون مفتاح الدولة.")}
      </FieldHint>
    </Field>
  );
}
