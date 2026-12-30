import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/** One with a `field` links to its scan at /certs/<field>. */
const certificates = [
  { title: "Machine Learning Specialization", detail: "Stanford Online and DeepLearning.AI, 2024", field: "ml" },
  { title: "Linear Algebra for Machine Learning and Data Science", detail: "DeepLearning.AI, 2024", field: "math-ml-ds" },
  { title: "NLP with Classification and Vector Spaces", detail: "DeepLearning.AI, 2024", field: "nlp" },
  { title: "Generative AI Fundamentals", detail: "Databricks, 2025" },
  { title: "Neo4j Fundamentals", detail: "Neo4j GraphAcademy, 2025" },
  { title: "Neo4j Graph Data Science", detail: "Neo4j GraphAcademy, 2025" },
];

const smallColumns =
  "grid grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-x-8 gap-y-4";
const linkClass = "hit font-semibold text-link";

/** A year and what happened in it. */
function Year({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div data-anim='' className='row'>
      <div className='rise plane text-[44px] [--depth:-20px] narrow:[--depth:0px] font-semibold leading-[1.05] tracking-[-0.04em] narrow:text-[28px]'>
        {label}
      </div>
      <div
        style={{ "--i": 1.5 } as CSSProperties}
        className='rise flex flex-col gap-[22px]'>
        {children}
      </div>
    </div>
  );
}

function Role({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className='mb-1.5 text-title'>{title}</h3>
      <div className='flex max-w-[44em] flex-col gap-2 text-muted'>
        {children}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id='experience' className='deck px-gutter pb-section pt-anchor'>
      <div className='under mx-auto max-w-[1200px]'>
        <h2
          data-anim=''
          className='unmask plane far mb-[clamp(32px,3.6cqw,56px)] text-section'>
          Experience
        </h2>

        <Year label='Now'>
          <Role title='Full-Stack Developer, WrkPod Inc.'>
            <p>
              Since December 2025. For Stoop Studios LLC, I develop and maintain
              AI-powered products that serve hundreds of users in the United
              States and Australia.
            </p>
            <p>
              I planned with the client and led development of an AI compliance
              checker for a government energy efficiency department in
              Australia. It reviews photo and document evidence and generates
              PDF reports.
            </p>
            <p>
              I also maintain an AI reporting platform used by brand ambassadors
              for a global drinks company across the United States, with a
              conversational agent, batch email, PDF export, and profile
              management.
            </p>
          </Role>
        </Year>

        <Year label='2026'>
          <Role title='Best Thesis, LaSearch AI'>
            <p>
              College of Computing Studies, University of St. La Salle.{" "}
              <Link href='/certs/others' className={linkClass}>
                See the certificate
              </Link>
            </p>
          </Role>
          <Role title='Co-founder, Pahapos'>
            <p>
              Since January 2026. I brought in co-founder Franz Dela Victoria
              for the Flutter app and recruited Michael Perry to lead operations
              and marketing.
            </p>
          </Role>
        </Year>

        <Year label='2023'>
          <Role title='Freelance Full-Stack Developer'>
            <p>
              July 2023 to August 2025. Web, mobile, and AI work for clients.
              For an IT solutions company I also designed, deployed, and
              documented a backend API for their front-end team.
            </p>
          </Role>
        </Year>

        <div data-anim='' className='row'>
          <h3 className='rise plane text-title [--depth:-20px] narrow:[--depth:0px]'>Education and awards</h3>
          <div className={smallColumns}>
            <div style={{ "--i": 1 } as CSSProperties} className='rise'>
              <h4 className='font-semibold'>University of St. La Salle</h4>
              <p className='text-muted'>
                BS Computer Science, from 2021. All coursework completed,
                internship requirement pending.
              </p>
            </div>
            <div style={{ "--i": 2 } as CSSProperties} className='rise'>
              <h4 className='font-semibold'>STI College Lipa</h4>
              <p className='text-muted'>
                Information and Communications Technology, from 2017. Mobile app
                and web development.
              </p>
            </div>
            <div style={{ "--i": 3 } as CSSProperties} className='rise'>
              <h4>
                <Link href='/certs/others' className={linkClass}>
                  Two coding awards, 2020
                </Link>
              </h4>
              <p className='text-muted'>
                1st Runner-Up at Code Fest, and 3rd Prize in “The Matrix” Coding
                Game.
              </p>
            </div>
          </div>
        </div>

        <div data-anim='' className='row pb-0'>
          <h3 className='rise plane text-title [--depth:-20px] narrow:[--depth:0px]'>Certificates</h3>
          <ul className={smallColumns}>
            {certificates.map(({ title, detail, field }, i) => (
              <li
                key={title}
                style={{ "--i": i + 1 } as CSSProperties}
                className='rise'>
                {field ? (
                  <Link href={`/certs/${field}`} className={linkClass}>
                    {title}
                  </Link>
                ) : (
                  <span className='font-semibold'>{title}</span>
                )}
                <br />
                <span className='text-muted'>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
