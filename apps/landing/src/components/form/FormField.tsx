import { Field, FieldError } from "@repo/ui/components/field";
import { Label } from "@repo/ui/components/label";
import type { ReactNode, Ref } from "react";
import { useController, type Control, type FieldValues, type Path } from "react-hook-form";

/** What a control needs: the field's own props, plus what ties it to its error text. */
export type ControlProps = {
  ref: Ref<never>;
  id: string;
  name: string;
  value: never;
  onChange: (...event: never[]) => void;
  onBlur: () => void;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
};

/** A label, a control and its error message, wired to the form by `useController`. */
export function FormField<T extends FieldValues>({
  control,
  name,
  id,
  text,
  optional,
  children,
}: {
  // oxlint-disable-next-line typescript/no-explicit-any
  control: Control<T, any, any>;
  name: Path<T>;
  id: string;
  text: string;
  optional?: string;
  children: (props: ControlProps) => ReactNode;
}) {
  const { field, fieldState } = useController({ control, name });
  const error = fieldState.error?.message;
  return (
    <Field>
      <Label htmlFor={id}>
        <span>
          {text}
          {optional && (
            <small className="ms-[5px] text-[13px] font-normal text-muted-foreground">
              {optional}
            </small>
          )}
        </span>
      </Label>
      {children({
        ...field,
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? `${id}-error` : undefined,
      } as ControlProps)}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </Field>
  );
}
