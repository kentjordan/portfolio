import Link from "next/link";
import type { CSSProperties } from "react";
import SkeletonImage from "@/components/skeleton-image";
import { certificatePages } from "@/models/certificates";

/**
 * One with a `field` shows the first scan from /certs/<field> and links there.
 * One without has no picture yet, so its `issuer` is written in that place.
 */
interface Certificate {
  title: string;
  detail: string;
  field?: string;
  issuer?: string;
}

/** A row of them. `shape` is its pictures', so the text under them lines up. */
interface Group {
  name: string;
  shape: string;
  certificates: Certificate[];
}

const groups: Group[] = [
  {
    name: "Machine learning",
    shape: "aspect-[1.294]",
    certificates: [
      { title: "Machine Learning Specialization", detail: "Stanford Online and DeepLearning.AI, 2024", field: "ml" },
      { title: "Linear Algebra for Machine Learning and Data Science", detail: "DeepLearning.AI, 2024", field: "math-ml-ds" },
      { title: "NLP with Classification and Vector Spaces", detail: "DeepLearning.AI, 2024", field: "nlp" },
    ],
  },
  {
    name: "Awards",
    // The scans differ a little, so this trims their edges.
    shape: "aspect-[1.38]",
    certificates: [
      { title: "Best Thesis, LaSearch AI", detail: "College of Computing Studies, University of St. La Salle, 2026", field: "best-thesis" },
      { title: "1st Runner-Up, Code Fest", detail: "STI Tagisan ng Talino, local level, 2020", field: "code-fest" },
      { title: "3rd Prize, “The Matrix” Coding Game", detail: "Programming Philippines, 2020", field: "the-matrix" },
    ],
  },
  {
    name: "Graph data and generative AI",
    shape: "aspect-video",
    certificates: [
      { title: "Neo4j Fundamentals", detail: "Neo4j GraphAcademy, 2025", field: "neo4j-fundamentals" },
      { title: "Introduction to Neo4j Graph Data Science", detail: "Neo4j GraphAcademy, 2025", field: "neo4j-graph-data-science" },
      { title: "Generative AI Fundamentals", detail: "Databricks, 2025", issuer: "Databricks" },
    ],
  },
];

const findScan = (field: string) =>
  certificatePages.find((page) => page.field === field)!.scans[0].src;

const picture =
  "mb-4 w-full rounded-xl shadow-[0_0_0_1px_rgb(120_120_128/.28)]";

export default function Certificates() {
  return (
    <section
      id='certificates'
      className='deck px-gutter pb-section pt-anchor'>
      <div className='under mx-auto max-w-[1200px]'>
        <h2
          data-anim=''
          className='unmask plane far mb-[clamp(32px,3.6cqw,56px)] text-section'>
          Certificates and awards
        </h2>
        <div className='flex flex-col gap-[clamp(44px,4.6cqw,68px)]'>
          {groups.map(({ name, shape, certificates }) => (
            <div key={name} data-anim=''>
              <h3 className='rise mb-5 text-title'>{name}</h3>
              {/* On phones it swipes. Its padding keeps focus rings whole. */}
              <ul className='swipe plane near grid grid-cols-3 gap-x-[clamp(16px,2.6cqw,32px)] [--edge:theme(spacing.gutter)] narrow:-my-1.5 narrow:flex narrow:py-1.5'>
                {certificates.map(({ title, detail, field, issuer }, i) => (
                  <li
                    key={title}
                    id={field}
                    style={{ "--i": i + 1 } as CSSProperties}
                    className='rise scroll-mt-[35vh] narrow:w-[82%] narrow:flex-none'>
                    {field ? (
                      <Link
                        href={`/certs/${field}`}
                        className='block font-semibold text-link'>
                        {/* The title under it already names it. */}
                        <SkeletonImage
                          src={findScan(field)}
                          alt=''
                          sizes='(min-width: 1344px) 379px, (min-width: 641px) 31vw, 75vw'
                          className={`${picture} ${shape} object-cover`}
                        />
                        {title}
                      </Link>
                    ) : (
                      <>
                        <div
                          aria-hidden
                          className={`${picture} ${shape} flex items-center justify-center bg-paper text-title text-muted`}>
                          {issuer}
                        </div>
                        <p className='font-semibold'>{title}</p>
                      </>
                    )}
                    <p className='text-muted'>{detail}</p>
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
