/** The two partners share one canvas; each side has a route, a figure, a cursor label and extras. */
export const sides = {
  partner: {
    tone: "[--tone:color-mix(in_srgb,var(--color-brand-purple)_80%,var(--color-navy-850))]",
    box: "left-[-0.4%]",
    route:
      "M-30 337C98 449 353 368 323 301C303 258 217 327 173 354C58 421 -46 282 76 177C152 112 267 89 293 -9",
    end: [293, -9],
    figure:
      "left-[10%] top-[22%] drop-shadow-[0_22px_14px_color-mix(in_srgb,var(--color-brand-purple)_28%,transparent)] max-[740px]:left-[6%] max-[740px]:top-[19%] max-[740px]:w-[77%]",
    satellite:
      "left-[59%] top-0 w-[22%] max-[740px]:top-[6%] max-[740px]:left-[85%] max-[740px]:w-[23%]",
    pointer:
      "left-[62%] top-[72%] max-[740px]:left-[66%] max-[740px]:top-[70%] [&_b]:-rotate-6 [&_b]:bg-(--brand-fill)",
    spark:
      "left-[23%] top-[83%] text-(--color-brand-purple) max-[740px]:left-[29%] max-[740px]:top-[11%]",
    art: 2,
    model: "bg-[url(/media/0.webp)]",
  },
  lab: {
    tone: "[--tone:color-mix(in_srgb,var(--color-brand-teal)_62%,var(--color-navy-850))]",
    box: "right-[-0.4%]",
    route:
      "M492 135C364 96 123 90 101 151C86 199 135 184 192 138C258 84 408 82 421 212C435 336 245 361 182 486",
    end: [182, 486],
    figure:
      "left-[19%] top-[14%] [animation-delay:-4s] drop-shadow-[0_22px_14px_color-mix(in_srgb,var(--color-brand-teal)_26%,transparent)] max-[740px]:left-[23%] max-[740px]:top-[12%] max-[740px]:w-[76%]",
    satellite:
      "left-[13%] top-[78%] w-[25%] [animation-delay:-1s] max-[740px]:left-[-8%] max-[740px]:top-[67%] max-[740px]:w-[24%]",
    pointer:
      "left-[8%] top-[12%] [animation-delay:-4s] max-[740px]:left-[16%] max-[740px]:top-[23%] [&_b]:rotate-6 [&_b]:bg-(--color-navy-850) [&_i]:end-[-1.58em] [&_i]:start-auto [&_i]:top-auto [&_i]:bottom-[-1.4em] [&_i]:rotate-180",
    spark:
      "left-[71%] top-[8%] text-(--color-brand-teal) [animation-delay:-2s] max-[740px]:left-[62%] max-[740px]:top-[80%]",
    art: 3,
    model: "bg-[url(/media/1.webp)]",
  },
} as const;

export type Side = keyof typeof sides;
