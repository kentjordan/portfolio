import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BinarySearch from "@/components/demos/binary-search";
import JsonLd from "@/components/json-ld";
import PageFooter from "@/components/page-footer";
import PhoneFrame from "@/components/phone-frame";
import PythonCode from "@/components/python-code";
import { PageNav } from "@/components/site-nav";
import SkeletonImage from "@/components/skeleton-image";
import { pageData } from "@/lib/structured-data";
import { projects } from "@/models/projects";
import { cn } from "@/lib/utils";
import type { Picture, Project } from "@/types/projects";

type Props = { params: Promise<{ id: string }> };

// Every project page is built ahead of time; any other id is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ id }) => ({ id }));

const findProject = async (params: Props["params"]) => {
  const { id } = await params;
  return projects.find((project) => project.id === id);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);
  if (!project) return {};
  return {
    title: project.title,
    description: project.lead,
    alternates: { canonical: `/works/${project.id}` },
  };
}

const pictureEdge = "shadow-[0_0_0_1px_rgb(120_120_128/.28)]";

/** A small picture on a panel as wide as the large ones. */
function Panel({
  picture: { src, alt },
  panel: { color, width },
  preload,
}: {
  picture: Picture;
  panel: NonNullable<Picture["panel"]>;
  preload?: boolean;
}) {
  return (
    <div
      style={{ background: color }}
      className={`flex justify-center rounded-[clamp(12px,1.6cqw,22px)] px-5 py-[clamp(28px,5cqw,64px)] ${pictureEdge}`}>
      <SkeletonImage
        src={src}
        alt={alt}
        preload={preload}
        sizes={`(min-width: ${width + 80}px) ${width}px, 84vw`}
        style={{ maxWidth: width }}
        className='w-full'
      />
    </div>
  );
}

/** The project's main picture, or the demo that takes its place. */
function Top({ top }: { top: Project["top"] }) {
  if (top === "binary-search") return <BinarySearch />;
  if (top.panel) return <Panel picture={top} panel={top.panel} preload />;
  return (
    <SkeletonImage
      src={top.src}
      alt={top.alt}
      preload
      sizes='(min-width: 1264px) 1120px, 92vw'
      className={`w-full rounded-[clamp(12px,1.6cqw,22px)] ${pictureEdge}`}
    />
  );
}

export default async function WorkPage({ params }: Props) {
  const project = await findProject(params);
  if (!project) notFound();

  const { ground, ink, live, links, quote, phones, more, code } = project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  // A page that opens with a demo is pictured by its first screenshot.
  const picture = typeof project.top === "string" ? more?.[0] : project.top;
  const facts = [
    ["When", project.when],
    ["Type", project.kind],
    ["Built with", project.stack],
  ];

  return (
    <>
      <JsonLd
        data={pageData({
          path: `/works/${project.id}`,
          name: project.name,
          description: project.lead,
          image: picture?.src.src,
        })}
      />
      <PageNav backTo={project.id} />

      <header
        style={{ background: ground, color: ink, ["--focus" as string]: ink }}
        className='px-gutter pb-[clamp(40px,4.6cqw,72px)] pt-[clamp(120px,11.5cqw,180px)]'>
        <div className='mx-auto flex max-w-[1120px] flex-col gap-6'>
          <h1 className='enter max-w-[10em] text-balance text-[clamp(46px,8cqw,116px)] font-semibold leading-[.98] tracking-[-0.05em]'>
            {project.name}
          </h1>
          <p
            style={{ "--i": 1 } as CSSProperties}
            className='enter max-w-[30em] text-pretty text-[clamp(21px,2.1cqw,30px)] font-semibold leading-[1.25] tracking-[-0.024em]'>
            {project.lead}
          </p>
          {live && (
            <div
              style={{ "--i": 2 } as CSSProperties}
              className='enter flex flex-wrap items-center gap-x-6 gap-y-3'>
              <a
                href={live.href}
                style={{ background: ink, color: ground }}
                className='btn'>
                {live.label ?? "Open the live app"}
              </a>
              {links?.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className='card-link underline underline-offset-[.25em]'>
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* The header's color runs behind the top half of the picture. */}
      <div
        style={{
          background: `linear-gradient(${ground} 55%, #ffffff 55%)`,
        }}
        className='px-[clamp(12px,5cqw,72px)]'>
        <div className='settle-in mx-auto max-w-[1120px]'>
          <Top top={project.top} />
        </div>
      </div>

      <main className='px-gutter py-[clamp(64px,7cqw,112px)]'>
        <div className='mx-auto flex max-w-[1120px] flex-col gap-[clamp(56px,6cqw,96px)]'>
          <div data-anim='' className='flex flex-wrap gap-x-16 gap-y-10'>
            <div className='rise flex min-w-0 flex-[2_1_500px] flex-col gap-[22px]'>
              <p className='text-pretty text-[clamp(24px,2.5cqw,36px)] font-semibold leading-[1.2] tracking-[-0.03em]'>
                {project.first}
              </p>
              <p className='max-w-[38em] text-[19px] leading-[1.5] text-muted'>
                {project.story}
              </p>
              {quote && (
                <blockquote className='mt-3.5 max-w-[36em] text-[19px] font-medium leading-[1.5]'>
                  “{quote.text}”
                  <br />
                  <span className='font-normal text-muted'>{quote.by}</span>
                </blockquote>
              )}
            </div>
            <dl className='flex min-w-0 flex-[1_1_260px] flex-col'>
              {facts.map(([term, detail], i) => (
                <div
                  key={term}
                  style={{ "--i": i + 1 } as CSSProperties}
                  className='rise border-t border-rule py-4'>
                  <dt className='text-muted'>{term}</dt>
                  <dd className='font-semibold'>{detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          {phones && (
            <div
              data-anim=''
              className={cn(
                "flex flex-wrap justify-center gap-x-[clamp(24px,4.4cqw,72px)] gap-y-8 rounded-[clamp(20px,2.2cqw,32px)] bg-paper px-5 py-[clamp(32px,5cqw,72px)]",
                // Two by two, so the last one isn't left on its own.
                phones.length === 4 &&
                  "grid grid-cols-[repeat(2,minmax(0,290px))] narrow:flex",
              )}>
              {phones.map((screen, i) => (
                <div
                  key={screen.alt}
                  style={{ "--i": i * 2 } as CSSProperties}
                  className='rise max-w-full'>
                  <PhoneFrame
                    screen={screen}
                    sizes='290px'
                    className='w-[290px] max-w-full'
                  />
                </div>
              ))}
            </div>
          )}

          {more && (
            <div className='grid grid-cols-[repeat(auto-fit,minmax(min(460px,100%),1fr))] gap-6'>
              {more.map((picture) =>
                picture.panel ? (
                  <div key={picture.alt} data-anim=''>
                    <div className='rise'>
                      <Panel picture={picture} panel={picture.panel} />
                    </div>
                  </div>
                ) : (
                  <SkeletonImage
                    key={picture.alt}
                    data-anim=''
                    src={picture.src}
                    alt={picture.alt}
                    sizes={
                      more.length > 1
                        ? "(min-width: 1100px) 548px, 92vw"
                        : "(min-width: 1264px) 1120px, 92vw"
                    }
                    className={`rise w-full rounded-[clamp(12px,1.4cqw,20px)] ${pictureEdge}`}
                  />
                ),
              )}
            </div>
          )}

          {code && (
            <section data-anim=''>
              <h2 className='rise mb-6 text-[clamp(24px,2.5cqw,36px)] font-semibold leading-[1.2] tracking-[-0.03em]'>
                The code
              </h2>
              <div className='flex flex-col gap-4'>
                {code.map(({ title, href, source }, i) => (
                  <details
                    key={title}
                    open={i === 0}
                    style={{ "--i": i + 1 } as CSSProperties}
                    className='group rise overflow-hidden rounded-[clamp(12px,1.4cqw,20px)] bg-night-card text-[#f5f5f7] [--focus:#fff]'>
                    <summary className='flex cursor-pointer list-none items-center gap-3 px-6 py-4 text-[17px] font-semibold [&::-webkit-details-marker]:hidden'>
                      <svg
                        viewBox='0 0 12 12'
                        aria-hidden
                        className='size-3 flex-none fill-none stroke-current stroke-2 transition-transform group-open:rotate-90'>
                        <path d='M4 2l4 4-4 4' strokeLinecap='round' strokeLinejoin='round' />
                      </svg>
                      {title}
                    </summary>
                    <PythonCode source={source} label={`${title}, in Python`} />
                    <a
                      href={href}
                      className='card-link mx-6 mb-5 mt-1 inline-block text-link-dark'>
                      Open the notebook<span className='sr-only'>: {title}</span>
                    </a>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <PageFooter label='Next project' href={`/works/${next.id}`}>
        {next.name}
      </PageFooter>
    </>
  );
}
