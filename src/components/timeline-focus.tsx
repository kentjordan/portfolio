"use client";
import { useEffect } from "react";

/**
 * For keyboards: in the 3D timeline, a label that gets the focus may still be far
 * down the road, where it can't be seen. This travels to it. The flat timeline
 * doesn't need it, because the browser scrolls to what has the focus there.
 */
export default function TimelineFocus() {
  useEffect(() => {
    const section = document.getElementById("timeline");
    const stage = section?.querySelector(".road-stage");
    if (!section || !stage) return;

    const follow = ({ target }: FocusEvent) => {
      if (!(target instanceof HTMLElement)) return;
      if (!target.matches(".road-label:focus-visible")) return;
      if (getComputedStyle(stage).position !== "sticky") return;

      // The same sums as in motion.css, for a label 300 pixels of road away.
      const style = getComputedStyle(target);
      const [from, start, stop, length] = ["--from", "--start", "--stop", "--length"].map(
        (name) => Number(style.getPropertyValue(name)),
      );
      const progress = (from + start - 300) / (length - stop + start);
      window.scrollTo({
        top:
          section.getBoundingClientRect().top +
          window.scrollY +
          Math.min(Math.max(progress, 0), 1) * (section.offsetHeight - window.innerHeight),
        behavior: "instant",
      });
    };

    section.addEventListener("focusin", follow);
    return () => section.removeEventListener("focusin", follow);
  }, []);

  return null;
}
