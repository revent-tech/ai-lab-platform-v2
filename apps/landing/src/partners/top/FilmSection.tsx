import { Badge } from "@repo/ui/components/badge";
import { useTranslations } from "use-intl";
import { CONTACT_CALL_URL } from "@/contact.ts";
import { FilmCover } from "@/components/marketing/FilmCover.tsx";
import { PIcon } from "@/components/marketing/icons.tsx";
import { split } from "@/lib/layout.ts";
import { Section } from "./Section.tsx";

export function FilmSection({ onWatch }: { onWatch: () => void }) {
  const t = useTranslations("partners");
  return (
    <Section id="film" className={split}>
      <div>
        <Badge variant="eyebrow">{t("film.caption")}</Badge>
        <h2 className="mb-5">{t("film.title")}</h2>
        <p>{t("film.text")}</p>
        <a
          className="mt-6 flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
          href={CONTACT_CALL_URL}
          target="_blank"
          rel="noopener"
        >
          {t("film.book")}
          <PIcon name="up" />
        </a>
      </div>
      <FilmCover ns="partners.film" onWatch={onWatch} />
    </Section>
  );
}
