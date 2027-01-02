import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import Aws from "@/assets/tech/amazonwebservices.svg";
import Anthropic from "@/assets/tech/anthropic.svg";
import ClaudeCode from "@/assets/tech/claudecode.svg";
import Css from "@/assets/tech/css3.svg";
import DigitalOcean from "@/assets/tech/digitalocean.svg";
import Docker from "@/assets/tech/docker.svg";
import Expo from "@/assets/tech/expo.svg";
import Express from "@/assets/tech/express.svg";
import FastApi from "@/assets/tech/fastapi.svg";
import Git from "@/assets/tech/git.svg";
import GitHub from "@/assets/tech/github.svg";
import GoogleCloud from "@/assets/tech/googlecloud.svg";
import Html from "@/assets/tech/html5.svg";
import JavaScript from "@/assets/tech/javascript.svg";
import Jupyter from "@/assets/tech/jupyter.svg";
import LangChain from "@/assets/tech/langchain.svg";
import Milvus from "@/assets/tech/milvus.svg";
import Neo4j from "@/assets/tech/neo4j.svg";
import NestJs from "@/assets/tech/nestjs.svg";
import NextJs from "@/assets/tech/nextjs.svg";
import Nginx from "@/assets/tech/nginx.svg";
import NodeJs from "@/assets/tech/nodejs.svg";
import NumPy from "@/assets/tech/numpy.svg";
import OpenAi from "@/assets/tech/openai.svg";
import Pandas from "@/assets/tech/pandas.svg";
import Plotly from "@/assets/tech/plotly.svg";
import PostgreSql from "@/assets/tech/postgresql.svg";
import Python from "@/assets/tech/python.svg";
import PyTorch from "@/assets/tech/pytorch.svg";
import ReactLogo from "@/assets/tech/react.svg";
import ReactNative from "@/assets/tech/reactnative.svg";
import ScikitLearn from "@/assets/tech/scikitlearn.svg";
import SciPy from "@/assets/tech/scipy.svg";
import Seaborn from "@/assets/tech/seaborn-original.svg";
import SocketIo from "@/assets/tech/socketio.svg";
import Supabase from "@/assets/tech/supabase.svg";
import TailwindCss from "@/assets/tech/tailwindcss.svg";
import TensorFlow from "@/assets/tech/tensorflow.svg";
import TogetherAi from "@/assets/tech/together.svg";
import TypeScript from "@/assets/tech/typescript.svg";
import Ubuntu from "@/assets/tech/ubuntu.svg";
import Vercel from "@/assets/tech/vercel.svg";
import LitWords, { countWords } from "@/components/lit-words";

const headline =
  "I’ve been coding and deploying fully functional systems since 2017.";
const aside = "That was before the AI era.";

const services = [
  {
    title: "Web apps",
    text: "Landing pages, business sites, online platforms, and custom systems. Fast, responsive, and built to scale.",
  },
  {
    title: "Mobile apps",
    text: "Cross-platform apps for iOS and Android, from the first concept to an app that is ready for real use.",
  },
  {
    title: "ML and AI",
    text: "Predictive models, deep learning, generative AI, and autonomous agents, applied to practical problems.",
  },
];

/** Each logo is in src/assets/tech, where LICENSES.md says who made it. */
const tools: Array<{ lead: string; items: Array<[name: string, logo: StaticImageData]> }> = [
  {
    lead: "I build with",
    items: [
      ["TypeScript", TypeScript],
      ["JavaScript", JavaScript],
      ["React", ReactLogo],
      ["Next.js", NextJs],
      ["React Native", ReactNative],
      ["Expo", Expo],
      ["Tailwind CSS", TailwindCss],
      ["HTML", Html],
      ["CSS", Css],
      ["NestJS", NestJs],
      ["FastAPI", FastApi],
      ["Express.js", Express],
      ["Node.js", NodeJs],
      ["Socket.IO", SocketIo],
      ["PostgreSQL", PostgreSql],
      ["Supabase", Supabase],
    ],
  },
  {
    lead: "I ship with",
    items: [
      ["Docker", Docker],
      ["Google Cloud", GoogleCloud],
      ["AWS", Aws],
      ["Vercel", Vercel],
      ["DigitalOcean", DigitalOcean],
      ["NGINX", Nginx],
      ["Ubuntu Linux", Ubuntu],
      ["Git", Git],
      ["GitHub", GitHub],
      ["Claude Code, every day", ClaudeCode],
    ],
  },
  {
    lead: "I train and connect models with",
    items: [
      ["Python", Python],
      ["PyTorch", PyTorch],
      ["TensorFlow", TensorFlow],
      ["scikit-learn", ScikitLearn],
      ["pandas", Pandas],
      ["NumPy", NumPy],
      ["SciPy", SciPy],
      ["Seaborn", Seaborn],
      ["Plotly", Plotly],
      ["Jupyter", Jupyter],
      ["LangChain", LangChain],
      ["Neo4j", Neo4j],
      ["Milvus", Milvus],
      ["Together AI", TogetherAi],
      ["OpenAI API", OpenAi],
      ["Anthropic API", Anthropic],
    ],
  },
];

const columns = "grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-12";

/** What Kent does and the tools he uses. */
export default function Intro() {
  return (
    <section className='deck px-gutter py-section'>
      <div className='under mx-auto flex max-w-[1200px] flex-col gap-[clamp(44px,4.4cqw,68px)]'>
        <h2
          style={{ "--n": countWords(headline, aside) } as CSSProperties}
          className='lit plane far max-w-[14.5em] text-balance text-[clamp(38px,5.4cqw,78px)] font-semibold leading-[1.05] tracking-[-0.042em]'>
          <LitWords>{headline}</LitWords>{" "}
          <em className='not-italic text-muted'>
            <LitWords start={countWords(headline)}>{aside}</LitWords>
          </em>
        </h2>
        <div data-anim='' className={`${columns} gap-y-10`}>
          {services.map(({ title, text }, i) => (
            <div key={title} style={{ "--i": i } as CSSProperties} className='rise lag'>
              <h3 className='mb-2.5 text-title'>{title}</h3>
              <p className='text-muted'>{text}</p>
            </div>
          ))}
        </div>
        <div data-anim='' className={`${columns} gap-y-10 border-t border-rule pt-8`}>
          {tools.map(({ lead, items }, i) => (
            <div key={lead} style={{ "--i": i } as CSSProperties} className='rise'>
              <h3 className='mb-4 text-[19px] font-semibold leading-[1.42] tracking-[-0.016em]'>
                {lead}
              </h3>
              <ul className='flex flex-wrap gap-x-5 gap-y-3 font-semibold text-muted'>
                {items.map(([name, logo]) => (
                  <li key={name} className='flex items-center gap-2 whitespace-nowrap'>
                    {/* Too small to need a skeleton. */}
                    <Image src={logo} alt='' width={22} height={22} className='size-[22px]' />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
