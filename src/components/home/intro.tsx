import type { CSSProperties } from "react";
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

const tools = [
  {
    lead: "I build with",
    text: "TypeScript, JavaScript, React, Next.js, React Native, Expo, Tailwind CSS, HTML, CSS, NestJS, FastAPI, Express.js, Node.js, Socket.IO, PostgreSQL, and Supabase.",
  },
  {
    lead: "I ship with",
    text: "Docker, Google Cloud, AWS, Vercel, DigitalOcean, NGINX, Ubuntu Linux, Git, and GitHub. I use Claude Code every day.",
  },
  {
    lead: "I train and connect models with",
    text: "Python, PyTorch, TensorFlow, scikit-learn, pandas, NumPy, SciPy, Seaborn, Plotly, Jupyter, LangChain, Neo4j, Milvus, Together AI, and the OpenAI and Anthropic APIs.",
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
        <div
          data-anim=''
          className={`${columns} gap-y-8 border-t border-rule pt-8 text-[19px] font-semibold leading-[1.42] tracking-[-0.016em] text-muted`}>
          {tools.map(({ lead, text }, i) => (
            <p key={lead} style={{ "--i": i } as CSSProperties} className='rise'>
              <span className='text-ink'>{lead}</span> {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
