import { Checkbox } from "@repo/ui/components/checkbox";
import { Field, FieldError } from "@repo/ui/components/field";
import { Label } from "@repo/ui/components/label";
import { useController } from "react-hook-form";
import type { PartnerControl } from "./apply-data.ts";

/** The tick that accepts the terms; its error clears as soon as it is ticked. */
export function AgreeField({ control, text }: { control: PartnerControl; text: string }) {
  const { field, fieldState } = useController({ control, name: "agree" });
  const error = fieldState.error?.message;
  return (
    <Field className="my-5">
      <Label className="flex gap-3">
        <Checkbox
          ref={field.ref}
          className="mt-[3px]"
          checked={field.value}
          onCheckedChange={(v) => {
            field.onChange(v === true);
            // Check it now, not only when focus next leaves the box.
            field.onBlur();
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "partner-agree-error" : undefined}
        />
        <span>{text}</span>
      </Label>
      <FieldError id="partner-agree-error">{error}</FieldError>
    </Field>
  );
}
