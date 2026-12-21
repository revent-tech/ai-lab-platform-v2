import { Badge } from "@repo/ui/components/badge";
import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";

/** The heading beside the form, and the way to talk to someone first. */
export function ApplyIntro() {
  const t = useTranslations("partnersApply");
  return (
    <div className="sticky top-[130px] max-[940px]:static">
      <Badge variant="eyebrow">{t("caption")}</Badge>
      <h2 className="mb-5">{t("title")}</h2>
      <p>{t("text")}</p>
      <a
        className="mt-6 flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
        href="#talk"
      >
        <PIcon name="chat" />
        {t("specialist")}
      </a>
    </div>
  );
}
