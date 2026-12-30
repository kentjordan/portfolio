import type { ReactNode } from "react";
import Link from "next/link";
import { email } from "@/lib/contact";

/** The end of a project or certificate page: where to go next, and the email. */
export default function PageFooter({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <footer className='bg-paper px-gutter pb-7 pt-[clamp(56px,6cqw,96px)]'>
      <div className='mx-auto max-w-[1120px]'>
        <p className='mb-1.5 text-[19px] text-muted'>{label}</p>
        <Link
          href={href}
          data-anim=''
          className='unmask inline-block text-[clamp(36px,5.2cqw,76px)] font-semibold leading-[1.06] tracking-[-0.044em] text-link'>
          {children}
        </Link>
        <div className='mt-[clamp(48px,5cqw,80px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-rule pt-4 text-[15px] text-muted'>
          <p>© {new Date().getFullYear()} Kent John Jordan</p>
          <a
            href={`mailto:${email}`}
            className='flex min-h-11 items-center text-ink'>
            {email}
          </a>
        </div>
      </div>
    </footer>
  );
}
