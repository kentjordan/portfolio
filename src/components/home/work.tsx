import type { CSSProperties } from "react";
import Link from "next/link";
import CliembEmergency from "@/assets/work/cliemb/app-emergency.webp";
import CliembLevels from "@/assets/work/cliemb/app-levels.webp";
import KleenerCleanup from "@/assets/work/kleener/smart-cleanup.webp";
import PahaposHome from "@/assets/work/pahapos/app-home.webp";
import PahaposOrder from "@/assets/work/pahapos/app-order.webp";
import WolabDiff from "@/assets/work/wolab/diff.webp";
import PhoneFrame from "@/components/phone-frame";
import SkeletonImage from "@/components/skeleton-image";
import ProjectLink from "./project-link";

/** The smaller projects. One without an `id` has no page of its own. */
const moreProjects = [
  { id: "sent", name: "Sent", year: 2024, text: "A social app with follows, posts, and real-time chat." },
  { id: "go-explore", name: "Go Explore Batangas", year: 2023, text: "A guide to beaches, resorts, nature trips, and festivals." },
  { id: "ptd", name: "Peach Tree Designs", year: 2023, text: "A portfolio that a US level-design studio updates on its own." },
  { id: "kabsahi-cart", name: "Kabsahi Cart", year: 2023, text: "A concept ordering experience for a restaurant." },
  { id: "bs-visualizer", name: "Binary Search Visualizer", year: 2022, text: "See each step cut the list in half." },
  { id: "calculator", name: "Calculator", year: 2021, text: "Follows the order of operations, so 2 + 3 × 4 gives you 14." },
  { id: "covid-tracker", name: "COVID 19 Data Tracker", year: 2020, text: "Case counts, vaccine progress, and health answers on Android." },
  { name: "VR Campus Explorer", year: 2019, text: "A VR app for exploring the STI College Lipa campus." },
];

const underlined = "underline underline-offset-[.25em]";
const smallCardTitle =
  "text-[clamp(30px,2.9cqw,40px)] font-semibold leading-[1.1] tracking-[-0.034em]";

export default function Work() {
  return (
    <section
      id='work'
      className='deck bg-paper px-[clamp(12px,2.4cqw,32px)] pb-section pt-anchor'>
      <div className='under mx-auto flex max-w-[1320px] flex-col gap-5'>
        <h2
          data-anim=''
          className='unmask plane far mb-[clamp(24px,3cqw,44px)] px-[clamp(8px,4.2cqw,60px)] text-section'>
          Recent work
        </h2>

        <article
          id='pahapos'
          className='settle scene scroll-mt-24 flex flex-wrap overflow-hidden rounded-card bg-[#d32f2f] text-white [--focus:#fff]'>
          <div className='flex min-w-0 flex-[1_1_440px] flex-col justify-center gap-5 px-14 py-12 narrow:px-6 narrow:py-8'>
            <h3 className='text-feature'>Pahapos</h3>
            <p className='text-[clamp(21px,1.9cqw,26px)] font-semibold leading-[1.25] tracking-[-0.02em]'>
              A local food delivery app, live on the App Store and Google Play.
            </p>
            <p className='max-w-[34em]'>
              People order from more than 90 merchants in Bacolod, La Carlota,
              Hinigaran, and Himamaylan. With Pasugo, riders also buy from any
              store for you, or bring your package to another town.
            </p>
            <p className='max-w-[34em]'>
              I co-founded it in January 2026 and built the first version, a web
              app where my office mates ordered lunch.
            </p>
            <div className='flex flex-wrap gap-x-6'>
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
              className='phone-front from-below plane rounded-[48px] [--depth:48px] narrow:[--depth:30px] [--travel:130px] [--turn:5deg] [&>img]:rounded-[38px]'
            />
          </div>
        </article>

        <article
          id='wolab'
          className='settle scene scroll-mt-24 flex flex-wrap overflow-hidden rounded-card bg-[#131417] text-paper'>
          <div className='flex min-w-0 flex-[1_1_380px] flex-col justify-center gap-[18px] py-12 pl-14 pr-10 narrow:px-6 narrow:py-8'>
            <h3 className='text-feature'>wolab</h3>
            <p className='text-[clamp(21px,1.9cqw,26px)] font-semibold leading-[1.25] tracking-[-0.02em]'>
              An agentic-first working environment for data, made for Mac.
            </p>
            <p className='text-[#b8b8bd]'>
              Notebooks, data files, and Claude Code in one app. Claude Code
              edits your notebooks, and every change shows up as a diff that you
              accept or revert.
            </p>
            <div className='flex flex-wrap gap-x-6'>
              <a
                href='https://github.com/kentjordan/wolab'
                className={`card-link ${underlined}`}>
                wolab on GitHub
              </a>
              <ProjectLink id='wolab' name='wolab' className={underlined} />
            </div>
          </div>
          <div className='h-[clamp(230px,33cqw,480px)] min-w-0 flex-[1.7_1_480px] overflow-hidden pl-[clamp(16px,1cqw,24px)] pt-[clamp(0px,3.4cqw,48px)]'>
            <SkeletonImage
              src={WolabDiff}
              alt='wolab with a notebook open and Claude Code changes shown as a diff with Accept and Revert'
              sizes='(min-width: 1000px) 820px, 95vw'
              className='from-right plane h-[calc(100%+40px)] w-full rounded-tl-2xl [--depth:clamp(10px,2.6cqw,36px)] object-cover object-left-top shadow-[0_0_0_1px_#45464c]'
            />
          </div>
        </article>

        <div className='grid grid-cols-[repeat(auto-fit,minmax(min(480px,100%),1fr))] gap-5'>
          <article
            id='kleener'
            className='settle scene scroll-mt-24 flex flex-col overflow-hidden rounded-card bg-[#cfe2fb]'>
            <div className='flex flex-col gap-3.5 px-12 pb-8 pt-11 narrow:px-6 narrow:py-8'>
              <h3 className={smallCardTitle}>Kleener</h3>
              <p className='text-lead'>
                See what’s taking up space on your Mac, and safely get it back.
              </p>
              <p className='text-[#43474f]'>
                Free and open source. Every number comes from a real scan,
                nothing is removed until you review it, and the app never
                connects to the internet.
              </p>
              <div className='flex flex-wrap gap-x-6 text-[#0052ad]'>
                <a
                  href='https://github.com/kentjordan/kleener'
                  className='card-link'>
                  Kleener on GitHub
                </a>
                <ProjectLink id='kleener' name='Kleener' />
              </div>
            </div>
            <div className='mt-auto h-[clamp(220px,22cqw,320px)] overflow-hidden pl-[clamp(24px,3.4cqw,48px)]'>
              <div
                data-anim=''
                className='from-below plane relative h-[calc(100%+40px)] overflow-hidden rounded-tl-[14px] [--depth:36px]'>
                <SkeletonImage
                  src={KleenerCleanup}
                  alt='Kleener Smart Cleanup showing 5.1 gigabytes of space to recover'
                  sizes='(min-width: 1040px) 610px, 95vw'
                  className='h-full w-full object-cover object-left-top'
                />
                <div
                  aria-hidden
                  className='scan absolute inset-y-0 left-0 w-2/5 border-r-2 border-action bg-gradient-to-r from-action/0 to-action/25'
                />
              </div>
            </div>
          </article>

          <article
            id='cliemb'
            className='settle scene scroll-mt-24 flex flex-col overflow-hidden rounded-card bg-white'>
            <div className='flex flex-col gap-3.5 px-12 pb-8 pt-11 narrow:px-6 narrow:py-8'>
              <h3 className={smallCardTitle}>CLIEMB</h3>
              <p className='text-lead'>
                One tap tells the campus clinic who needs help, where, and how
                urgently.
              </p>
              {/* The first sentence of the quote; its page has all of it. */}
              <blockquote className='text-[#43474f]'>
                “Kuya Kent did an excellent job on our project because he
                exceeded our expectations and even gave some suggestions to
                enhance the user interface.”{" "}
                <span className='text-muted'>Maria De Castro, client</span>
              </blockquote>
              <ProjectLink
                id='cliemb'
                name='CLIEMB'
                className='self-start text-link'
              />
            </div>
            <div className='mt-auto flex h-[325px] items-start gap-[22px] pl-[clamp(24px,3.4cqw,48px)]'>
              {/* Only the top of each phone shows, so the frames have no bottom. */}
              <div className='from-below plane w-[282px] flex-none [--depth:14px] rounded-t-[48px] bg-device px-2.5 pt-2.5'>
                <div
                  data-anim=''
                  className='relative h-[360px] overflow-hidden rounded-t-[38px] bg-white'>
                  <SkeletonImage
                    src={CliembEmergency}
                    alt='CLIEMB app screen with one large red emergency button'
                    sizes='262px'
                    className='w-full'
                  />
                  {/* Two rings, centered on the emergency button. */}
                  {[0, 1].map((i) => (
                    <div
                      key={i}
                      aria-hidden
                      style={{ "--i": i } as CSSProperties}
                      className='ring absolute left-1/2 top-[229px] -ml-[78px] -mt-[78px] size-[156px] rounded-full border-4 border-[#f0201c]'
                    />
                  ))}
                </div>
              </div>
              <div className='from-below plane mt-11 w-[262px] flex-none rounded-t-[46px] [--depth:42px] [--travel:200px] bg-device px-2.5 pt-2.5'>
                <div className='h-[330px] overflow-hidden rounded-t-[36px]'>
                  <SkeletonImage
                    src={CliembLevels}
                    alt='CLIEMB app screen listing emergency levels'
                    sizes='242px'
                    className='w-full'
                  />
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className='settle rounded-card bg-white px-14 pb-[30px] pt-9 narrow:px-6 narrow:py-8'>
          <h3 className='mb-3.5 text-title'>More projects</h3>
          <ul
            data-anim=''
            className='grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-x-14'>
            {moreProjects.map(({ id, name, year, text }, i) => (
              <li
                key={name}
                id={id}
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
