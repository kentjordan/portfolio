import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/json-ld";
import PageFooter from "@/components/page-footer";
import { PageNav } from "@/components/site-nav";
import SkeletonImage from "@/components/skeleton-image";
import { pageData } from "@/lib/structured-data";
import { certificatePages } from "@/models/certificates";

type Props = { params: Promise<{ field: string }> };

// Every certificate page is built ahead of time; any other field is a 404.
export const dynamicParams = false;
export const generateStaticParams = () =>
  certificatePages.map(({ field }) => ({ field }));

const findPage = async (params: Props["params"]) => {
  const { field } = await params;
  return certificatePages.find((page) => page.field === field);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await findPage(params);
  if (!page) return {};
  return {
    title: page.title,
    // Two pages have the same lead, and each needs a description of its own.
    description: `${page.title}: ${page.lead}`,
    alternates: { canonical: `/certs/${page.field}` },
  };
}

export default async function CertificatesPage({ params }: Props) {
  const page = await findPage(params);
  if (!page) notFound();

  const { title, lead, scans, verify } = page;
  const next =
    certificatePages[
      (certificatePages.indexOf(page) + 1) % certificatePages.length
    ];
  // A page with one certificate doesn't repeat its title under the scan.
  const single = scans.length === 1;

  return (
    <>
      <JsonLd
        data={pageData({
          path: `/certs/${page.field}`,
          name: title,
          description: lead,
          image: scans[0].src.src,
        })}
      />
      <PageNav backTo={page.field} />

      <header className='bg-black px-gutter pb-[clamp(48px,5cqw,80px)] pt-[clamp(120px,11.5cqw,180px)] text-paper'>
        <div className='mx-auto flex max-w-[1120px] flex-col gap-6'>
          <h1 className='enter max-w-[14em] text-balance text-[clamp(40px,5.6cqw,80px)] font-semibold leading-[1.04] tracking-[-0.042em]'>
            {title}
          </h1>
          <p
            style={{ "--i": 1 } as CSSProperties}
            className='enter max-w-[36em] text-pretty text-[21px] leading-[1.4] text-night-text'>
            {lead}
          </p>
        </div>
      </header>

      <main className='px-gutter py-section'>
        <ul
          className={`mx-auto grid gap-x-8 gap-y-14 ${
            single
              ? "max-w-[900px]"
              : "max-w-[1120px] grid-cols-[repeat(auto-fit,minmax(min(460px,100%),1fr))]"
          }`}>
          {scans.map((scan, i) => (
            <li
              key={scan.title}
              data-anim=''
              className='rise'>
              <SkeletonImage
                src={scan.src}
                alt={`Certificate: ${scan.title}`}
                preload={i === 0}
                sizes={
                  single
                    ? "(min-width: 980px) 900px, 92vw"
                    : "(min-width: 1100px) 544px, 92vw"
                }
                className='w-full rounded-xl shadow-[0_0_0_1px_rgb(120_120_128/.28)]'
              />
              <div className='pt-4'>
                {!single && <h2 className='font-semibold'>{scan.title}</h2>}
                <p className='text-muted'>{scan.detail}</p>
                {verify && (
                  <a href={verify} className='card-link text-link'>
                    Verify this certificate
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </main>

      <PageFooter label='Next certificate' href={`/certs/${next.field}`}>
        {next.title}
      </PageFooter>
    </>
  );
}
