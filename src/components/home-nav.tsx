"use client";
import { useEffect, useRef, useState } from "react";
import GlassSurface from "@/components/glass-surface";
import HomeMenu from "@/components/home-menu";
import Logo from "@/components/logo";
import { FloatingNav, barClass, pillClass } from "@/components/site-nav";

/** The phone menu has room for all of them. The bar leaves out `menuOnly`. */
const links = [
  { id: "work", label: "Work" },
  { id: "ai", label: "AI" },
  { id: "certificates", label: "Certificates", menuOnly: true },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
];

/** Where the marker sits. */
interface Marker {
  left: number;
  width: number;
}

/**
 * The home page's bar. A marker glides to the section being read. On phones the
 * links are in a menu instead.
 */
export default function HomeNav() {
  const barRef = useRef<HTMLDivElement>(null);
  const [marker, setMarker] = useState<Marker>();
  const [reading, setReading] = useState<string>();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let current: string | undefined;

    const update = () => {
      const link = bar.querySelector<HTMLElement>(`:scope > a[href="#${current}"]`);
      setReading(current);
      // The links have no width on phones, where they're hidden.
      setMarker(
        current && link?.offsetWidth
          ? { left: link.offsetLeft, width: link.offsetWidth }
          : undefined,
      );
    };

    // A section is being read while it crosses a line 40% down the window.
    const observer = new IntersectionObserver(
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
      if (section) observer.observe(section);
    });

    const resized = new ResizeObserver(update);
    resized.observe(bar);

    return () => {
      observer.disconnect();
      resized.disconnect();
    };
  }, []);

  return (
    <FloatingNav>
      <div
        ref={barRef}
        data-tone='dark'
        className={`nav-in ${barClass} gap-1 font-medium narrow:w-full narrow:max-w-[420px] narrow:justify-between`}>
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
          className='relative flex h-11 items-center pl-3.5 pr-5'>
          <Logo className='h-5' />
          <span className='sr-only'>Kent Jordan</span>
        </a>
        {links.filter(({ menuOnly }) => !menuOnly).map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={reading === id ? "true" : undefined}
            className='relative flex h-11 items-center px-3.5 narrow:hidden'>
            {label}
          </a>
        ))}
        <a href='#contact' className={`${pillClass} narrow:hidden`}>
          Contact
        </a>
        <HomeMenu links={links} current={reading} />
      </div>
    </FloatingNav>
  );
}
