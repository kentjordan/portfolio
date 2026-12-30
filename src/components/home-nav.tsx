"use client";
import { useEffect, useRef, useState } from "react";
import GlassSurface from "@/components/glass-surface";
import Logo from "@/components/logo";
import { FloatingNav, barClass, pillClass } from "@/components/site-nav";

const links = [
  { id: "work", label: "Work" },
  { id: "ai", label: "AI" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
];

/** Where the marker sits, and which section it marks. */
interface Marker {
  id: string;
  left: number;
  width: number;
}

/** The home page's bar. A marker glides to the section being read. */
export default function HomeNav() {
  const barRef = useRef<HTMLDivElement>(null);
  const [marker, setMarker] = useState<Marker>();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let current: string | undefined;

    const update = () => {
      const link = bar.querySelector<HTMLElement>(`a[href="#${current}"]`);
      setMarker(
        current && link
          ? { id: current, left: link.offsetLeft, width: link.offsetWidth }
          : undefined,
      );
    };

    // A section is being read while it crosses a line 40% down the window.
    const reading = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) current = target.id;
          else if (current === target.id) current = undefined;
        }
        update();
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) reading.observe(section);
    });

    const resized = new ResizeObserver(update);
    resized.observe(bar);

    return () => {
      reading.disconnect();
      resized.disconnect();
    };
  }, []);

  return (
    <FloatingNav>
      <div
        ref={barRef}
        data-tone='dark'
        className={`nav-in ${barClass} gap-1 font-medium narrow:w-full narrow:max-w-[420px] narrow:justify-between tiny:gap-0`}>
        <GlassSurface />
        {marker && (
          <span
            aria-hidden
            style={{
              width: marker.width,
              transform: `translateX(${marker.left}px)`,
            }}
            className='marker-in absolute left-0 h-11 rounded-full bg-[var(--glass-marker)] shadow-[inset_0_1px_1px_rgb(255_255_255/.25)] transition-[transform,width] duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none'
          />
        )}
        <a
          href='#top'
          className='relative flex h-11 items-center pl-3.5 pr-5 narrow:hidden'>
          <Logo className='h-5' />
          <span className='sr-only'>Kent Jordan</span>
        </a>
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={marker?.id === id ? "true" : undefined}
            className='relative flex h-11 items-center px-3.5 narrow:px-[9px] tiny:px-[5px]'>
            {label}
          </a>
        ))}
        <a href='#contact' className={`${pillClass} narrow:px-4 tiny:px-3`}>
          Contact
        </a>
      </div>
    </FloatingNav>
  );
}
