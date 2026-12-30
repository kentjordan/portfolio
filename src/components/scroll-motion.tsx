"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Plays each [data-anim] element once, when it scrolls into view. Only elements
 * still below the screen are made to wait, so nothing on screen blinks out and
 * nothing is hidden if this never runs. The motion itself is in motion.css.
 */
export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.anim = "play";
          observer.unobserve(target);
        }
      },
      // The huge top margin counts what's above the screen as arrived. Without it,
      // a fast scroll or a jump leaves what it skipped hidden.
      { rootMargin: "99999px 0px -10% 0px" },
    );

    document.querySelectorAll<HTMLElement>("[data-anim]").forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.dataset.anim = "wait";
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
