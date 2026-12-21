import { Field, FieldError } from "@repo/ui/components/field";
import { Input } from "@repo/ui/components/input";
import { Label } from "@repo/ui/components/label";
import { NativeSelect } from "@repo/ui/components/native-select";
import { useController, type Control, type FieldValues, type Path } from "react-hook-form";

/** A country-code select beside a phone-number input, with one error line for the number. */
export function PhoneField<T extends FieldValues>({
  control,
  id,
  text,
  codeLabel,
  codes,
}: {
  // oxlint-disable-next-line typescript/no-explicit-any
  control: Control<T, any, any>;
  id: string;
  text: string;
  codeLabel: string;
  codes: readonly (readonly [string, string])[];
}) {
  const code = useController({ control, name: "code" as Path<T> }).field;
  const { field, fieldState } = useController({ control, name: "phone" as Path<T> });
  const error = fieldState.error?.message;
  return (
    <Field>
      <Label htmlFor={id}>{text}</Label>
      <div dir="ltr" className="grid grid-cols-[36%_1fr] gap-2.5">
        <NativeSelect aria-label={codeLabel} {...code}>
          {codes.map(([value, name]) => (
            <option key={value} value={value}>
              {name}
            </option>
          ))}
        </NativeSelect>
        <Input
          type="tel"
          dir="ltr"
          inputMode="numeric"
          placeholder="501234567"
          {...field}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      </div>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </Field>
  );
}
