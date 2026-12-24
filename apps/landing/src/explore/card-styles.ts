/** Shared by the agent cards and the custom agent card, so they line up in the grid. */
export const card =
  "reveal group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-(--border-subtle) bg-popover transition-[translate,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_color-mix(in_srgb,var(--color-navy-850)_8%,transparent)] dark:border-border dark:hover:border-(--tone)";

/** The tinted panel at the top of a card, in the agent's brand tone. */
export const panel =
  "relative m-2 flex h-[196px] items-center justify-center overflow-hidden rounded-[18px] bg-[color-mix(in_srgb,var(--tone)_20%,white)] dark:bg-[radial-gradient(ellipse_at_50%_58%,color-mix(in_srgb,var(--tone)_27%,var(--background)),color-mix(in_srgb,var(--tone)_10%,var(--background)))]";

export const art =
  "h-[150px] w-auto drop-shadow-[0_12px_8px_color-mix(in_srgb,var(--color-navy-850)_14%,transparent)] transition-transform duration-300 group-hover:scale-[1.07] group-hover:-rotate-3";

export const body = "flex grow flex-col px-[22px] pt-3 pb-[22px]";

export const cardActions = "mt-auto flex min-h-[42px] items-center justify-between gap-3 pt-5";

/** A link whose hit area is the whole card. */
export const cardLink =
  "inline-flex items-center gap-2 text-[15px] font-medium after:absolute after:inset-0 after:rounded-[24px] after:content-[''] focus-visible:outline-none focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50 focus-visible:after:ring-inset";
