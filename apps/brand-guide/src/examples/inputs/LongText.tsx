import { Field, FieldHint } from "@repo/ui/components/field";
import { Label } from "@repo/ui/components/label";
import { Textarea } from "@repo/ui/components/textarea";
import { useState } from "react";
import { useText } from "@/guide/locale.ts";

const MAX = 300;

export default function LongText() {
  const t = useText();
  const [value, setValue] = useState("");
  return (
    <Field>
      <Label htmlFor="workflow">
        {t("What would you like to automate?", "ما المهمة التي تريد أتمتتها؟")}
      </Label>
      <Textarea
        id="workflow"
        maxLength={MAX}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={t("Describe your workflow", "صف سير العمل")}
        aria-describedby="workflow-hint"
      />
      <FieldHint id="workflow-hint">
        {t("Optional", "اختياري")} · <bdi>{`${value.length} / ${MAX}`}</bdi>
      </FieldHint>
    </Field>
  );
}
