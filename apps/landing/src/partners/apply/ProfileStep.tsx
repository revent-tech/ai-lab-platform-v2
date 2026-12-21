import { Input } from "@repo/ui/components/input";
import { NativeSelect } from "@repo/ui/components/native-select";
import { useController, useWatch } from "react-hook-form";
import { FormField } from "@/components/form/FormField.tsx";
import type { PartnerControl } from "./apply-data.ts";
import { KindPicker } from "./KindPicker.tsx";

/** Step one: who is applying, and where they operate. */
export function ProfileStep({
  control,
  label,
  f,
  countries,
}: {
  control: PartnerControl;
  label: string;
  f: (key: string) => string;
  countries: readonly (readonly [string, string])[];
}) {
  const company = useWatch({ control, name: "kind" }) === "company";
  const registration = useController({ control, name: "registration" }).field;
  return (
    <>
      <KindPicker
        control={control}
        label={label}
        f={f}
        // The registration number is only asked of companies, so it does not outlive the choice.
        onKindChange={(kind) => kind !== "company" && registration.onChange("")}
      />
      <div className="grid gap-[17px]">
        <FormField
          control={control}
          name="name"
          id="partner-name"
          text={company ? f("companyName") : f("fullName")}
        >
          {(field) => <Input dir="auto" {...field} />}
        </FormField>
        {company && (
          <FormField
            control={control}
            name="registration"
            id="partner-registration"
            text={f("registrationNumber")}
          >
            {(field) => <Input dir="auto" {...field} />}
          </FormField>
        )}
        <FormField control={control} name="country" id="partner-country" text={f("country")}>
          {(field) => (
            <NativeSelect {...field}>
              <option value="">{f("countryEmpty")}</option>
              {countries.map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </NativeSelect>
          )}
        </FormField>
        <FormField
          control={control}
          name="website"
          id="partner-website"
          text={f("website")}
          optional={f("optional")}
        >
          {(field) => <Input type="url" dir="ltr" placeholder="https://" {...field} />}
        </FormField>
      </div>
    </>
  );
}
