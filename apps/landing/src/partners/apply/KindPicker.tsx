import { RadioCard, RadioGroup } from "@repo/ui/components/radio-group";
import { useController } from "react-hook-form";
import { PIcon } from "@/components/marketing/icons.tsx";
import type { Kind, PartnerControl } from "./apply-data.ts";

/** Whether the applicant is an individual or a company. */
export function KindPicker({
  control,
  label,
  f,
  onKindChange,
}: {
  control: PartnerControl;
  label: string;
  f: (key: string) => string;
  onKindChange?: (kind: Kind) => void;
}) {
  const { field } = useController({ control, name: "kind" });
  return (
    <RadioGroup
      className="mb-[22px]"
      aria-label={label}
      value={field.value}
      onValueChange={(v) => {
        field.onChange(v as Kind);
        onKindChange?.(v as Kind);
      }}
    >
      {(
        [
          ["individual", "user", f("kindIndividual")],
          ["company", "company", f("kindCompany")],
        ] as const
      ).map(([value, icon, text]) => (
        <RadioCard key={value} value={value} className="max-[740px]:gap-1.5 max-[740px]:text-sm">
          <PIcon name={icon} />
          {text}
        </RadioCard>
      ))}
    </RadioGroup>
  );
}
