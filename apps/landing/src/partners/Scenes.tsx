import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { useAppear } from "@/components/marketing/appear.ts";
import { PIcon } from "@/components/marketing/icons.tsx";

/**
 * The illustrations are fixed light cards in both themes. Sizes are in cqw, a share of the card's
 * own width, so each one scales as a whole. Tints come from the brand tokens.
 */
const card =
  "relative isolate grid aspect-[1.48] place-items-center overflow-hidden rounded-[26px] text-(--color-navy-850) [container-type:inline-size] before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(var(--text-muted)_.9px,transparent_1.1px)] before:[background-size:15px_15px] before:opacity-30 before:content-[''] max-[740px]:aspect-[1.68]";

const sheet =
  "rounded-[5cqw] border border-white bg-white p-[5cqw] text-[4cqw] shadow-[0_12px_30px_color-mix(in_srgb,var(--color-brand-purple)_14%,transparent),0_1px_5px_rgb(22_24_55/.03)] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.3,1)]";

const flag =
  "absolute flex items-center gap-[1.6cqw] rounded-full border border-white bg-white px-[4cqw] py-[2cqw] text-[3.6cqw] font-semibold shadow-[0_12px_30px_color-mix(in_srgb,var(--color-brand-purple)_14%,transparent)] transition-transform duration-500";

const flagTick =
  "size-[5cqw] rounded-full bg-[color-mix(in_srgb,var(--status-success)_18%,white)] p-[.7cqw] text-(--status-success)";

export function IntroScene() {
  const t = useTranslations("partners.how");
  return (
    <div
      aria-hidden="true"
      className={cn(
        card,
        "bg-[linear-gradient(120deg,color-mix(in_srgb,var(--color-brand-blue)_15%,transparent),color-mix(in_srgb,var(--color-brand-purple)_26%,transparent))]",
      )}
    >
      <div
        className={cn(
          sheet,
          "relative w-[59%] -rotate-6 group-hover:rotate-0 group-hover:-translate-y-[3%]",
        )}
      >
        <div className="flex items-center gap-[2.4cqw]">
          <PIcon
            name="user"
            className="size-[10cqw] rounded-full bg-(--color-brand-purple)/15 p-[2cqw] text-(--color-brand-purple)"
          />
          <div>
            <b className="block font-medium">{t("referral")}</b>
            <small className="block text-[3.2cqw] text-(--text-secondary)">{t("company")}</small>
          </div>
        </div>
        <div className="relative mt-[4cqw] mb-[6cqw] h-[2cqw] rounded-[2cqw] bg-(--surface-muted) after:absolute after:inset-[4cqw_35%_0_0] after:h-full after:rounded-[2cqw] after:bg-(--surface-muted) after:content-['']" />
        <div className="absolute -end-[6cqw] -top-[6cqw] grid size-[14cqw] rotate-[11deg] place-items-center rounded-[4cqw] bg-(--brand-fill) text-[5.5cqw] text-(--text-on-brand) shadow-[0_6px_12px_color-mix(in_srgb,var(--brand-fill)_27%,transparent)]">
          <PIcon name="send" />
        </div>
      </div>
      <span className={cn(flag, "end-[14%] bottom-[16%] group-hover:-translate-y-[5px]")}>
        <PIcon name="check" className={flagTick} />
        {t("sent")}
      </span>
    </div>
  );
}

const fan =
  "absolute flex h-[62%] w-[32%] flex-col items-center justify-center rounded-[4cqw] border border-white text-[3.3cqw] shadow-[0_12px_30px_color-mix(in_srgb,var(--color-brand-purple)_14%,transparent)] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.3,1)] max-[740px]:h-[69%]";

export function BuildScene() {
  const t = useTranslations("partners.how");
  return (
    <div
      aria-hidden="true"
      className={cn(
        card,
        "bg-[linear-gradient(125deg,color-mix(in_srgb,var(--color-brand-purple)_15%,transparent),color-mix(in_srgb,var(--color-brand-magenta)_10%,transparent))]",
      )}
    >
      <div
        className={cn(
          fan,
          "translate-x-[-70%] translate-y-[12%] -rotate-[14deg] bg-[linear-gradient(white,color-mix(in_srgb,var(--color-brand-blue)_20%,white))] group-hover:translate-x-[-86%] group-hover:translate-y-[8%] group-hover:-rotate-[18deg]",
        )}
      >
        <img
          className="mb-[2cqw] w-[82%]"
          src="/media/3.webp"
          alt=""
          width="320"
          height="320"
          loading="lazy"
        />
        <b className="font-medium">{t("sales")}</b>
      </div>
      <div
        className={cn(
          fan,
          "translate-x-[70%] translate-y-[12%] rotate-[14deg] bg-[linear-gradient(white,color-mix(in_srgb,var(--color-accent-amber)_22%,white))] group-hover:translate-x-[86%] group-hover:translate-y-[8%] group-hover:rotate-[18deg]",
        )}
      >
        <img
          className="mb-[2cqw] w-[82%]"
          src="/media/2.webp"
          alt=""
          width="320"
          height="320"
          loading="lazy"
        />
        <b className="font-medium">{t("custom")}</b>
      </div>
      <div
        className={cn(
          fan,
          "translate-y-[-7%] bg-[linear-gradient(white,color-mix(in_srgb,var(--color-brand-purple)_16%,white))] group-hover:translate-y-[-14%]",
        )}
      >
        <img
          className="mb-[2cqw] w-[82%]"
          src="/media/0.webp"
          alt=""
          width="320"
          height="320"
          loading="lazy"
        />
        <b className="font-medium">{t("growth")}</b>
      </div>
    </div>
  );
}

const bars = [30, 46, 38, 62, 54, 75, 69, 100];

export function PaidScene() {
  const t = useTranslations("partners.how");
  const [ref, running] = useAppear();
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        card,
        "bg-[linear-gradient(145deg,color-mix(in_srgb,var(--color-brand-teal)_17%,transparent),color-mix(in_srgb,var(--color-brand-blue)_14%,transparent))]",
      )}
    >
      <div
        className={cn(
          sheet,
          "relative w-[64%] rotate-[5deg] group-hover:rotate-0 group-hover:-translate-y-[3%]",
        )}
      >
        <div className="flex items-center gap-[2.4cqw]">
          <PIcon
            name="wallet"
            className="size-[9cqw] rounded-[3cqw] bg-(--color-brand-teal)/20 p-[2cqw] text-[color-mix(in_srgb,var(--color-brand-teal)_60%,var(--color-navy-850))]"
          />
          <b className="font-medium">{t("earnings")}</b>
          <PIcon
            name="trend"
            className="ms-auto text-[color-mix(in_srgb,var(--color-brand-teal)_60%,var(--color-navy-850))]"
          />
        </div>
        <div dir="ltr" className="mt-[4cqw] flex h-[17cqw] items-end gap-[1.7cqw]">
          {bars.map((h, i) => (
            <s
              key={i}
              style={{ height: `${h}%` }}
              className={cn(
                "flex-1 origin-bottom rounded-[1cqw] no-underline",
                i === bars.length - 1
                  ? "bg-[color-mix(in_srgb,var(--color-brand-teal)_85%,var(--color-navy-850))]"
                  : "bg-(--color-brand-teal)/30",
                running && "animate-bars",
              )}
            />
          ))}
        </div>
      </div>
      <span className={cn(flag, "start-[10%] bottom-[14%] group-hover:-translate-y-[5px]")}>
        <PIcon name="check" className={flagTick} />
        {t("paid")}
      </span>
    </div>
  );
}

/** Metals are mixed from the palette: amber and yellow for gold, blue for silver, amber and red for bronze. */
const medals = {
  bronze: {
    height: "h-[25%]",
    colors:
      "[--bright:color-mix(in_srgb,var(--color-accent-amber)_30%,white)] [--mid:color-mix(in_srgb,var(--color-accent-amber)_62%,var(--color-red-500))] [--shade:color-mix(in_srgb,var(--color-red-600)_55%,var(--color-navy-850))]",
    tilt: "-rotate-[14deg] -skew-y-[3deg]",
    delay: "",
  },
  silver: {
    height: "h-[39%]",
    colors:
      "[--bright:white] [--mid:color-mix(in_srgb,var(--color-brand-blue)_28%,white)] [--shade:color-mix(in_srgb,var(--color-brand-blue)_30%,var(--color-navy-600))]",
    tilt: "rotate-[9deg]",
    delay: "[animation-delay:.18s]",
  },
  gold: {
    height: "h-[53%]",
    colors:
      "[--bright:color-mix(in_srgb,var(--color-accent-yellow)_45%,white)] [--mid:var(--color-accent-amber)] [--shade:color-mix(in_srgb,var(--color-accent-amber)_55%,var(--color-navy-850))]",
    tilt: "rotate-[16deg] skew-y-[2deg]",
    delay: "[animation-delay:.35s]",
  },
} as const;

export function Tiers() {
  const t = useTranslations("partners.benefits");
  const [ref, running] = useAppear();
  return (
    <div
      ref={ref}
      role="img"
      aria-label={t("tiersLabel")}
      className="relative isolate flex aspect-[1.08] items-end justify-center gap-[2%] overflow-hidden rounded-[36px] bg-[radial-gradient(ellipse_at_40%_94%,color-mix(in_srgb,var(--color-brand-purple)_43%,transparent),transparent_70%),linear-gradient(140deg,color-mix(in_srgb,var(--color-brand-blue)_14%,transparent),color-mix(in_srgb,var(--color-brand-purple)_17%,transparent)_58%,color-mix(in_srgb,var(--color-brand-magenta)_9%,transparent))] text-(--color-navy-850) [container-type:inline-size] before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(var(--text-muted)_.9px,transparent_1.1px)] before:[background-size:18px_18px] before:opacity-25 before:content-[''] max-[940px]:aspect-[1.5] max-[740px]:aspect-[1.15] max-[740px]:rounded-[22px]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_70%,transparent_0,transparent_calc(11cqw_-_1px),rgb(255_255_255/.53)_11cqw)] [mask-image:linear-gradient(#000,transparent)]"
      />
      {(["bronze", "silver", "gold"] as const).map((tier) => {
        const m = medals[tier];
        return (
          <div
            key={tier}
            className={cn(
              "relative z-[1] w-[26%] rounded-t-[3cqw] border border-b-0 border-white/60 bg-linear-[110deg] from-white/75 to-white/28 text-center shadow-[inset_0_4px_2px_rgb(255_255_255/.6)] after:absolute after:bottom-[102%] after:left-[20%] after:h-[2cqw] after:w-[60%] after:rounded-full after:bg-(--color-navy-850)/25 after:blur-[1cqw] after:content-[''] max-[940px]:w-[23%] max-[740px]:w-[27%]",
              m.height,
              m.colors,
            )}
          >
            <div
              className={cn(
                "absolute bottom-[calc(100%+5cqw)] left-[6.5%] grid aspect-square w-[87%] place-items-center rounded-full bg-[conic-gradient(from_30deg,var(--bright),var(--mid),var(--bright),var(--shade),var(--mid),var(--bright),var(--mid),var(--bright))] shadow-[inset_0_0_0_.35cqw_rgb(255_255_255/.52),0_.4cqw_var(--mid),0_.8cqw_var(--shade),0_1.4cqw_var(--mid),0_1.65cqw_var(--shade),0_2.7cqw_2cqw_color-mix(in_srgb,var(--color-navy-850)_15%,transparent)] before:absolute before:inset-[10%] before:rounded-full before:bg-[linear-gradient(155deg,var(--mid),var(--bright)_65%,var(--mid))] before:shadow-[inset_0_.7cqw_1cqw_var(--shade),0_.3cqw_.3cqw_var(--bright)] before:content-[''] after:absolute after:inset-[24%] after:bg-[linear-gradient(160deg,var(--bright),var(--mid)_60%,var(--shade))] after:[clip-path:polygon(50%_0,66%_32%,100%_36%,74%_61%,80%_98%,50%_80%,20%_98%,26%_61%,0_36%,34%_32%)] after:content-['']",
                m.tilt,
                running && cn("animate-award", m.delay),
              )}
            />
            <b className="mt-[5cqw] block text-[3.4cqw] font-semibold max-[740px]:mt-[3cqw] max-[740px]:text-[4cqw]">
              {t(tier)}
            </b>
          </div>
        );
      })}
      <PIcon
        name="shine"
        className="absolute start-[17%] top-[29%] h-auto w-[5%] animate-twinkle text-white"
      />
      <PIcon
        name="shine"
        className="absolute start-[47%] top-[19%] h-auto w-[5%] scale-[.55] animate-twinkle text-white"
      />
      <PIcon
        name="shine"
        className="absolute end-[10%] top-[8%] h-auto w-[5%] scale-[.65] animate-twinkle text-white"
      />
    </div>
  );
}
