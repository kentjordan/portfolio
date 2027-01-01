// What the project cards in work.tsx and ai.tsx have in common.

/**
 * A row of cards side by side. On phones it swipes instead, out to the edges of
 * the screen, and the next card shows at its side. See .swipe in globals.css.
 */
export const swipe =
  "swipe [--edge:clamp(12px,2.4cqw,32px)] narrow:flex narrow:flex-nowrap narrow:gap-3";
/** One for two or three small cards, which share its width. */
export const smallRow = `${swipe} flex flex-wrap gap-5`;

/** Each card is a scene, so the art inside follows it. */
export const card =
  "settle scene scroll-mt-24 flex min-w-0 flex-col overflow-hidden rounded-card narrow:w-[88%] narrow:flex-none";
export const smallCard = `${card} flex-[1_1_300px]`;

export const links = "flex flex-wrap gap-x-6";
export const underlined = "underline underline-offset-[.25em]";
