import type { CSSProperties } from "react";
import Portrait from "@/assets/work/portrait.webp";
import SkeletonImage from "@/components/skeleton-image";

export default function Hero() {
  return (
    <header
      id='top'
      className='relative overflow-hidden bg-black px-5 pb-14 pt-[92px] text-center text-paper'>
      <h1 className='sink whitespace-nowrap text-[clamp(60px,16.8cqw,300px)] font-semibold leading-[.84] tracking-[-0.058em]'>
        <span className='hero-word inline-block'>Kent</span>{" "}
        <span
          style={{ "--i": 1 } as CSSProperties}
          className='hero-word inline-block'>
          Jordan
        </span>
      </h1>
      {/* The portrait overlaps the name. Centered with left/translate so it
          stays centered on phones narrower than its smallest size. */}
      <div className='behind relative left-1/2 mt-[-3.6cqw] w-[clamp(430px,46cqw,920px)] -translate-x-1/2'>
        <div className='recede'>
          <SkeletonImage
            src={Portrait}
            alt='Black and white portrait of Kent Jordan in a dark shirt, looking to the right'
            preload
            sizes='(min-width: 2000px) 920px, (min-width: 935px) 46vw, 430px'
            className='hero-portrait w-full'
          />
        </div>
        <div
          aria-hidden
          className='absolute inset-x-[-2%] bottom-[-1px] top-[46%] bg-[linear-gradient(to_bottom,rgb(0_0_0/0),rgb(0_0_0/.5)_34%,rgb(0_0_0/.92)_62%,#000_80%)]'
        />
      </div>
      <div
        style={{ "--after": "650ms" } as CSSProperties}
        className='ahead relative mt-[clamp(-250px,-10.6cqw,-96px)] flex flex-col items-center gap-7'>
        <p className='enter max-w-[23em] text-balance text-[clamp(22px,2.3cqw,34px)] font-semibold leading-[1.2] tracking-[-0.025em]'>
          A full-stack developer and AI engineer turning ideas into software
          customers love.{" "}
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
