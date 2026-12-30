import type { CSSProperties } from "react";

/**
 * Text whose words light up one after another as it scrolls in. Put it inside
 * an element with the `lit` class and `--n` set to the total number of words;
 * `start` is how many came before these.
 */
export default function LitWords({
  children,
  start = 0,
}: {
  children: string;
  start?: number;
}) {
  return children.split(" ").map((word, i) => (
    <span key={i} style={{ "--i": start + i } as CSSProperties}>
      {i > 0 && " "}
      {word}
    </span>
  ));
}

export const countWords = (...texts: string[]) =>
  texts.join(" ").split(" ").length;
