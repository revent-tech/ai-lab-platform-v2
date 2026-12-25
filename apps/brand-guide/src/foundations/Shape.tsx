import tokens from "@kit/Source/brand-tokens.json";
import { Section } from "@/guide/Section.tsx";

/** The corner each kind of element uses, as set in the components. */
const RADII = [
  ["rounded-[11px]", "11 px", "Fields, menu items"],
  ["rounded-2xl", "16 px", "Alerts, artwork plates"],
  ["rounded-[22px]", "22 px", "Cards and panels"],
  ["rounded-full", "Full", "Buttons, badges"],
] as const;

export function Shape() {
  return (
    <Section
      id="shape"
      title="Shape and space"
      text="Corners grow with the element: small on a field, wide on a card, fully round on anything you press."
    >
      <div className="grid grid-cols-4 gap-[18px] max-[740px]:grid-cols-2">
        {RADII.map(([className, size, use]) => (
          <div key={size}>
            <div className={`h-24 border border-input bg-card ${className}`} />
            <b className="mt-3 block text-sm font-semibold">{size}</b>
            <span className="text-[13px] text-muted-foreground">{use}</span>
          </div>
        ))}
      </div>
      <h3 className="mt-12 mb-5 text-2xl tracking-[-0.035em]">Spacing steps</h3>
      <div className="flex flex-wrap items-end gap-6">
        {tokens.space.map((size) => (
          <div key={size} className="grid justify-items-center gap-2 text-[13px]">
            <span className="block rounded-[3px] bg-brand" style={{ width: size, height: size }} />
            {size}
          </div>
        ))}
      </div>
    </Section>
  );
}
