import { Button } from "@repo/ui/components/button";
import { useEffect, useRef } from "react";
import { useTranslations } from "use-intl";
import { CONTACT_CALL_URL, CONTACT_EMAIL, CONTACT_WHATSAPP } from "@/contact.ts";
import { PIcon } from "@/components/marketing/icons.tsx";

/**
 * What a form shows once the app has stored the submission: who it came from, where the reply
 * goes, and three ways to move things along (a calendar slot, WhatsApp, email) so the visitor is
 * not left waiting. `text` is the form's own next-step sentence. It repeats what was typed, so
 * `ph-no-capture` keeps it out of session recordings.
 */
export function SubmitSuccess({
  name,
  email,
  title,
  text,
}: {
  name: string;
  email: string;
  /** The heading, already translated; the shared one when left out. */
  title?: string;
  text: string;
}) {
  const t = useTranslations("formsApi.success");
  const heading = useRef<HTMLHeadingElement>(null);

  // Replace the form with this panel, so a keyboard or screen reader user lands on the result.
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
  }, []);

  return (
    <div className="ph-no-capture rounded-[18px] border border-border bg-secondary p-[clamp(20px,2.4vw,30px)]">
      <span className="grid size-10 place-items-center rounded-full bg-[color-mix(in_srgb,var(--status-success)_16%,transparent)] text-(--status-success)">
        <PIcon name="check" className="size-[18px]" />
      </span>
      <h3
        ref={heading}
        tabIndex={-1}
        className="mt-4 text-[22px] leading-[1.3] outline-none [overflow-wrap:anywhere]"
      >
        {title ?? t("title", { name })}
      </h3>
      <p className="mt-2.5 text-[15px] leading-[1.6]">{text}</p>
      <p className="mt-2 text-sm text-muted-foreground">
        {t("replyTo")} <bdi dir="ltr">{email}</bdi>
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
        <Button asChild size="sm">
          <a href={CONTACT_CALL_URL} target="_blank" rel="noopener">
            <PIcon name="calendar" className="size-4" />
            {t("book")}
          </a>
        </Button>
        <Button asChild size="sm" variant="outline">
          <a href={CONTACT_WHATSAPP} target="_blank" rel="noopener">
            <PIcon name="chat" className="size-4" />
            {t("whatsapp")}
          </a>
        </Button>
        <a
          className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-brand hover:underline hover:underline-offset-4"
          href={`mailto:${CONTACT_EMAIL}`}
        >
          <PIcon name="mail" className="size-4" />
          <bdi dir="ltr">{CONTACT_EMAIL}</bdi>
        </a>
      </div>
    </div>
  );
}
