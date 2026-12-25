import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@repo/ui/components/dialog";
import { useLocale, useTranslations } from "use-intl";
import { MEDIA_ORIGIN } from "@/lib/media.ts";

/** The custom agents film in a dialog: narrated in the page language and drawn for the theme. */
export function Overview({
  open,
  onOpenChange,
  ns,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  ns: "partners.film" | "customAgents.film";
}) {
  const t = useTranslations(ns);
  const tCommon = useTranslations("common");
  const locale = useLocale();
  // Only mounted while open, so the theme is read when it opens and closing stops the video.
  const film = `/media/custom-agents/${locale}`;
  const theme = open && document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={tCommon("close")}
        className="w-[min(94vw,960px)] gap-0 overflow-hidden p-0"
      >
        <DialogTitle className="px-[22px] py-4 pe-16 text-lg font-medium">
          {t("dialogTitle")}
        </DialogTitle>
        <DialogDescription className="sr-only">{t("dialogText")}</DialogDescription>
        <video
          className="block aspect-video max-h-[74dvh] w-full bg-black"
          controls
          autoPlay
          playsInline
          preload="metadata"
          aria-label={t("dialogTitle")}
          poster={`${film}-${theme}.jpg`}
          src={`${MEDIA_ORIGIN}${film}-${theme}.mp4`}
        >
          <track
            kind="captions"
            src={`${film}.vtt`}
            srcLang={locale}
            label={locale === "ar" ? "العربية" : "English"}
            default
          />
        </video>
      </DialogContent>
    </Dialog>
  );
}
