import { Badge } from "@repo/ui/components/badge";
import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";

/** The heading and the three things that happen once the brief is in. */
export function BuildIntro() {
  const t = useTranslations("customAgentsBuild");
  return (
    <div>
      <Badge variant="eyebrow">{t("caption")}</Badge>
      <h2 className="mb-5">{t("title")}</h2>
      <p>{t("text")}</p>
      <ol className="mt-[30px] flex flex-col gap-[22px]">
        {[0, 1, 2].map((i) => (
          <li key={i} className="flex items-baseline gap-4">
            <span className="text-sm font-medium text-brand">{`0${i + 1}`}</span>
            <div className="text-base">{t(`steps.${i}`)}</div>
          </li>
        ))}
      </ol>
      <a
        className="mt-[25px] flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
        href="#talk"
      >
        <PIcon name="chat" />
        {t("direct")}
        <PIcon name="right" />
      </a>
    </div>
  );
}
