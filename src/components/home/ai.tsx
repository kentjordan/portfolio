import type { ReactNode } from "react";
import HandSign from "@/assets/work/asl-recognition/l.webp";
import RebuiltCat from "@/assets/work/autoencoders/rebuilt.webp";
import DigitsCard from "@/assets/work/digits-classification/card.webp";
import LegalityPhone from "@/assets/work/legality/phone.webp";
import RegressionCard from "@/assets/work/lr-visualizer/card.jpg";
import ScanDishPhones from "@/assets/work/scandish/card-phones.webp";
import ScanDishLogo from "@/assets/work/scandish/logo.webp";
import SentimentCard from "@/assets/work/sentiment-analysis/card.webp";
import StockChart from "@/assets/work/stock-forecasting/chart.webp";
import Donuts from "@/components/illustrations/donuts";
import LineChart from "@/components/illustrations/line-chart";
import SkeletonImage from "@/components/skeleton-image";
import { links, smallCard, smallRow } from "./card-styles";
import ProjectLink from "./project-link";

const smallTitle = "text-[26px] font-semibold leading-[1.15] tracking-[-0.028em]";
const pictureArea = "flex h-[300px] items-center justify-center";
/** Taller, for cards two to a row. */
const tall = "h-[clamp(320px,29cqw,400px)] narrow:h-[300px]";

interface SmallProject {
  /** Its id in projects.ts, if it has a page. */
  id?: string;
  name: string;
  year?: number;
  text: string;
  /** The app or the site if it has one, or the code. */
  link?: { label: string; href: string };
  picture: ReactNode;
}

/** The cost every 100 iterations, as logistic_regression.ipynb printed it. */
const logisticCost = [
  0.65127, 0.27361, 0.2486, 0.23769, 0.23146, 0.22749, 0.2248, 0.2229,
  0.22153, 0.22052, 0.21976, 0.21919, 0.21876, 0.21843, 0.21817,
];

// The donuts are an illustration. Every other picture is something the project
// really made, and DOCUMENTATION.md says where each one comes from.

/** Models, a row at a time. */
const machineLearning: SmallProject[][] = [
  [
    {
      id: "digits-classification",
      name: "Digits Classification",
      year: 2024,
      text: "Sketch a digit and a convolutional neural network tells you what you wrote.",
      link: { label: "Draw a digit", href: "https://digits-classification.vercel.app/" },
      picture: (
        <div className={`${pictureArea} bg-black p-[22px]`}>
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
      ),
    },
    {
      id: "lr-visualizer",
      name: "Linear Regression Visualizer",
      year: 2024,
      text: "See how a model learns: gradient descent fits a line to the data, one step at a time.",
      link: { label: "Open the app", href: "https://visualize-linear-regression.vercel.app" },
      picture: (
        <div className={`${pictureArea} p-[22px]`}>
          <div className='plane near flex h-full items-center'>
            <SkeletonImage
              src={RegressionCard}
              alt='The visualizer page: a scatter plot with a fitted line and the equation y = 0.83x + 27.3'
              sizes='221px'
              className='plot h-full w-auto'
            />
          </div>
        </div>
      ),
    },
    {
      id: "asl-recognition",
      name: "ASL Letter Recognition",
      year: 2024,
      text: "A convolutional neural network that reads American Sign Language letters from a photo.",
      link: { label: "See the code", href: "https://github.com/kentjordan/ml-asl-grapheme" },
      picture: (
        <div className={`${pictureArea} gap-[9%] bg-[#dfe6f3] p-[22px]`}>
          <SkeletonImage
            src={HandSign}
            alt='A hand making the sign for L'
            sizes='200px'
            className='plane near w-[52%] max-w-[200px] rounded-2xl'
          />
          <p className='text-center'>
            <span className='block text-[15px] text-[#4d5668]'>Prediction</span>
            <span className='block text-[88px] font-semibold leading-none tracking-[-0.03em]'>
              L
            </span>
          </p>
        </div>
      ),
    },
  ],
  [
    {
      id: "stock-forecasting",
      name: "Stock Price Forecasting",
      year: 2025,
      text: "An LSTM that predicts Microsoft’s next closing price from the 29 days before it.",
      link: { label: "See the code", href: "https://github.com/kentjordan/deep-learning" },
      picture: (
        <div className={`${pictureArea} px-[26px] pt-5 narrow:px-5`}>
          <SkeletonImage
            src={StockChart}
            alt='Line chart of Microsoft’s stock price from July 2020 to September 2021. The model’s predictions follow the actual price, but rise and fall less sharply.'
            sizes='350px'
            className='plot w-full max-w-[350px]'
          />
        </div>
      ),
    },
    {
      id: "autoencoders",
      name: "Autoencoders",
      year: 2025,
      text: "Squeezes a picture into a small code, then rebuilds it. The model drew this cat from its code.",
      link: { label: "See the code", href: "https://github.com/kentjordan/learn-autoencoders" },
      picture: (
        <div className={`${pictureArea} bg-[#f3dccb] p-[22px]`}>
          <SkeletonImage
            src={RebuiltCat}
            alt='An orange cat looking at the camera, slightly blurry, as the model rebuilt it'
            sizes='256px'
            className='plane near h-full w-auto rounded-2xl'
          />
        </div>
      ),
    },
    {
      id: "ml-from-scratch",
      name: "Machine Learning from Scratch",
      year: 2024,
      text: "Linear and logistic regression, written out by hand to learn how they work.",
      link: { label: "See the code", href: "https://github.com/kentjordan/ml-from-scratch" },
      picture: (
        <div className={`${pictureArea} px-[26px] pt-5 narrow:px-5`}>
          <LineChart
            title='Logistic regression, cost by iteration'
            description='Line chart of the model’s cost while it trains. It falls from 0.65 to 0.27 in the first 100 iterations, then levels off at 0.22 by iteration 1,400.'
            values={logisticCost}
            xTicks={[
              { at: 0, label: "0" },
              { at: 5, label: "500" },
              { at: 10, label: "1,000" },
              { at: 14, label: "1,400" },
            ]}
            yTicks={[0, 0.2, 0.4, 0.6, 0.8].map((at) => ({ at, label: String(at) }))}
          />
        </div>
      ),
    },
  ],
];

/** AI inside a product, two to a row. */
const applied: SmallProject[][] = [
  [
    {
      id: "sentiment-analysis",
      name: "Sentiment Analysis",
      year: 2024,
      text: "A model trained on Sentiment140, a large dataset of real tweets, labels any sentence positive or negative.",
      link: { label: "Try a sentence", href: "https://sentiment-analysis-kjordan.vercel.app/" },
      picture: (
        <div className={`${tall} flex items-center justify-center bg-link px-[22px]`}>
          <div className='plane near w-full max-w-[clamp(340px,31cqw,440px)] rounded-2xl bg-white p-4'>
            <div className='relative'>
              <SkeletonImage
                src={SentimentCard}
                alt='The app page: a sentence about Monday traffic is labeled negative'
                sizes='408px'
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
        </div>
      ),
    },
    {
      id: "legality",
      name: "Legality",
      year: 2024,
      text: "A legal help app for the Philippines. I co‑founded it and built its AI agent, an LLM with RAG.",
      link: { label: "Open the site", href: "https://legality-ai.vercel.app" },
      picture: (
        <div className={`${tall} overflow-hidden bg-[#0a2b38] px-[22px] pt-7`}>
          <SkeletonImage
            src={LegalityPhone}
            alt='Prototype of the Legality app’s home screen, with Legal Advice with AI as its first choice'
            sizes='320px'
            className='plane near mx-auto w-[320px] max-w-full narrow:w-[282px]'
          />
        </div>
      ),
    },
  ],
  [
    {
      name: "Donut counting for a donut chain’s dispatch",
      text: "A YOLOv11 model for an IT solutions company, with 90% average accuracy in cross‑validation.",
      picture: (
        <div className='bg-[#f0d3ad]'>
          <Donuts className={`plane near ${tall} w-full px-5 pb-1.5 pt-[18px]`} />
        </div>
      ),
    },
    {
      id: "scandish",
      name: "ScanDish",
      year: 2025,
      text: "Names a Filipino dish from a photo, then writes a recipe for it.",
      link: { label: "See the code", href: "https://github.com/kentjordan/scandish" },
      picture: (
        // The cover from its page, in two pieces: where the card is too narrow
        // for both, the logo goes and the phones take the middle.
        <div className={`${tall} overflow-hidden bg-[#ffe9cf] [container-type:size]`}>
          <div className='flex size-full'>
            <div className='hidden min-w-0 flex-1 items-center pl-[5%] [@container(min-aspect-ratio:29/20)]:flex'>
              <SkeletonImage src={ScanDishLogo} alt='ScanDish' sizes='180px' className='mx-auto w-[82%] max-w-[170px]' />
            </div>
            {/* It runs past the bottom edge, so drifting never uncovers its end. */}
            <SkeletonImage
              src={ScanDishPhones}
              alt='Two phones: one taking a photo of chicken adobo with the camera, and one showing the recipe for it under the same photo'
              sizes='420px'
              className='plane near h-[calc(100%+36px)] w-full object-contain object-bottom [@container(min-aspect-ratio:29/20)]:w-auto'
            />
          </div>
        </div>
      ),
    },
  ],
];

function SmallCard({ id, name, year, text, link, picture }: SmallProject) {
  return (
    <article id={id} data-anim='' className={`${smallCard} bg-white`}>
      {picture}
      <div className='flex flex-1 flex-col gap-2 px-[34px] pb-6 pt-[26px] narrow:px-6'>
        <div className='flex items-baseline justify-between gap-4'>
          <h4 className={smallTitle}>{name}</h4>
          {year && <span className='text-muted'>{year}</span>}
        </div>
        <p className='mb-auto text-muted'>{text}</p>
        {(link || id) && (
          <div className={`${links} text-link`}>
            {link && (
              <a href={link.href} className='card-link'>
                {link.label}<span className='sr-only'>: {name}</span>
              </a>
            )}
            {id && <ProjectLink id={id} name={name} />}
          </div>
        )}
      </div>
    </article>
  );
}

function Group({ id, title, text, children }: {
  id: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div id={id} className='scroll-mt-24 pt-[clamp(44px,6cqw,88px)]'>
      <div className='plane far mb-[clamp(24px,3cqw,44px)] flex flex-col gap-3 px-[clamp(8px,4.2cqw,60px)]'>
        <h3 data-anim='' className='unmask text-balance text-feature'>
          {title}
        </h3>
        <p className='text-[21px] leading-[1.4] text-muted'>{text}</p>
      </div>
      {/* Each row swipes on its own. */}
      <div className='flex flex-col gap-5'>{children}</div>
    </div>
  );
}

/** The Machine Learning and Applied AI/ML groups, inside the Work section. */
export default function AI() {
  return (
    // The bar's link stops with the first heading as far down as a section's, so
    // the margin is that distance less the group's own top padding.
    <div
      id='ai'
      className='scroll-mt-[calc(theme(spacing.anchor)-clamp(44px,6cqw,88px))] pb-[clamp(28px,4cqw,56px)]'>
      <Group
        id='machine-learning'
        title='Machine Learning'
        text='Models I built and trained myself, from linear regression to neural networks.'>
        {machineLearning.map((row) => (
          <div key={row[0].id} className={smallRow}>
            {row.map((project) => (
              <SmallCard key={project.name} {...project} />
            ))}
          </div>
        ))}
      </Group>

      <Group
        id='applied-ai'
        title='Applied AI/ML'
        text='AI put to work inside apps, and for a client.'>
        {applied.map((row) => (
          <div key={row[0].name} className={smallRow}>
            {row.map((project) => (
              <SmallCard key={project.name} {...project} />
            ))}
          </div>
        ))}
      </Group>
    </div>
  );
}
