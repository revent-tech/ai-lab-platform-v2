import logoDark from "@kit/Identity/revent-lab-logo-dark.svg";
import logo from "@kit/Identity/revent-lab-logo.svg";
import mark from "@kit/Identity/revent-mark.svg";
import { Rules } from "@/foundations/Rules.tsx";
import { Section } from "@/guide/Section.tsx";

const RULES = [
  [
    "Clear space",
    "Leave 30% of the logo's height free on every side. A logo 60 px tall needs 18 px.",
  ],
  [
    "Smallest size",
    "Keep the lockup at least 132 px wide. Below that, use the mark alone at 24 px or more.",
  ],
  [
    "Leave it as drawn",
    "Scale it in proportion. Never recolor, mirror or rotate it, in Arabic layouts too.",
  ],
] as const;

export function Identity() {
  return (
    <Section
      id="identity"
      title="Logo"
      text="One lockup in two versions: dark lettering for light surfaces, light lettering for dark ones."
    >
      <div className="grid grid-cols-[1fr_1fr_auto] gap-[18px] max-[740px]:grid-cols-1">
        {/* Each plate keeps its own surface, whatever the page's theme. */}
        <div
          data-theme="light"
          className="grid h-48 place-items-center rounded-[22px] border border-border bg-(--surface-card)"
        >
          <img src={logo} alt="Lockup for light surfaces" className="w-[min(280px,70%)]" />
        </div>
        <div
          data-theme="dark"
          className="grid h-48 place-items-center rounded-[22px] bg-(--color-navy-900)"
        >
          <img src={logoDark} alt="Lockup for dark surfaces" className="w-[min(280px,70%)]" />
        </div>
        <div className="grid h-48 w-48 place-items-center rounded-[22px] border border-border max-[740px]:w-full">
          <img src={mark} alt="Mark on its own" className="w-[72px]" />
        </div>
      </div>
      <Rules rules={RULES} />
    </Section>
  );
}
