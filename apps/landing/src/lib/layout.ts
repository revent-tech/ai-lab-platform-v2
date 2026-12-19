/** Shared class strings for the page's recurring layout patterns. */

/** Centered content column. */
export const wrap = "mx-auto w-[min(1192px,90%)]";

/** Vertical padding of a page section. */
export const block = "py-[110px] max-[780px]:py-[68px]";

/** Lets in-page links land on the content edge instead of the section padding. */
export const anchor = "scroll-mt-[-110px] max-[780px]:scroll-mt-[-68px]";

/** Row of call-to-action buttons. */
export const buttonRow = "mt-[29px] flex items-center justify-center gap-3 max-[560px]:gap-2";

/** Arrow link that sits under a section. */
export const textLink = "mt-[25px] flex items-center justify-start gap-2 font-medium";

/** Brand-gradient text for the `<em>` words in headings. */
export const gradientText =
  "bg-(image:--gradient-brand) bg-clip-text px-[.06em] text-transparent not-italic dark:brightness-[1.28] dark:saturate-[.86] forced-colors:text-[CanvasText]";

/** Two columns that stack on tablets: copy on one side, a card or picture on the other. */
export const split =
  "grid grid-cols-[1fr_1.12fr] items-center gap-[8%] max-[940px]:mx-auto max-[940px]:w-[min(88%,670px)] max-[940px]:grid-cols-1 max-[940px]:gap-9 max-[1120px]:gap-[5%] [&>*]:min-w-0";
