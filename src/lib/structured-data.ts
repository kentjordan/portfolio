import Portrait from "@/assets/work/portrait.webp";
import { socials } from "@/lib/contact";
import { siteUrl } from "@/lib/site";

// What the pages are about, in schema.org's vocabulary, for search engines. Only
// state what the page itself shows: Google ignores or penalizes anything else.

const websiteId = `${siteUrl}/#website`;
const personId = `${siteUrl}/#kent`;

/** The home page: the site, and the person it's about. */
export const homeData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      // The name Google shows above the page's title.
      name: "Kent John Jordan",
      alternateName: "Kent Jordan",
      url: siteUrl,
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": siteUrl,
      url: siteUrl,
      isPartOf: { "@id": websiteId },
      mainEntity: {
        "@type": "Person",
        "@id": personId,
        name: "Kent John Jordan",
        alternateName: ["Kent Jordan", "Kent John B. Jordan"],
        url: siteUrl,
        image: `${siteUrl}${Portrait.src}`,
        jobTitle: "Full-Stack Developer and AI Engineer",
        worksFor: { "@type": "Organization", name: "WrkPod Inc." },
        nationality: { "@type": "Country", name: "Philippines" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bacolod City",
          addressCountry: "PH",
        },
        knowsAbout: [
          "Full-stack web development",
          "Mobile app development",
          "Machine learning",
          "Generative AI",
          "AI agents",
        ],
        award: [
          "Best Thesis, College of Computing Studies, University of St. La Salle, 2026",
          "1st Runner-Up, Code Fest, 2020",
          "3rd Prize, “The Matrix” Coding Game, 2020",
        ],
        sameAs: socials.map(({ href }) => href),
      },
    },
  ],
};

/**
 * Any other page, and its place under the home page. It credits Kent with the
 * page, not with the whole project, since some were made with other people.
 */
export function pageData({
  path,
  name,
  description,
  image,
}: {
  path: string;
  name: string;
  description: string;
  image?: string;
}) {
  const url = `${siteUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name,
        description,
        primaryImageOfPage: image && {
          "@type": "ImageObject",
          url: `${siteUrl}${image}`,
        },
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        author: {
          "@type": "Person",
          "@id": personId,
          name: "Kent John Jordan",
          url: siteUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Kent John Jordan", item: siteUrl },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}
