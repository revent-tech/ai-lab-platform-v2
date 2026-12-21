import { Field, FieldError } from "@repo/ui/components/field";
import { Label } from "@repo/ui/components/label";
import type { ReactNode } from "react";

/**
 * Props that tie a control to its error text, for a screen reader and for the invalid style. The
 * error element is `${id}-error`.
 */
export const invalidProps = (id: string, error?: string) => ({
  id,
  "aria-invalid": error ? (true as const) : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

/** A label, a control and its error message, from @repo/ui's Field. */
export function FormField({
  id,
  text,
  optional,
  error,
  children,
}: {
  id: string;
  text: string;
  optional?: string;
  error?: string;
  children: ReactNode;
}) {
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
      {children}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </Field>
  );
}
