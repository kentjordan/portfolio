import { ArrowDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import TimelineFocus from "@/components/timeline-focus";
import { placeTimeline } from "@/lib/timeline";
import { timeline, type TimelineKind } from "@/models/timeline";

/** The line colors. All are at least 7:1 on black. */
const kinds: Record<TimelineKind, { name: string; color: string }> = {
  school: { name: "School", color: "#f5f5f7" },
  work: { name: "Work", color: "#3f9eff" },
  project: { name: "Project", color: "#30d158" },
  award: { name: "Certificate or award", color: "#ffd60a" },
};

const { entries, years, length, reach } = placeTimeline(timeline);

/**
 * A road from 2017 to now, with a line for everything that took a while. Things
 * that happened at the same time run side by side. Scrolling travels along it.
 * With reduced motion, and in browsers that can't tie motion to the scroll, it's
 * a flat timeline instead: globals.css has that one, motion.css the 3D. Every
 * label is a link.
 */
export default function Timeline() {
  return (
    <section
      id='timeline'
      style={{ "--length": length, "--reach": reach } as CSSProperties}
      className='road deck bg-black text-paper'>
      <TimelineFocus />
      <div className='road-stage under'>
        <div className='road-head px-gutter pt-anchor'>
          <div className='mx-auto flex max-w-[1200px] flex-wrap items-end justify-between gap-x-12 gap-y-3'>
            <h2 data-anim='' className='unmask text-section'>
              Timeline
            </h2>
            <div className='max-w-[29em] text-[15px] leading-[1.4] text-night-text'>
              <p>Lines that run side by side were happening at the same time.</p>
              <ul className='mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5'>
                {Object.values(kinds).map(({ name, color }) => (
                  <li key={name} className='flex items-center gap-2'>
                    <i
                      aria-hidden
                      style={{ background: color }}
                      className='size-2 rounded-full'
                    />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {/* In the bottom right corner all the way. It's before the labels, so a
            keyboard can skip them too. */}
        <div className='road-skip'>
          <a
            href='#about'
            className='btn h-11 min-h-0 gap-1.5 bg-night-button pl-5 pr-4 text-[15px] text-paper'>
            Skip<span className='sr-only'> the timeline</span>
            <ArrowDown aria-hidden size={16} />
          </a>
        </div>
        <div className='road-view'>
          <div aria-hidden className='road-years'>
            {years.map(({ year, at }, i) => (
              <div
                key={year}
                style={{ "--from": at, "--next": years[i + 1]?.at } as CSSProperties}
                className='road-year'>
                {year}
              </div>
            ))}
            <div
              style={{ "--from": length } as CSSProperties}
              className='road-year road-now'>
              Now
            </div>
          </div>
          <div className='road-world'>
            <ol className='road-list'>
              {entries.map(({ title, when, kind, label, href, from, to, lane, side }) => (
                <li
                  key={title}
                  style={
                    {
                      "--from": from,
                      "--to": to,
                      "--lane": lane,
                      "--side": side,
                      "--color": kinds[kind].color,
                    } as CSSProperties
                  }
                  data-ongoing={to === length || undefined}
                  className='road-entry'>
                  <i aria-hidden className='road-line' />
                  <i aria-hidden className='road-arm' />
                  <i aria-hidden className='road-dot' />
                  {/* Not prefetched: all of them are on screen at once, most
                      of them too far away to see. */}
                  <Link
                    href={href}
                    prefetch={false}
                    data-side={side < 0 ? "left" : "right"}
                    className='road-label'>
                    <h3 className='road-title'>
                      {title}&nbsp;
                      <ChevronRight aria-hidden className='road-chevron' />
                    </h3>
                    <p className='road-when'>
                      {when}&nbsp;<span aria-hidden>·</span> {label}
                    </p>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
