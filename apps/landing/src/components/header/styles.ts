export const navItem =
  "flex items-center gap-[7px] rounded-[30px] px-[clamp(10px,1.05vw,17px)] py-2.5 whitespace-nowrap transition-colors duration-200 hover:bg-muted hover:text-brand aria-[current]:bg-[linear-gradient(105deg,rgb(89_134_216/.11),rgb(137_92_223/.13))] aria-[current]:text-brand aria-expanded:bg-[linear-gradient(105deg,rgb(89_134_216/.11),rgb(137_92_223/.13))] aria-expanded:text-brand dark:hover:bg-(--color-navy-700) dark:hover:text-foreground dark:aria-[current]:bg-(--color-navy-700) dark:aria-[current]:text-foreground dark:aria-expanded:bg-(--color-navy-700) dark:aria-expanded:text-foreground max-[1100px]:px-2.5 max-[960px]:justify-between max-[960px]:rounded-[14px] max-[960px]:px-4 max-[960px]:py-3";

/** Resting state: a plain surface pill with no border or shadow. */
export const barRest = "h-[74px] border-transparent bg-popover/95 shadow-none dark:bg-transparent";

/** Scrolled state: tinted glass with a bright edge. */
export const barGlass =
  "h-[66px] border-(--border-default) bg-[linear-gradient(110deg,rgb(17_197_206/.14),color-mix(in_srgb,var(--surface-elevated)_62%,transparent)_45%,rgb(137_92_223/.16))] shadow-[0_10px_40px_rgb(58_63_110/.18),inset_0_1px_0_rgb(255_255_255/.85)] dark:border-transparent dark:shadow-[0_12px_35px_rgb(0_0_0/.25)] dark:[background:linear-gradient(color-mix(in_srgb,var(--color-navy-900)_94%,transparent),color-mix(in_srgb,var(--color-navy-900)_94%,transparent))_padding-box,linear-gradient(115deg,color-mix(in_srgb,var(--color-brand-teal)_42%,transparent),color-mix(in_srgb,var(--color-brand-blue)_30%,transparent),color-mix(in_srgb,var(--color-brand-purple)_55%,transparent))_border-box]";
