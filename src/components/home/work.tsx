import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import CliembEmergency from "@/assets/work/cliemb/app-emergency.webp";
import CovidWorld from "@/assets/work/covid-tracker/app-world.webp";
import KleenerCleanup from "@/assets/work/kleener/smart-cleanup.webp";
import LaSearchChat from "@/assets/work/lasearch/card-chat.webp";
import LaSearchInsights from "@/assets/work/lasearch/card-insights.webp";
import PahaposHome from "@/assets/work/pahapos/app-home.webp";
import PahaposOrder from "@/assets/work/pahapos/app-order.webp";
import SentProfile from "@/assets/work/sent/card.webp";
import WolabDiff from "@/assets/work/wolab/diff.webp";
import PhoneFrame from "@/components/phone-frame";
import SkeletonImage from "@/components/skeleton-image";
import AI from "./ai";
import { card, links, smallRow, smallCard, swipe, underlined } from "./card-styles";
import ProjectLink from "./project-link";

/**
 * The smaller projects. One without an `id` has no page of its own, so the
 * timeline links to its `anchor` here.
 */
const moreProjects = [
  { id: "go-explore", name: "Go Explore Batangas", year: 2023, text: "A guide to beaches, resorts, nature trips, and festivals." },
  { id: "ptd", name: "Peach Tree Designs", year: 2023, text: "A portfolio that a US level-design studio updates on its own." },
  { id: "kabsahi-cart", name: "Kabsahi Cart", year: 2023, text: "A concept ordering experience for a restaurant." },
  { id: "bs-visualizer", name: "Binary Search Visualizer", year: 2022, text: "See each step cut the list in half." },
  { id: "calculator", name: "Calculator", year: 2021, text: "Follows the order of operations, so 2 + 3 × 4 gives you 14." },
  { anchor: "vr-campus-explorer", name: "VR Campus Explorer", year: 2019, text: "A VR app for exploring the STI College Lipa campus." },
];

const rowOfTwo = `${swipe} grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-5`;

// Every card here is its text, then a picture that runs off the bottom. The card
// clips it, and mt-auto lines up the pictures of cards side by side.
const cardText = "flex flex-col gap-3.5 px-12 pb-8 pt-11 narrow:px-6 narrow:py-8";
const cardTitle =
  "text-[clamp(30px,2.9cqw,40px)] font-semibold leading-[1.1] tracking-[-0.034em]";
// The same for the row of three.
const smallText = "flex flex-col gap-3 px-[34px] pb-8 pt-9 narrow:px-6 narrow:py-8";
const smallTitle =
  "text-[clamp(26px,2.2cqw,30px)] font-semibold leading-[1.15] tracking-[-0.03em]";
const smallArt = "mt-auto h-[360px] px-[34px] narrow:px-6";

/** Only the top of this phone shows, so its frame has no bottom. */
function PhoneTop({ children }: { children: ReactNode }) {
  return (
    <div className='from-below plane mx-auto w-[282px] max-w-full rounded-t-[48px] bg-device px-2.5 pt-2.5 [--depth:20px]'>
      <div
        data-anim=''
        className='relative h-[400px] overflow-hidden rounded-t-[38px]'>
        {children}
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section
      id='work'
      className='deck bg-paper px-[clamp(12px,2.4cqw,32px)] pb-section pt-anchor'>
      <div className='under mx-auto flex max-w-[1320px] flex-col gap-5'>
        <h2
          data-anim=''
          className='unmask plane far mb-[clamp(24px,3cqw,44px)] px-[clamp(8px,4.2cqw,60px)] text-section'>
          Featured work
        </h2>

        <div className={rowOfTwo}>
          <article
            id='pahapos'
            className={`${card} bg-[#d32f2f] text-white [--focus:#fff]`}>
            <div className={cardText}>
              <h3 className={cardTitle}>Pahapos</h3>
              <p className='text-lead'>
                A local food delivery app, live on the App Store and Google
                Play.
              </p>
              <p>
                I co-founded it and built the web app. People now order from
                more than 90 merchants.
              </p>
              <div className={links}>
                <a
                  href='https://www.pahapos.com'
                  className={`card-link ${underlined}`}>
                  Visit pahapos.com
                </a>
                <ProjectLink id='pahapos' name='Pahapos' className={underlined} />
              </div>
            </div>
            <div className='phones'>
              <PhoneFrame
                screen={{
                  src: PahaposHome,
                  alt: "Pahapos app home screen with nearby restaurants in Hinigaran",
                }}
                sizes='270px'
                className='phone-back from-below plane rounded-[42px] [--depth:-20px] [--travel:210px] [--turn:-7deg] p-[9px] [&>img]:rounded-[33px]'
              />
              <PhoneFrame
                screen={{
                  src: PahaposOrder,
                  alt: "Pahapos app screen for ordering Ensaladang Talong at 230 pesos",
                }}
                sizes='326px'
                className='phone-front from-below plane rounded-[48px] [--depth:30px] [--travel:130px] [--turn:5deg] [&>img]:rounded-[38px]'
              />
            </div>
          </article>

          <article
            id='lasearch'
            className={`${card} bg-[#016630] text-white [--focus:#fff]`}>
            <div className={cardText}>
              <h3 className={cardTitle}>LaSearch AI</h3>
              <p className='text-lead'>
                Best Thesis, University of St. La Salle, 2026
              </p>
              <p>
                An LLM with RAG that finds thesis papers and links to the right
                page. I led the group and coded the technical side.
              </p>
              <div className={links}>
                <ProjectLink
                  id='lasearch'
                  name='LaSearch AI'
                  className={underlined}
                />
              </div>
            </div>
            {/* The answer, with a chat about one paper in front of it. They fill
                the height that the row leaves under the text. */}
            <div
              data-anim=''
              className='relative aspect-[13/8] min-h-[340px] flex-auto'>
              <div className='plane absolute inset-y-0 left-12 right-0 [--depth:8px] narrow:left-6 narrow:right-auto narrow:w-[155%]'>
                <SkeletonImage
                  src={LaSearchInsights}
                  alt='LaSearch AI answer about AI in universities, where every point links to a page of a paper'
                  sizes='(min-width: 945px) 800px, (min-width: 641px) 110vw, 920px'
                  className='h-[calc(100%+40px)] w-full rounded-tl-2xl object-cover object-left-top'
                />
                {/* Marks one of those links, in pixels of the picture. */}
                <svg
                  viewBox='0 0 1470 1000'
                  preserveAspectRatio='xMinYMin slice'
                  aria-hidden
                  className='absolute left-0 top-0 h-[calc(100%+40px)] w-full mix-blend-multiply'>
                  <path
                    className='marker'
                    pathLength={1}
                    d='M412 236H1356'
                    stroke='#ffd60a'
                    strokeWidth='26'
                  />
                </svg>
              </div>
              <div className='from-below plane absolute right-6 top-[38%] w-[max(58%,300px)] [--depth:26px] [--travel:90px] narrow:-bottom-10 narrow:right-4 narrow:top-auto narrow:w-[min(80%,300px)]'>
                <SkeletonImage
                  src={LaSearchChat}
                  alt='LaSearch AI chat, asked what the researchers of one paper found and what the gaps are'
                  sizes='(min-width: 945px) 380px, (min-width: 641px) 56vw, 300px'
                  className='w-full rounded-2xl bg-white shadow-[0_0_0_1px_rgb(120_120_128/.28),0_18px_48px_rgb(0_0_0/.2)] narrow:rounded-xl'
                />
              </div>
            </div>
          </article>
        </div>

        <div className={rowOfTwo}>
          <article
            id='wolab'
            className={`${card} bg-[#131417] text-paper`}>
            <div className={cardText}>
              <h3 className={cardTitle}>wolab</h3>
              <p className='text-lead'>
                An agentic-first working environment for data, made for Mac.
              </p>
              <p className='text-[#b8b8bd]'>
                Claude Code edits your notebooks, and you accept or revert each
                change.
              </p>
              <div className={links}>
                <a
                  href='https://github.com/kentjordan/wolab'
                  className={`card-link ${underlined}`}>
                  wolab on GitHub
                </a>
                <ProjectLink id='wolab' name='wolab' className={underlined} />
              </div>
            </div>
            <div className='mt-auto aspect-[9/5] min-h-[230px] pl-[clamp(24px,3.4cqw,48px)]'>
              {/* Wider than the card, so the code is large enough to read. */}
              <SkeletonImage
                src={WolabDiff}
                alt='wolab with a notebook open and Claude Code changes shown as a diff with Accept and Revert'
                sizes='(min-width: 945px) 760px, 120vw'
                className='from-right plane h-[calc(100%+40px)] w-[125%] max-w-none rounded-tl-[14px] object-cover object-left-top shadow-[0_0_0_1px_#45464c] [--depth:36px]'
              />
            </div>
          </article>

          <article id='kleener' className={`${card} bg-[#cfe2fb]`}>
            <div className={cardText}>
              <h3 className={cardTitle}>Kleener</h3>
              <p className='text-lead'>
                See what’s taking up space on your Mac, and safely get it back.
              </p>
              <p className='text-[#43474f]'>
                Free and open source, and it never connects to the internet.
              </p>
              <div className={`${links} text-[#0052ad]`}>
                <a
                  href='https://github.com/kentjordan/kleener'
                  className='card-link'>
                  Kleener on GitHub
                </a>
                <ProjectLink id='kleener' name='Kleener' />
              </div>
            </div>
            <div className='mt-auto aspect-[9/5] min-h-[230px] pl-[clamp(24px,3.4cqw,48px)]'>
              <div
                data-anim=''
                className='from-below plane relative h-[calc(100%+40px)] overflow-hidden rounded-tl-[14px] [--depth:36px]'>
                <SkeletonImage
                  src={KleenerCleanup}
                  alt='Kleener Smart Cleanup showing 5.1 gigabytes of space to recover'
                  sizes='(min-width: 945px) 610px, 95vw'
                  className='h-full w-full object-cover object-left-top'
                />
                <div
                  aria-hidden
                  className='scan absolute inset-y-0 left-0 w-2/5 border-r-2 border-action bg-gradient-to-r from-action/0 to-action/25'
                />
              </div>
            </div>
          </article>
        </div>

        <div className={smallRow}>
          <article id='cliemb' className={`${smallCard} bg-white`}>
            <div className={smallText}>
              <h3 className={smallTitle}>CLIEMB</h3>
              <p className='text-lead'>
                One tap tells the campus clinic who needs help, where, and how
                urgently.
              </p>
              <p className='text-[#43474f]'>
                I built the mobile app, the clinic dashboard, and the real-time
                backend.
              </p>
              <div className={`${links} text-link`}>
                <ProjectLink id='cliemb' name='CLIEMB' />
              </div>
            </div>
            <div className={smallArt}>
              <PhoneTop>
                <SkeletonImage
                  src={CliembEmergency}
                  alt='CLIEMB app screen with one large red emergency button'
                  sizes='262px'
                  className='w-full'
                />
                {/* Two rings around the emergency button, in percent of the
                    picture's width, since the phone can shrink. */}
                {[0, 1].map((i) => (
                  <div
                    key={i}
                    aria-hidden
                    style={{ "--i": i } as CSSProperties}
                    className='ring absolute left-[20.2%] top-0 mt-[57.8%] aspect-square w-[59.5%] rounded-full border-4 border-[#f0201c]'
                  />
                ))}
              </PhoneTop>
            </div>
          </article>

          <article id='sent' className={`${smallCard} bg-[#1e293b] text-white`}>
            <div className={smallText}>
              <h3 className={smallTitle}>Sent</h3>
              <p className='text-lead'>
                A social app with follows, posts, and real-time chat.
              </p>
              <p className='text-[#c6cdd8]'>
                I built every layer myself, then launched it to real users.
              </p>
              <div className={links}>
                <a
                  href='https://sent-beta.vercel.app/'
                  className={`card-link ${underlined}`}>
                  Open the app
                </a>
                <ProjectLink id='sent' name='Sent' className={underlined} />
              </div>
            </div>
            <div className={smallArt}>
              <SkeletonImage
                src={SentProfile}
                alt='Sent profile page with a first post, “Hello Web!”'
                sizes='420px'
                className='from-below plane mx-auto w-full max-w-[420px] rounded-t-2xl [--depth:20px]'
              />
            </div>
          </article>

          <article
            id='covid-tracker'
            className={`${smallCard} bg-[#1f5a2a] text-white [--focus:#fff]`}>
            <div className={smallText}>
              <h3 className={smallTitle}>COVID 19 Data Tracker</h3>
              <p className='text-lead'>
                Case counts, vaccine progress, and health answers on Android.
              </p>
              <p className='text-[#d3e5d6]'>
                I built it as a freshman in 2020.
              </p>
              <div className={links}>
                <ProjectLink
                  id='covid-tracker'
                  name='COVID 19 Data Tracker'
                  className={underlined}
                />
              </div>
            </div>
            <div className={smallArt}>
              <PhoneTop>
                <SkeletonImage
                  src={CovidWorld}
                  alt='COVID 19 Data Tracker home screen with world case counts and a vaccine tracker'
                  sizes='262px'
                  className='w-full'
                />
              </PhoneTop>
            </div>
          </article>
        </div>

        <AI />

        <div className='settle rounded-card bg-white px-14 pb-[30px] pt-9 narrow:px-6 narrow:py-8'>
          <h3 className='mb-3.5 text-title'>More projects</h3>
          <ul
            data-anim=''
            className='grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-x-14'>
            {moreProjects.map(({ id, anchor, name, year, text }, i) => (
              <li
                key={name}
                id={id ?? anchor}
                style={{ "--i": i } as CSSProperties}
                className='rise relative scroll-mt-[40vh] border-t border-rule-soft py-3.5'>
                <div className='flex justify-between gap-4'>
                  {id ? (
                    <Link
                      href={`/works/${id}`}
                      className='font-semibold text-link after:absolute after:inset-0'>
                      {name}
                    </Link>
                  ) : (
                    <span className='font-semibold'>{name}</span>
                  )}
                  <span className='text-muted'>{year}</span>
                </div>
                <p className='text-muted'>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
