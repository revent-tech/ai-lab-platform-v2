import { Field, FieldHint } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { useText } from "@/guide/locale.ts";

export default function FileUpload() {
  const t = useText();
  return (
    <Field>
      <Label htmlFor="file">{t("Attach a brief", "أرفق موجزًا")}</Label>
      <Input id="file" type="file" accept=".pdf,.doc,.docx" aria-describedby="file-hint" />
      <FieldHint id="file-hint">
        {t("Optional. PDF, DOC or DOCX.", "اختياري. PDF أو DOC أو DOCX.")}
      </FieldHint>
    </Field>
  );
}
