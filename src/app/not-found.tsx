import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageNav } from "@/components/site-nav";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageNav />
      <main className='flex min-h-svh flex-col items-start justify-center gap-7 bg-black px-gutter py-28 text-paper'>
        <h1 className='enter max-w-[12em] text-balance text-section'>
          I couldn’t find that page.
        </h1>
        <p
          style={{ "--i": 1 } as CSSProperties}
          className='enter max-w-[32em] text-[21px] leading-[1.4] text-night-text'>
          The link may be old, or the address may have a typo.
        </p>
        <Link
          href='/#work'
          style={{ "--i": 2 } as CSSProperties}
          className='enter btn bg-action text-white'>
          See my work
        </Link>
      </main>
    </>
  );
}
