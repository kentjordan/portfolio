import type { CSSProperties } from "react";
import { MapPin } from "lucide-react";
import Portrait from "@/assets/work/portrait.webp";
import LiquidChrome from "@/components/liquid-chrome";
import SkeletonImage from "@/components/skeleton-image";

export default function Hero() {
  return (
    <header
      id='top'
      // --portrait is the portrait's width. It shrinks in a short window, so the
      // buttons below it are on screen when the page opens: what's left of the
      // window's height after the name, location, text and buttons, over the
      // .605 of the width that shows above the text.
      style={
        {
          "--top": "clamp(84px, 12.5svh, 108px)",
          "--portrait":
            "clamp(min(495px, 69svh), min(52.9cqw, (100svh - var(--top) - 6.2cqw - 174px) / .605), 1058px)",
        } as CSSProperties
      }
      className='relative overflow-hidden bg-black px-5 pb-14 pt-[--top] text-center text-paper'>
      {/* Dimmed, so the name reads over its brightest bands. The fade below the
          portrait hides its lower edge. */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-x-0 top-0 h-[clamp(560px,52cqw,1040px)] opacity-50'>
        <LiquidChrome speed={0.12} thickness={1.5} roughness={0.15} exposure={0.8} maxDevicePixelRatio={1.5} />
      </div>
      <h1 className='sink relative whitespace-nowrap text-[clamp(38px,9.6cqw,176px)] font-semibold leading-[.9] tracking-[-0.05em]'>
        <span className='hero-word inline-block'>Kent</span>{" "}
        <span
          style={{ "--i": 1 } as CSSProperties}
          className='hero-word inline-block'>
          John
        </span>{" "}
        <span
          style={{ "--i": 2 } as CSSProperties}
          className='hero-word inline-block'>
          Jordan
        </span>
      </h1>
      {/* The portrait overlaps the name. Centered with left/translate so it
          stays centered on phones narrower than its smallest size. */}
      <div className='behind relative left-1/2 mt-[-2.4cqw] w-[--portrait] -translate-x-1/2'>
        <div className='recede'>
          <SkeletonImage
            src={Portrait}
            alt='Black and white portrait of Kent John Jordan in a dark shirt, looking to the right'
            preload
            sizes='(min-width: 2000px) 1058px, (min-width: 935px) 53vw, 495px'
            className='hero-portrait w-full'
          />
        </div>
        <div
          aria-hidden
          className='absolute inset-x-[-100cqw] bottom-[-1px] top-[52%] bg-[linear-gradient(to_bottom,rgb(0_0_0/0),rgb(0_0_0/.62)_38%,rgb(0_0_0/.93)_59%,#000_72%)] after:absolute after:inset-x-0 after:top-[calc(100%-1px)] after:h-[600px] after:bg-black'
        />
      </div>
      {/* Over the chest, below the collar. */}
      <div
        style={{ "--after": "650ms" } as CSSProperties}
        className='ahead relative mt-[calc(var(--portrait)*-.249)] flex flex-col items-center gap-5'>
        <p className='enter -mb-2 flex items-center gap-1.5 text-[17px] leading-5 tracking-[-0.015em]'>
          <MapPin aria-hidden className='size-[17px]' />
          Bacolod City, Philippines
        </p>
        <p
          style={{ "--i": 1 } as CSSProperties}
          className='enter max-w-[35em] text-balance text-[clamp(19px,1.55cqw,24px)] font-semibold leading-[1.2] tracking-[-0.025em]'>
          A Filipino full-stack developer and AI engineer turning ideas into
          software customers love.{" "}
          <span className='text-night-text'>
            Obsessed with quant finance, machine learning, and agentic AI.
          </span>
        </p>
        <div
          style={{ "--i": 2 } as CSSProperties}
          className='enter flex flex-wrap justify-center gap-3'>
          <a href='#work' className='btn bg-action text-white'>
            See my work
          </a>
          <a href='#contact' className='btn bg-night-button text-paper'>
            Email me
          </a>
        </div>
      </div>
    </header>
  );
}
