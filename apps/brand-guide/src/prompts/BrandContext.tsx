import { CopyButton } from "@/guide/CopyButton.tsx";
import { Section } from "@/guide/Section.tsx";

const CONTEXTS = [
  { tag: "brand", title: "For words", text: "Who we are, how we write and what each agent does." },
  { tag: "visual", title: "For pictures", text: "The look, for image and video models." },
] as const;

export function BrandContext({ brand }: { brand: Record<string, string> }) {
  return (
    <Section
      id="brand-context"
      title="Brand context"
      text="Paste this once into the project instructions of ChatGPT, Claude or Gemini, and every chat there starts out knowing the brand."
    >
      <div className="grid grid-cols-2 items-start gap-[18px] max-[840px]:grid-cols-1">
        {CONTEXTS.map(({ tag, title, text }) => (
          <article key={tag} className="min-w-0">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl">{title}</h3>
                <p className="text-muted-foreground">{text}</p>
              </div>
              <CopyButton text={brand[tag]!} what={`brand context ${title.toLowerCase()}`} />
            </div>
            <div
              role="region"
              tabIndex={0}
              aria-label={`Brand context ${title.toLowerCase()}`}
              className="h-[340px] overflow-auto rounded-[14px] bg-secondary p-5 text-[15px] leading-relaxed wrap-anywhere whitespace-pre-wrap outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {brand[tag]}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
