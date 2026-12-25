import { CopyButton } from "@/guide/CopyButton.tsx";
import { Section } from "@/guide/Section.tsx";
import { copyBank } from "@/marketing/copy-bank.ts";

export function CopyBank() {
  return (
    <Section
      id="copy"
      title="Copy bank"
      text="Starting points from the kit, not approved copy. The Arabic needs a local writer's review. For new copy, use the copy prompts."
    >
      <div className="columns-2 gap-[18px] max-[840px]:columns-1">
        {copyBank.map(({ title, text, arabic }) => (
          <article
            key={title}
            className="mb-[18px] break-inside-avoid rounded-[22px] border border-border p-6 dark:bg-card"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-base">{title}</h3>
              <CopyButton text={text} what={title} />
            </div>
            <p
              lang={arabic ? "ar" : "en"}
              dir={arabic ? "rtl" : "ltr"}
              className="wrap-anywhere whitespace-pre-line text-muted-foreground"
            >
              {text}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
