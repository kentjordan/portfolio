import type { CSSProperties } from "react";
import ListenButton from "@/components/listen-button";
import LitWords, { countWords } from "@/components/lit-words";

const summary =
  "I also help startups and companies make product decisions: how a feature affects user retention, how to keep compute and storage costs within budget, and how to shorten the development timeline.";

/**
 * The short bio. The recording under it reads an earlier, longer version of the
 * same story, which is why the button says so.
 */
export default function About() {
  return (
    <section id='about' className='deck px-gutter pb-section pt-anchor'>
      <div className='under mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-x-[72px] gap-y-9'>
        <h2
          data-anim=''
          className='unmask plane far text-balance text-[clamp(40px,5cqw,72px)] font-semibold leading-[1.04] tracking-[-0.042em]'>
          I’m not a typical full&#8209;stack developer.
        </h2>
        <div className='plane near flex flex-col gap-6 pt-2'>
          <p
            style={{ "--n": countWords(summary) } as CSSProperties}
            className='lit text-[clamp(21px,1.9cqw,26px)] font-semibold leading-[1.36] tracking-[-0.02em]'>
            <LitWords>{summary}</LitWords>
          </p>
          <p data-anim='' className='rise text-[19px] leading-[1.48] text-muted'>
            I’m a Filipino developer based in Bacolod City, Philippines. I take
            ownership of a project from the first plan to the final release. I
            keep clients informed, respect budgets and deadlines, and base each
            decision on what is best for the users and the business. Beyond
            development, I keep exploring quantitative finance, machine
            learning, and agentic AI.
          </p>
          <ListenButton />
        </div>
      </div>
    </section>
  );
}
