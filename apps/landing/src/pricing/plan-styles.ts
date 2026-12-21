// Plan cards: white on light and navy on dark, with a tint of the plan's colour at the art.
export const card =
  "relative rounded-[28px] border border-(--border-default) bg-(--surface-elevated) bg-[radial-gradient(ellipse_100%_47%_at_90%_0%,color-mix(in_srgb,var(--hue)_15%,transparent),transparent)] p-[clamp(23px,2.25vw,36px)] shadow-[0_8px_25px_color-mix(in_srgb,var(--color-navy-850)_3.5%,transparent)] rtl:bg-[radial-gradient(ellipse_100%_47%_at_10%_0%,color-mix(in_srgb,var(--hue)_15%,transparent),transparent)] dark:bg-(--surface-card) max-[1100px]:p-[21px] max-[900px]:p-7 max-[540px]:p-[23px]";
export const art =
  "pointer-events-none absolute end-[7%] top-[23px] w-[23%] max-w-[94px] animate-float drop-shadow-[0_10px_8px_color-mix(in_srgb,var(--color-navy-850)_12%,transparent)] max-[1100px]:w-[21%] max-[900px]:w-[26%] max-[540px]:max-w-[82px]";
export const planName = "mt-[3px] mb-2 text-[31px] leading-[1.2] tracking-[-0.03em]";
export const dealPill =
  "rounded-[30px] bg-secondary px-[9px] py-1 text-xs leading-[1.4] font-semibold tracking-[-0.02em] text-(--color-brand-indigo) dark:text-(--color-accent-sky)";
export const planButton =
  "my-[25px] h-[49px] w-full text-base max-[1100px]:px-3 max-[560px]:h-[49px] max-[540px]:my-5";
export const features =
  "m-0 grid list-none gap-[13px] border-t border-(--border-default) p-0 pt-[22px] [&_li]:flex [&_li]:items-start [&_li]:gap-2.5 [&_li]:text-[15px]";
export const tick = "mt-0.5 flex-none text-primary";
