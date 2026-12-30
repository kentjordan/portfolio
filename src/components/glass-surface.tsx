"use client";
import { useEffect, useId, useRef, useState } from "react";
import { backdropBrightness } from "@/lib/backdrop-tone";
import { glassMap } from "@/lib/glass-map";

/** How far light is bent at the very edge, in pixels, for each color. */
const BEND = { red: 46, green: 42, blue: 38 };

/** Keeps one color of the picture, so each can be bent by its own amount. */
const only = {
  red: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  green: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  blue: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0",
};
const colors = ["red", "green", "blue"] as const;

/**
 * The glass behind a `.glass` element. Put it inside one, first.
 *
 * It sets the parent's data-tone to "light" or "dark" to suit what's behind it.
 * In Chromium browsers it also bends the page at its edges, through an SVG
 * filter. Others can't filter a backdrop with SVG, so they show the frosted
 * version in globals.css.
 */
export default function GlassSurface() {
  const ref = useRef<HTMLDivElement>(null);
  const id = `glass-${useId().replace(/\W/g, "")}`;
  const [lens, setLens] = useState<{ width: number; height: number; map: string }>();

  useEffect(() => {
    const surface = ref.current;
    if (!surface) return;
    const chromium = "userAgentData" in navigator;
    const solid = window.matchMedia("(prefers-reduced-transparency: reduce)");
    if (!chromium || solid.matches) return;

    const observer = new ResizeObserver(() => {
      const width = surface.offsetWidth;
      const height = surface.offsetHeight;
      const map = width && height ? glassMap(width, height) : undefined;
      setLens(map ? { width, height, map } : undefined);
    });
    observer.observe(surface);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Don't call this "glass": Tailwind reads a "!" before it as a class name.
    const parent = ref.current?.parentElement;
    if (!parent) return;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const update = () => {
      timer = undefined;
      // The phone menu covers the page, so there's nothing to read behind the bar.
      if (document.querySelector("dialog[open]")) return;
      const light = parent.dataset.tone === "light";
      // The gap between the two limits stops it flickering at a boundary.
      const next = backdropBrightness(parent) > (light ? 0.42 : 0.58);
      if (next !== light) parent.dataset.tone = next ? "light" : "dark";
    };
    const schedule = () => {
      timer ??= setTimeout(update, 80);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // It doesn't bubble, so it's caught on the way down.
    document.addEventListener("close", schedule, true);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("close", schedule, true);
    };
  }, []);

  return (
    <>
      <div
        ref={ref}
        aria-hidden
        style={
          lens && {
            backdropFilter: `blur(5px) url(#${id}) saturate(1.8)`,
          }
        }
        className='glass-surface'
      />
      {lens && (
        <svg aria-hidden className='absolute size-0'>
          <filter
            id={id}
            x='0'
            y='0'
            width={lens.width}
            height={lens.height}
            filterUnits='userSpaceOnUse'
            colorInterpolationFilters='sRGB'>
            <feImage
              href={lens.map}
              x='0'
              y='0'
              width={lens.width}
              height={lens.height}
              preserveAspectRatio='none'
              result='map'
            />
            {colors.map((color) => [
              <feDisplacementMap
                key={`${color}-bend`}
                in='SourceGraphic'
                in2='map'
                scale={BEND[color]}
                xChannelSelector='R'
                yChannelSelector='G'
              />,
              <feColorMatrix
                key={`${color}-only`}
                values={only[color]}
                result={color}
              />,
            ])}
            <feBlend in='red' in2='green' mode='screen' result='red-green' />
            <feBlend in='red-green' in2='blue' mode='screen' />
          </filter>
        </svg>
      )}
    </>
  );
}
