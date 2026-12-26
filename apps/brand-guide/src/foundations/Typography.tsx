import { Rules } from "@/foundations/Rules.tsx";
import { Section } from "@/guide/Section.tsx";

const RULES = [
  [
    "Hierarchy",
    "Manrope at weight 650 for headlines, DM Sans for everything else. Weight and size do the work, not color.",
  ],
  [
    "Arabic",
    "Align to the right, keep letter-spacing at zero and line height at 1.55 or more. Latin names stay in the Latin faces.",
  ],
  [
    "Other faces",
    "Roboto is for corporate documents and Inter for video captions. Neither is used on screen here.",
  ],
] as const;

export function Typography() {
  return (
    <Section
      id="typography"
      title="Type"
      text="Three families, one job each. All three ship with the kit and are open source."
    >
      <div className="grid gap-9">
        <div>
          <p className="mb-2 text-sm text-muted-foreground">Manrope, headlines</p>
          <p className="font-heading text-[clamp(38px,6vw,72px)] leading-[1.08] font-[650] tracking-[-0.05em]">
            AI drafts. You decide.
          </p>
        </div>
        <div className="border-t border-border pt-6">
          <p className="mb-2 text-sm text-muted-foreground">DM Sans, body and interface</p>
          <p className="max-w-[44ch] text-[clamp(20px,2.2vw,27px)] leading-[1.42]">
            Review the work before anything gets published or paid for.
          </p>
        </div>
        <div className="border-t border-border pt-6">
          <p className="mb-2 text-sm text-muted-foreground">IBM Plex Sans Arabic, Arabic text</p>
          <p lang="ar" dir="rtl" className="text-[clamp(28px,3.4vw,42px)] font-semibold">
            راجع المسودة قبل النشر.
          </p>
        </div>
      </div>
      <Rules rules={RULES} />
    </Section>
  );
}
