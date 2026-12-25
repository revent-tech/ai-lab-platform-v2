import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { useLocale, useTranslations } from "use-intl";
import { anchor, block, wrap } from "@/lib/layout";
import { MEDIA_ORIGIN } from "@/lib/media.ts";

export function Tour() {
  const t = useTranslations("tour");
  const locale = useLocale();
  const tour = `/media/tour/${locale}`;
  // Media is cached for a month. Keep both themes and their captions on the same narration.
  const revision = locale === "en" ? "?v=take-a" : "";
  return (
    <section id="tour" className={cn(wrap, block, anchor, "pb-16 text-center max-[780px]:pb-5")}>
      <Badge variant="eyebrow" className="justify-center">
        {t("eyebrow")}
      </Badge>
      <h2>{t("title")}</h2>
      <video
        className="mx-auto aspect-video w-full max-w-[1010px] rounded-3xl bg-night shadow-[0_24px_60px_rgb(22_24_55/.14)] max-[780px]:rounded-xl"
        controls
        playsInline
        preload="none"
        aria-label={t("label")}
        poster={`${tour}-light.jpg`}
        src={`${MEDIA_ORIGIN}${tour}-light.mp4${revision}`}
        data-dark-poster={`${tour}-dark.jpg`}
        data-dark-src={`${MEDIA_ORIGIN}${tour}-dark.mp4${revision}`}
      >
        <track
          kind="captions"
          src={`${tour}.vtt${revision}`}
          srcLang={locale}
          label={locale === "ar" ? "العربية" : "English"}
        />
        {t("fallback")}
      </video>
    </section>
  );
}
