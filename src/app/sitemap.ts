import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { certificatePages } from "@/models/certificates";
import { projects } from "@/models/projects";

// Only addresses. Google ignores priority and changeFrequency, and there's no
// record of when each page last changed for an honest lastModified.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...projects.map(({ id }) => ({ url: `${siteUrl}/works/${id}` })),
    ...certificatePages.map(({ field }) => ({ url: `${siteUrl}/certs/${field}` })),
  ];
}
