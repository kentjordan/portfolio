import type { CSSProperties } from "react";
import DigitsCard from "@/assets/work/digits-classification/card.webp";
import LaSearchChat from "@/assets/work/lasearch/card-chat.webp";
import LaSearchInsights from "@/assets/work/lasearch/card-insights.webp";
import RegressionCard from "@/assets/work/lr-visualizer/card.jpg";
import SentimentCard from "@/assets/work/sentiment-analysis/card.webp";
import Donuts from "@/components/illustrations/donuts";
import SkeletonImage from "@/components/skeleton-image";
import ProjectLink from "./project-link";

// Each card is a scene, so the art inside follows it. The small ones lag too.
const card = "rise scene flex min-w-0 flex-col overflow-hidden rounded-card";
const smallCard = `${card} lag flex-[1_1_340px]`;
const smallTitle = "text-[26px] font-semibold leading-[1.15] tracking-[-0.028em]";
const links = "flex flex-wrap gap-x-[22px]";
const underlined = "underline underline-offset-[.25em]";

export default function AI() {
  return (
    <section
      id='ai'
      className='deck bg-black px-[clamp(12px,2.4cqw,32px)] pb-section pt-anchor text-paper'>
      <div className='under mx-auto flex max-w-[1320px] flex-col gap-5'>
        <div className='plane far mb-[clamp(24px,3cqw,44px)] flex flex-col gap-[18px] px-[clamp(8px,4.2cqw,60px)]'>
          <h2 data-anim='' className='unmask max-w-[12em] text-balance text-section'>
            AI and machine learning
          </h2>
          <p className='max-w-[46em] text-pretty text-[21px] leading-[1.4] text-night-text'>
            An award-winning thesis, client work, and apps that I trained and
            shipped myself.
          </p>
        </div>

        <div className='flex flex-wrap gap-5'>
          <article
            id='lasearch'
            data-anim=''
            className={`${card} scroll-mt-24 flex-[7_1_560px] bg-paper text-ink narrow:basis-full`}>
            {/* The answer, with a chat about one paper in front of it. Both run off
                the bottom of the card, and they're sized by the card's width. */}
            <div className='relative min-h-[clamp(350px,42cqw,430px)] flex-1 overflow-hidden'>
              <div className='absolute inset-x-0 left-12 top-10 narrow:left-6 narrow:top-7'>
                <div className='plane relative [--depth:8px] narrow:w-[165%]'>
                  <SkeletonImage
                    src={LaSearchInsights}
                    alt='LaSearch AI answer about AI in universities, where every point links to a page of a paper'
                    sizes='(min-width: 1040px) 720px, (min-width: 641px) 92vw, 600px'
                    className='w-full rounded-tl-2xl shadow-[0_0_0_1px_rgb(120_120_128/.28)]'
                  />
                  {/* Marks one of those links, in pixels of the picture. */}
                  <svg
                    viewBox='0 0 1470 1000'
                    aria-hidden
                    className='absolute inset-0 size-full mix-blend-multiply'>
                    <path
                      className='marker'
                      pathLength={1}
                      d='M412 236H1356'
                      stroke='#ffd60a'
                      strokeWidth='26'
                    />
                  </svg>
                </div>
                <div className='from-below plane absolute right-6 top-0 mt-[24%] w-[58%] [--depth:26px] [--travel:90px] narrow:right-4 narrow:mt-[39%] narrow:w-[80%]'>
                  <SkeletonImage
                    src={LaSearchChat}
                    alt='LaSearch AI chat, asked what the researchers of one paper found and what the gaps are'
                    sizes='(min-width: 1040px) 420px, (min-width: 641px) 54vw, 290px'
                    className='w-full rounded-2xl bg-white shadow-[0_0_0_1px_rgb(120_120_128/.28),0_18px_48px_rgb(0_0_0/.2)] narrow:rounded-xl'
                  />
                </div>
              </div>
            </div>
            <div className='flex flex-col gap-2.5 border-t border-rule px-12 pb-[42px] pt-8 narrow:px-6 narrow:py-8'>
              <h3 className='text-[clamp(34px,3.4cqw,48px)] font-semibold leading-[1.08] tracking-[-0.032em]'>
                LaSearch AI
              </h3>
              <p className='text-lead'>
                Best Thesis, University of St. La Salle, 2026
              </p>
              <p className='max-w-[40em] text-muted'>
                An LLM with a RAG approach that finds relevant thesis papers
                locally, with one-click links to the right page of each paper. I
                led the group and coded the technical side.
              </p>
              <div className={`${links} text-link`}>
                <ProjectLink id='lasearch' name='LaSearch AI' />
              </div>
            </div>
          </article>

          <article
            id='sentiment-analysis'
            data-anim=''
            style={{ "--i": 1 } as CSSProperties}
            className={`${card} scroll-mt-24 flex-[5_1_420px] bg-link text-white [--focus:#fff] narrow:basis-full`}>
            <div className='flex flex-[1_0_300px] items-center justify-center bg-white p-7'>
              <div className='plane near relative w-full max-w-[576px]'>
                <SkeletonImage
                  src={SentimentCard}
                  alt='The app page: a sentence about Monday traffic is labeled negative'
                  sizes='(min-width: 640px) 576px, 90vw'
                  className='w-full'
                />
                {/* Over the Analyze button, and over the answer under it. */}
                <div
                  aria-hidden
                  className='press absolute inset-x-[2%] bottom-[18%] top-[72.4%] rounded bg-white'
                />
                <div
                  aria-hidden
                  className='typed absolute inset-x-0 bottom-0 top-[86%] bg-white'
                />
              </div>
            </div>
            <div className='flex flex-col gap-2.5 px-10 pb-7 pt-8'>
              <h3 className='text-[clamp(28px,2.7cqw,38px)] font-semibold leading-[1.1] tracking-[-0.028em]'>
                Sentiment Analysis
              </h3>
              <p className='text-[#e3f0ff]'>
                A model trained on Sentiment140, a large dataset of real tweets,
                labels any sentence positive or negative.
              </p>
              <div className={links}>
                <a
                  href='https://sentiment-analysis-kjordan.vercel.app/'
                  className={`card-link ${underlined}`}>
                  Try a sentence
                </a>
                <ProjectLink
                  id='sentiment-analysis'
                  name='Sentiment Analysis'
                  className={underlined}
                />
              </div>
            </div>
          </article>

          <article
            data-anim=''
            className={`${smallCard} bg-[#f0d3ad] text-[#33190c]`}>
            <Donuts className='plane near h-[300px] w-full px-5 pb-1.5 pt-[18px]' />
            <div className='flex flex-1 flex-col gap-2 px-[34px] pb-[30px] pt-[26px]'>
              <h3 className={smallTitle}>
                Donut counting for a donut chain’s dispatch
              </h3>
              <p>
                A YOLOv11 model that counts and classifies donuts, with 90%
                average accuracy in cross-validation. Made for an IT solutions
                company.
              </p>
            </div>
          </article>

          <article
            id='lr-visualizer'
            data-anim=''
            style={{ "--i": 1 } as CSSProperties}
            className={`${smallCard} scroll-mt-24 bg-night-card text-white`}>
            <div className='flex h-[300px] items-center justify-center bg-white p-[22px]'>
              <div className='plane near flex h-full items-center'>
                <SkeletonImage
                  src={RegressionCard}
                  alt='The visualizer page: a scatter plot with a fitted line and the equation y = 0.83x + 27.3'
                  sizes='221px'
                  className='plot h-full w-auto'
                />
              </div>
            </div>
            <div className='flex flex-1 flex-col gap-2 px-[34px] pb-6 pt-[26px]'>
              <h3 className={smallTitle}>Linear Regression Visualizer</h3>
              <p className='mb-auto text-[#b0b0b6]'>
                See how a model learns: gradient descent fits a line to the
                data, one step at a time.
              </p>
              <div className={`${links} text-link-dark`}>
                <a
                  href='https://visualize-linear-regression.vercel.app'
                  className='card-link'>
                  Open the app
                </a>
                <ProjectLink
                  id='lr-visualizer'
                  name='Linear Regression Visualizer'
                />
              </div>
            </div>
          </article>

          <article
            id='digits-classification'
            data-anim=''
            style={{ "--i": 2 } as CSSProperties}
            className={`${smallCard} scroll-mt-24 bg-night-card text-white shadow-[0_0_0_1px_#2c2c2e]`}>
            <div className='flex h-[300px] items-center justify-center bg-black p-[22px]'>
              <div className='plane near relative flex size-full items-center justify-center'>
                <SkeletonImage
                  src={DigitsCard}
                  alt='A handwritten digit 5 drawn in white'
                  sizes='256px'
                  className='h-full w-auto'
                />
                {/* Follows the pen, in percent of the picture. See motion.css. */}
                <svg
                  viewBox='0 0 100 100'
                  aria-hidden
                  fill='none'
                  stroke='#000'
                  strokeWidth='21'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='absolute size-64'>
                  <path
                    className='uncover'
                    pathLength={1}
                    d='M72 20.5L40 14.5L37.5 47L62 47C82 49 82 72 67 78L49 78.5L20 61'
                  />
                </svg>
              </div>
            </div>
            <div className='flex flex-1 flex-col gap-2 px-[34px] pb-6 pt-[26px]'>
              <h3 className={smallTitle}>Digits Classification</h3>
              <p className='mb-auto text-[#b0b0b6]'>
                Sketch a digit and a convolutional neural network tells you what
                you wrote.
              </p>
              <div className={`${links} text-link-dark`}>
                <a
                  href='https://digits-classification.vercel.app/'
                  className='card-link'>
                  Draw a digit
                </a>
                <ProjectLink
                  id='digits-classification'
                  name='Digits Classification'
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
