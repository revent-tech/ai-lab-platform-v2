import { cn } from "@repo/ui/lib/utils";
import { useLocale, useTranslations } from "use-intl";
import { APP_URL, FOUNDER_CALL_URL } from "@/data";
import { localePath, switchPath } from "@/i18n";
import { usePath } from "@/lib/path";
import { wrap } from "@/lib/layout";
import { scrollToTop } from "@/lib/scroll";

/** Footer links: a path on the landing, an anchor on the home page, or a page of the app. */
const footerGroups = [
  {
    key: "product",
    links: [
      { id: "agents", to: "/explore" },
      { id: "custom-agents", to: "/custom-agents" },
      { id: "pricing", to: "/pricing" },
    ],
  },
  {
    key: "company",
    links: [
      { id: "partners", to: "/partners" },
      { id: "security", to: "/security" },
      { id: "talk", url: FOUNDER_CALL_URL },
    ],
  },
  {
    key: "resources",
    links: [
      { id: "tour", to: "/#tour" },
      { id: "briefs", to: "/#brief" },
      { id: "changelog", to: "/changelog" },
      { id: "faq", to: "/#faq" },
    ],
  },
] as const;

const legalLinks = ["privacy", "terms"] as const;

/** Round button shared by the social links and the back-to-top link. */
const roundButton =
  "group grid size-10 place-items-center rounded-full border border-border bg-card text-foreground shadow-[0_2px_5px_rgb(22_24_55/.03)] transition duration-200 hover:-translate-y-[3px] hover:border-transparent hover:shadow-[0_6px_12px_rgb(22_24_55/.09)] focus-visible:-translate-y-[3px] focus-visible:border-transparent";

/** Brand logo of a network, grey until the button is hovered. */
const socialImg =
  "col-start-1 row-start-1 block brightness-[.18] saturate-[.2] transition duration-200 dark:brightness-0 dark:invert group-hover:filter-none dark:group-hover:filter-none pointer-coarse:filter-none";

const footerLink =
  "inline-flex min-h-[39px] items-center hover:text-brand hover:underline hover:underline-offset-[5px] focus-visible:text-brand focus-visible:underline focus-visible:underline-offset-[5px] max-[670px]:min-h-[42px]";

export function Footer({ className }: { className?: string }) {
  const t = useTranslations("footer");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const path = usePath();
  const otherLocale = locale === "en" ? "ar" : "en";
  const hrefFor = (link: { to?: string; app?: string; url?: string }) =>
    link.url ?? (link.app ? `${APP_URL}${link.app}` : localePath(locale, link.to));
  return (
    <footer
      className={cn(
        "relative isolate bg-[radial-gradient(ellipse_45%_95%_at_0%_100%,rgb(89_134_216/.06),transparent),linear-gradient(115deg,rgb(17_197_206/.02),transparent_48%,rgb(137_92_223/.04))] bg-muted text-[15px] font-medium text-muted-foreground before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[linear-gradient(90deg,transparent,rgb(17_197_206/.44),rgb(89_134_216/.37),rgb(137_92_223/.43),transparent)] rtl:bg-[radial-gradient(ellipse_45%_95%_at_100%_100%,rgb(89_134_216/.06),transparent),linear-gradient(115deg,rgb(17_197_206/.02),transparent_48%,rgb(137_92_223/.04))]",
        className,
      )}
    >
      <div className={wrap}>
        <div className="grid grid-cols-[1.5fr_repeat(3,1fr)] gap-[clamp(30px,5vw,80px)] pt-[clamp(48px,5vw,76px)] pb-12 max-[940px]:grid-cols-3 max-[940px]:gap-x-[18px] max-[940px]:gap-y-[34px] max-[940px]:pt-[42px] max-[940px]:pb-8 max-[670px]:block max-[670px]:pt-[34px] max-[670px]:pb-0">
          <div className="max-[940px]:col-span-full max-[940px]:grid max-[940px]:grid-cols-[1fr_auto] max-[940px]:items-center max-[670px]:block max-[670px]:pb-[26px]">
            <a className="block w-fit" href={localePath(locale)} onClick={scrollToTop}>
              <img
                className="h-auto w-[150px] dark:hidden"
                src="/media/revent-lab-logo.svg"
                width="150"
                height="32"
                alt={tCommon("logoAlt")}
              />
              <img
                className="hidden h-auto w-[150px] dark:block"
                src="/media/revent-lab-logo-dark.svg"
                width="150"
                height="32"
                alt={tCommon("logoAlt")}
              />
            </a>
            <p className="mt-[17px] mb-6 max-w-[25ch] text-base leading-[1.55] font-normal text-balance max-[940px]:mt-3 max-[940px]:mb-0 max-[940px]:max-w-[36ch] max-[670px]:mt-[13px] max-[670px]:mb-5 max-[670px]:max-w-[30ch]">
              {t("tagline")}
            </p>
            <div className="max-[940px]:col-start-2 max-[940px]:row-span-2 max-[940px]:row-start-1 max-[670px]:flex max-[670px]:items-center max-[670px]:gap-[18px]">
              <h2 className="m-0 text-sm leading-normal font-semibold tracking-[-0.02em] text-foreground">
                {t("follow")}
              </h2>
              <div
                className="mt-2.5 flex items-center gap-2.5 max-[670px]:mt-0"
                role="group"
                aria-label={t("follow")}
              >
                <a
                  className={cn(roundButton, "hover:bg-black dark:hover:bg-white")}
                  href="https://x.com/Revent_Lab"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("social.x")}
                >
                  <img
                    className="block brightness-0 transition duration-200 group-hover:invert dark:invert dark:group-hover:invert-0"
                    src="/media/social/x.svg"
                    alt=""
                    width="17"
                    height="17"
                  />
                </a>
                <a
                  className={cn(roundButton, "hover:bg-white hover:border-brand-blue/30")}
                  href="https://www.linkedin.com/company/revent-fzco/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("social.linkedin")}
                >
                  <img
                    className={cn(
                      socialImg,
                      "pointer-coarse:rounded-[2px] pointer-coarse:bg-white",
                    )}
                    src="/media/social/linkedin.svg"
                    alt=""
                    width="19"
                    height="19"
                  />
                </a>
                <a
                  className={cn(roundButton, "grid hover:bg-white")}
                  href="https://www.instagram.com/revent.uae/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("social.instagram")}
                >
                  <svg
                    className="col-start-1 row-start-1 transition-opacity duration-200 group-hover:opacity-0 pointer-coarse:opacity-0"
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="6" />
                    <circle cx="12" cy="12" r="4.6" />
                    <circle cx="18" cy="6.2" r="1.3" fill="currentColor" stroke="none" />
                  </svg>
                  <img
                    className="col-start-1 row-start-1 block opacity-0 transition-opacity duration-200 group-hover:opacity-100 pointer-coarse:opacity-100"
                    src="/media/social/instagram.svg"
                    alt=""
                    width="21"
                    height="21"
                  />
                </a>
              </div>
            </div>
          </div>
          {footerGroups.map((group) => (
            <section
              key={group.key}
              className="pt-[3px] max-[670px]:border-t max-[670px]:border-border max-[670px]:pt-0"
            >
              <h2 className="m-0 text-base leading-normal font-semibold tracking-[-0.02em] text-foreground max-[670px]:flex max-[670px]:min-h-[54px] max-[670px]:items-center">
                {t(`groups.${group.key}`)}
              </h2>
              <ul className="mt-3 list-none max-[670px]:mt-0 max-[670px]:pb-3.5">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <a className={footerLink} href={hrefFor(link)}>
                      {t(`links.${link.id}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="flex items-center gap-8 border-t border-border pt-[22px] pb-7 text-sm max-[940px]:gap-4 max-[670px]:grid max-[670px]:grid-cols-[1fr_auto] max-[670px]:gap-x-1.5 max-[670px]:gap-y-2.5">
          <small
            className="me-auto text-[length:inherit] max-[670px]:col-span-full max-[670px]:row-start-2"
            dir="ltr"
          >
            {t("copyright")}
          </small>
          <div className="flex items-center gap-6 max-[940px]:gap-4">
            {legalLinks.map((id) => (
              <a key={id} className={footerLink} href={localePath(locale, `/${id}`)}>
                {t(`links.${id}`)}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-[22px] max-[940px]:gap-4">
            <a
              className="flex min-h-10 items-center gap-2 rounded-3xl border border-border bg-card px-3.5 font-semibold text-foreground hover:border-brand hover:text-brand"
              href={switchPath(otherLocale, path, "")}
              hrefLang={otherLocale}
              lang={otherLocale}
            >
              <svg
                className="size-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z" />
              </svg>
              <span>{t("otherLanguage")}</span>
            </a>
            <a
              className={cn(roundButton, "hover:border-brand hover:text-brand")}
              href="#top"
              onClick={scrollToTop}
              aria-label={t("backToTop")}
            >
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 20V4m-7 7 7-7 7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
