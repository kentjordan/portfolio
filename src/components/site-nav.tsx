import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import GlassSurface from "@/components/glass-surface";
import Logo from "@/components/logo";

export const barClass =
  "glass flex h-[54px] items-center rounded-full p-[5px] pl-2 text-[15px]";
export const pillClass =
  "btn h-11 min-h-0 bg-[var(--glass-pill)] px-5 text-[color:var(--glass-pill-ink)]";

/** Holds a bar that floats over the page: zero height, so it takes no space. */
export function FloatingNav({ children }: { children: ReactNode }) {
  return (
    <nav
      aria-label='Main'
      className='sticky top-3.5 z-20 flex h-0 justify-center px-4'>
      {children}
    </nav>
  );
}

/** Every page's bar but the home page's: one link, back to the home page. */
export function PageNav() {
  return (
    <FloatingNav>
      <Link
        href='/'
        data-tone='dark'
        className='glass flex h-[54px] items-center gap-2.5 rounded-full pl-4 pr-6 text-[15px] font-semibold'>
        <GlassSurface />
        <ChevronLeft aria-hidden size={20} />
        <span className='sr-only'>Back to </span>
        <Logo className='h-[18px]' />
        Kent Jordan
      </Link>
    </FloatingNav>
  );
}
