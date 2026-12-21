import { cn } from "@repo/ui/lib/utils";
import { useLocale } from "use-intl";
import { localePath } from "@/i18n/index.ts";

/** What happens to the details, with a link to the privacy policy. */
export function PrivacyNote({
  text,
  linkText,
  className,
}: {
  text: string;
  linkText: string;
  className?: string;
}) {
  const locale = useLocale() as "en" | "ar";
  return (
    <p className={cn("leading-[1.6]", className)}>
      {text}{" "}
      <a
        className="text-brand underline underline-offset-[3px]"
        href={localePath(locale, "/privacy")}
      >
        {linkText}
      </a>
    </p>
  );
}
