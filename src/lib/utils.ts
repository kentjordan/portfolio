import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    // The sizes in tailwind.config.ts, so they aren't mistaken for text colors.
    classGroups: { "font-size": [{ text: ["section", "feature", "title", "lead"] }] },
  },
});

/** Joins class names; a later Tailwind class wins over an earlier conflicting one. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
