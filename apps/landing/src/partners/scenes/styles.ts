/**
 * The illustrations are fixed light cards in both themes. Sizes are in cqw, a share of the card's
 * own width, so each one scales as a whole. Tints come from the brand tokens.
 */
export const card =
  "relative isolate grid aspect-[1.48] place-items-center overflow-hidden rounded-[26px] text-(--color-navy-850) [container-type:inline-size] before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(var(--text-muted)_.9px,transparent_1.1px)] before:[background-size:15px_15px] before:opacity-30 before:content-[''] max-[740px]:aspect-[1.68]";

export const sheet =
  "rounded-[5cqw] border border-white bg-white p-[5cqw] text-[4cqw] shadow-[0_12px_30px_color-mix(in_srgb,var(--color-brand-purple)_14%,transparent),0_1px_5px_rgb(22_24_55/.03)] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.3,1)]";

export const flag =
  "absolute flex items-center gap-[1.6cqw] rounded-full border border-white bg-white px-[4cqw] py-[2cqw] text-[3.6cqw] font-semibold shadow-[0_12px_30px_color-mix(in_srgb,var(--color-brand-purple)_14%,transparent)] transition-transform duration-500";

export const flagTick =
  "size-[5cqw] rounded-full bg-[color-mix(in_srgb,var(--status-success)_18%,white)] p-[.7cqw] text-(--status-success)";
