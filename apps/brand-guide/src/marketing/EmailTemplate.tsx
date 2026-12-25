import hero from "@kit/Campaigns/Web/08-Email.jpg";
import template from "@kit/Marketing/Email template.html?raw";
import { CopyButton } from "@/guide/CopyButton.tsx";
import { EmailSignature } from "@/marketing/EmailSignature.tsx";
import { Section } from "@/guide/Section.tsx";

/** The template points at the kit's folder; the preview needs the file this app serves. */
const preview = template.replace("../Campaigns/08-Email.png", new URL(hero, document.baseURI).href);

export function EmailTemplate() {
  return (
    <Section
      id="email"
      title="Email"
      text="An inline-styled template that mail clients can read. Host the header image first and put its address in the HTML; the copied code still points at the kit's file."
    >
      <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] items-start gap-9 max-[840px]:grid-cols-1">
        <div>
          <iframe
            srcDoc={preview}
            title="Email template"
            // No scripts, but the same origin, or the browser refuses the header image.
            sandbox="allow-same-origin"
            className="h-[640px] w-full rounded-[22px] border border-border"
          />
          <CopyButton text={template} label="Copy HTML" what="email template" className="mt-4" />
        </div>
        <EmailSignature />
      </div>
    </Section>
  );
}
