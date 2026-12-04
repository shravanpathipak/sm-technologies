import type { MetadataRoute } from "next";
import { projects, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: site.url, lastModified },
    { url: `${site.url}/work`, lastModified },
    { url: `${site.url}/contact`, lastModified },
    ...projects.map((project) => ({
      url: `${site.url}/work/${project.slug}`,
      lastModified,
    })),
  ];
}
