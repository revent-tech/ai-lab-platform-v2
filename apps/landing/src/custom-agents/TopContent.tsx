import { useState } from "react";
import { useTranslations } from "use-intl";
import { Badge } from "@repo/ui/components/badge";
import { FilmCover } from "@/components/marketing/FilmCover.tsx";
import { PIcon } from "@/components/marketing/icons.tsx";
import { Overview } from "@/components/marketing/Overview.tsx";
import { CONTACT_CALL_URL } from "@/contact.ts";
import { anchor, block, split, wrap } from "@/lib/layout.ts";
import { cn } from "@repo/ui/lib/utils";
import { Hero } from "./hero/Hero.tsx";
import { Impact } from "./Impact.tsx";
import { Logos } from "./Logos.tsx";
import { Previews } from "./Previews.tsx";
import { Quiz } from "./quiz/Quiz.tsx";

/** Hero, logos, quick check, industry proposals, results and the film. */
export function TopContent() {
  const t = useTranslations("customAgents.film");
  const [playing, setPlaying] = useState(false);
  const watch = () => setPlaying(true);
  return (
    <>
      <Hero onWatch={watch} />
      <Logos />
      <Quiz />
      <Previews />
      <Impact />
      <section id="film" className={cn(wrap, block, anchor, split)}>
        <div>
          <Badge variant="eyebrow">{t("caption")}</Badge>
          <h2 className="mb-5">{t("title")}</h2>
          <p>{t("text")}</p>
          <a
            className="mt-6 flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
            href={CONTACT_CALL_URL}
            target="_blank"
            rel="noopener"
          >
            {t("book")}
            <PIcon name="up" />
          </a>
        </div>
        <FilmCover ns="customAgents.film" onWatch={watch} />
      </section>
      <Overview ns="customAgents.film" open={playing} onOpenChange={setPlaying} />
    </>
  );
}
