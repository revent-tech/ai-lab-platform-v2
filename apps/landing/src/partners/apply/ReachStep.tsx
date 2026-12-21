import { Input } from "@repo/ui/components/input";
import { NativeSelect } from "@repo/ui/components/native-select";
import { Textarea } from "@repo/ui/components/textarea";
import { FormField } from "@/components/form/FormField.tsx";
import { PhoneField } from "@/components/form/PhoneField.tsx";
import { interestKey, type Interest, type PartnerControl } from "./apply-data.ts";

/** Step two: who to contact, what they want and how they will bring clients. */
export function ReachStep({
  control,
  f,
  codes,
}: {
  control: PartnerControl;
  f: (key: string) => string;
  codes: readonly (readonly [string, string])[];
}) {
  return (
    <div className="grid gap-[17px]">
      <FormField control={control} name="contact" id="partner-contact" text={f("contactPerson")}>
        {(field) => <Input dir="auto" {...field} />}
      </FormField>
      <FormField control={control} name="email" id="partner-email" text={f("email")}>
        {(field) => <Input type="email" dir="ltr" {...field} />}
      </FormField>
      <PhoneField
        control={control}
        id="partner-phone"
        text={f("phone")}
        codeLabel={f("phoneCountryLabel")}
        codes={codes}
      />
      <FormField control={control} name="interest" id="partner-interest" text={f("interestedIn")}>
        {(field) => (
          <NativeSelect {...field}>
            {(Object.keys(interestKey) as Interest[]).map((key) => (
              <option key={key} value={key}>
                {f(interestKey[key])}
              </option>
            ))}
          </NativeSelect>
        )}
      </FormField>
      <FormField control={control} name="plan" id="partner-plan" text={f("plan")}>
        {(field) => <Textarea dir="auto" rows={3} placeholder={f("planPlaceholder")} {...field} />}
      </FormField>
    </div>
  );
}
