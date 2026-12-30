import type { CSSProperties } from "react";
import CopyEmail from "@/components/copy-email";
import { email, socials } from "@/lib/contact";

/** The end of the home page: an invitation to write, and the social links. */
export default function ContactFooter() {
  return (
    <footer
      id='contact'
      className='deck bg-black px-gutter pb-8 pt-[clamp(80px,7cqw,120px)] text-paper'>
      <div className='uncovered mx-auto flex max-w-[1200px] flex-col gap-8'>
        <h2 data-anim='' className='unmask text-balance text-section'>
          Tell me what you want to build.
        </h2>
        <div
          data-anim=''
          style={{ "--i": 2 } as CSSProperties}
          className='rise flex flex-wrap items-center gap-x-7 gap-y-4'>
          <a
            href={`mailto:${email}`}
            className='hit text-[clamp(22px,3.1cqw,44px)] font-semibold leading-[1.2] tracking-[-0.03em] text-link-dark'>
            {email}
          </a>
          <CopyEmail />
        </div>
        <div className='mt-[clamp(40px,4cqw,64px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-rule-dark pt-5 text-[15px] text-night-text'>
          <p>© {new Date().getFullYear()} Kent John Jordan</p>
          <div className='flex flex-wrap gap-x-7 text-paper'>
            {socials.map(({ label, href }) => (
              <a key={label} href={href} className='flex min-h-11 items-center'>
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
