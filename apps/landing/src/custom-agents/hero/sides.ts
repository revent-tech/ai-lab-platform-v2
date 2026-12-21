export const sides = {
  incoming: {
    tone: "[--tone:var(--color-brand-blue)]",
    box: "left-[-0.4%]",
    route: "M-6 325C85 456 355 397 343 319S185 260 105 179C48 122 151 56 301 49",
    end: [301, 49],
    figure:
      "left-[8%] top-[22%] drop-shadow-[0_22px_14px_color-mix(in_srgb,var(--color-brand-indigo)_17%,transparent)] max-[740px]:top-[18%] max-[740px]:w-[76%]",
    model: "bg-[url(/media/3.webp)]",
    spark: "left-[19%] top-[13%] text-(--color-brand-blue)",
    apps: [
      {
        src: "gmail",
        cls: "left-1/2 top-[1%] -rotate-[10deg] max-[740px]:left-[60%] max-[740px]:top-[7%]",
      },
      { src: "drive", cls: "left-[64%] top-[67%] rotate-[10deg] [animation-delay:-2.2s]" },
    ],
  },
  outgoing: {
    tone: "[--tone:color-mix(in_srgb,var(--color-accent-magenta)_75%,var(--color-brand-purple))]",
    box: "right-[-0.4%]",
    route: "M463 124C313 13 65 91 102 183S373 230 367 322C364 397 208 446 117 421",
    end: [117, 421],
    figure:
      "left-[20%] top-[17%] [animation-delay:-4s] drop-shadow-[0_22px_14px_color-mix(in_srgb,var(--color-accent-magenta)_14%,transparent)] max-[740px]:top-[20%] max-[740px]:w-[76%]",
    model: "bg-[url(/media/4.webp)]",
    spark: "left-[19%] top-[76%] text-(--color-accent-magenta)",
    apps: [
      {
        src: "slack",
        cls: "left-[11%] top-[17%] -rotate-[9deg] [animation-delay:-1.4s] max-[740px]:left-[6%] max-[740px]:top-[13%]",
      },
      {
        src: "calendar",
        cls: "left-[61%] top-[76%] rotate-[9deg] [animation-delay:-3s] max-[740px]:left-[53%] max-[740px]:top-[68%]",
      },
    ],
  },
} as const;
export type Side = keyof typeof sides;
