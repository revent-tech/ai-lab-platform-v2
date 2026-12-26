import { Field } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { NativeSelect } from "@repo/ui/components/native-select";
import { Textarea } from "@repo/ui/components/textarea";
import { useId } from "react";
import type { Field as PromptFieldType } from "@/prompts/template.ts";

/** A choice is a list, "paste it here" a large box and anything else one line. */
export function PromptField({
  field: { label, options },
  value,
  onChange,
}: {
  field: PromptFieldType;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const [first = ""] = options;
  const props = {
    id,
    value,
    onChange: (event: { target: { value: string } }) => onChange(event.target.value),
  };
  return (
    <Field>
      <Label htmlFor={id}>{label}</Label>
      {options.length > 1 ? (
        <NativeSelect {...props} value={value || first}>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </NativeSelect>
      ) : first.startsWith("paste") ? (
        <Textarea {...props} dir="auto" rows={3} placeholder={first} />
      ) : (
        <Input {...props} dir="auto" placeholder={first} />
      )}
    </Field>
  );
}
