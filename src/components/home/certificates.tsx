import Link from "next/link";
import type { CSSProperties } from "react";
import SkeletonImage from "@/components/skeleton-image";
import { certificatePages } from "@/models/certificates";

/**
 * One with a `field` shows the first scan from /certs/<field> and links there.
 * One without has no picture yet, so it's plain text.
 */
interface Certificate {
  title: string;
  detail: string;
  field?: string;
  /** The awards' scans differ a little in shape. See below. */
  award?: boolean;
}

const certificates: Certificate[] = [
  { title: "Machine Learning Specialization", detail: "Stanford Online and DeepLearning.AI, 2024", field: "ml" },
  { title: "Linear Algebra for Machine Learning and Data Science", detail: "DeepLearning.AI, 2024", field: "math-ml-ds" },
  { title: "NLP with Classification and Vector Spaces", detail: "DeepLearning.AI, 2024", field: "nlp" },
  { title: "Best Thesis, LaSearch AI", detail: "College of Computing Studies, University of St. La Salle, 2026", field: "best-thesis", award: true },
  { title: "1st Runner-Up, Code Fest", detail: "STI Tagisan ng Talino, local level, 2020", field: "code-fest", award: true },
  { title: "3rd Prize, “The Matrix” Coding Game", detail: "Programming Philippines, 2020", field: "the-matrix", award: true },
  { title: "Neo4j Fundamentals", detail: "Neo4j GraphAcademy, 2025", field: "neo4j-fundamentals" },
  { title: "Introduction to Neo4j Graph Data Science", detail: "Neo4j GraphAcademy, 2025", field: "neo4j-graph-data-science" },
  { title: "Generative AI Fundamentals", detail: "Databricks, 2025" },
];

const findScan = (field?: string) =>
  certificatePages.find((page) => page.field === field)?.scans[0].src;

export default function Certificates() {
  return (
    <section
      id='certificates'
      className='deck bg-paper px-gutter pb-section pt-anchor'>
      <div className='under mx-auto max-w-[1200px]'>
        <h2
          data-anim=''
          className='unmask plane far mb-[clamp(40px,4.4cqw,68px)] text-section'>
          Certificates and awards
        </h2>
        <ul
          data-anim=''
          className='plane near grid grid-cols-3 gap-x-[clamp(16px,2.6cqw,32px)] gap-y-10 narrow:grid-cols-1 narrow:gap-y-8'>
          {certificates.map(({ title, detail, field, award }, i) => {
            const scan = findScan(field);
            return (
              <li
                key={title}
                id={field}
                style={{ "--i": i } as CSSProperties}
                className='rise scroll-mt-[35vh]'>
                {scan ? (
                  <Link
                    href={`/certs/${field}`}
                    className='block font-semibold text-link'>
                    {/* The title under it already names it. */}
                    <SkeletonImage
                      src={scan}
                      alt=''
                      sizes='(min-width: 1344px) 379px, (min-width: 641px) 31vw, 92vw'
                      className={`mb-4 w-full rounded-xl shadow-[0_0_0_1px_rgb(120_120_128/.28)] ${
                        // Trimming their edges lines up the text under them.
                        award ? "aspect-[1.38] object-cover" : ""
                      }`}
                    />
                    {title}
                  </Link>
                ) : (
                  <p className='font-semibold'>{title}</p>
                )}
                <p className='text-muted'>{detail}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
