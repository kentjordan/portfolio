"use client";
import {
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import Logo from "@/components/logo";

/** Two lines, which `.menu` crosses into an X. */
const Lines = () => (
  <span aria-hidden className='menu-lines'>
    <i />
    <i />
  </span>
);

/** False on the server and until the page's code runs, then true. */
const never = () => () => {};
const useReady = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );

const buttonClass =
  "flex size-11 items-center justify-center rounded-full active:opacity-60";

/**
 * The phone version of the home page's links: a button for the bar, and the
 * menu it opens over the whole screen. The menu's first row sits exactly where
 * the bar is, so the logo and the button seem to stay in place.
 */
export default function HomeMenu({
  links,
  current,
}: {
  links: Array<{ id: string; label: string }>;
  current?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<"closed" | "open" | "closing">("closed");
  const ready = useReady();

  const open = () => {
    ref.current?.showModal();
    setState("open");
  };
  // A link has already jumped to its section by the time the menu is gone.
  const close = () => {
    // With reduced motion there's no animation to wait for.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      ref.current?.close();
    else setState("closing");
  };

  return (
    <>
      <button
        type='button'
        aria-label={ready ? "Open menu" : "Loading menu"}
        aria-busy={!ready}
        disabled={!ready}
        aria-haspopup='dialog'
        aria-expanded={state === "open"}
        onClick={open}
        className={`${buttonClass} hidden narrow:flex`}>
        {/* A tap does nothing before then, so it has to look that way. */}
        {ready ? <Lines /> : <span aria-hidden className='menu-spinner' />}
      </button>

      <dialog
        ref={ref}
        aria-label='Menu'
        data-state={state}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => setState("closed")}
        onAnimationEnd={(event) => {
          if (state === "closing" && event.target === event.currentTarget)
            ref.current?.close();
        }}
        className='menu m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-black text-paper [--logo-accent:#3f9eff] backdrop:bg-transparent'>
        <div className='mx-auto flex min-h-full max-w-[452px] flex-col px-4 pb-6 pt-3.5'>
          <div className='flex h-[54px] flex-none items-center justify-between p-[5px] pl-2'>
            <a
              href='#top'
              onClick={close}
              className='flex h-11 items-center pl-3.5 pr-5'>
              <Logo className='h-5' />
              <span className='sr-only'>Kent John Jordan</span>
            </a>
            <button
              type='button'
              aria-label='Close menu'
              onClick={close}
              className={buttonClass}>
              <Lines />
            </button>
          </div>

          {/* At the bottom, within reach of a thumb. */}
          <ul className='mt-auto pb-7 pl-[22px] pt-8'>
            {links.map(({ id, label }, i) => (
              <li
                key={id}
                style={{ "--i": 1 + i / 2 } as CSSProperties}
                className='enter'>
                <a
                  href={`#${id}`}
                  onClick={close}
                  aria-current={current === id ? "true" : undefined}
                  className='block py-2.5 text-[44px] font-semibold leading-[1.08] tracking-[-0.042em] aria-[current]:text-link-dark tiny:text-[38px]'>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href='#contact'
            onClick={close}
            style={{ "--i": 1 + links.length / 2 } as CSSProperties}
            className='enter btn flex-none bg-paper text-ink'>
            Contact
          </a>
        </div>
      </dialog>
    </>
  );
}
