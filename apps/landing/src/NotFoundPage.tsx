import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useLocale, useTranslations } from "use-intl";
import { Header } from "./components/Header";
import { Footer } from "./components/Sections";
import { localePath } from "./i18n";
import { gradientText, wrap } from "./lib/layout";

/** Agent art that floats around the 404, with each one's place and timing. */
const floaters = [
  { art: 0, className: "start-[4%] top-[8%] w-[clamp(90px,14vw,190px)]", delay: "0s" },
  { art: 2, className: "end-[5%] top-[14%] w-[clamp(80px,12vw,160px)]", delay: "-1.7s" },
  { art: 5, className: "start-[12%] bottom-[6%] w-[clamp(70px,10vw,140px)]", delay: "-3.1s" },
  { art: 4, className: "end-[10%] bottom-[4%] w-[clamp(90px,13vw,180px)]", delay: "-2.3s" },
] as const;

/** Shown for any address that is not a page. Served as /404.html and /ar/404.html. */
export function NotFoundPage() {
  const t = useTranslations("notFound");
  const locale = useLocale();
  return (
    <>
      <Header />
      <main className="relative isolate overflow-hidden">
        {floaters.map((f) => (
          <img
            key={f.art}
            className={cn(
              "pointer-events-none absolute -z-10 animate-float opacity-90 drop-shadow-[0_13px_7px_rgb(22_24_55/.11)] max-[560px]:opacity-50",
              f.className,
            )}
            style={{ animationDelay: f.delay }}
            src={`/media/${f.art}-320.webp`}
            alt=""
            width="320"
            height="320"
            draggable="false"
          />
        ))}
        <section className={cn(wrap, "grid min-h-[calc(100svh-160px)] place-items-center py-20")}>
          <div className="text-center">
            <Badge className="mx-auto">{t("eyebrow")}</Badge>
            <p
              className={cn(
                gradientText,
                "mt-6 text-[clamp(110px,20vw,260px)] leading-[.9] font-medium tracking-[-0.06em]",
              )}
              aria-hidden="true"
            >
              {t("code")}
            </p>
            <h1 className="mt-4 text-[clamp(34px,4.4vw,60px)]">{t("title")}</h1>
            <p className="mx-auto mt-4 max-w-[520px] text-lg">{t("body")}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild>
                <a href={localePath(locale)}>{t("home")}</a>
              </Button>
              <Button asChild variant="outline">
                <a href={`${localePath(locale)}#agents`}>{t("agents")}</a>
              </Button>
              <Button asChild variant="outline">
                <a href={localePath(locale, "/pricing")}>{t("pricing")}</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer className="border-t border-border" />
    </>
  );
}
