import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// One-page site: the home URL plus its images (helps Google Images index the hero and OG card).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${site.url}/hero.png`, `${site.url}/og.jpg`],
    },
  ];
}
