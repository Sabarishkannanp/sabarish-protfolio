import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { cloudDreamsProjects, freelanceProjects, projects } from "@/data/projects";
import { site } from "@/data/site";

// One-page site: include hero, OG, certificate, and all existing project images for Google Images.
export default function sitemap(): MetadataRoute.Sitemap {
  const candidates = [
    "/hero.png",
    "/og.jpg",
    "/certificate.jpg",
    ...[...cloudDreamsProjects, ...freelanceProjects, ...projects].map((p) => p.image),
  ];

  const images = Array.from(new Set(candidates))
    .filter((img) => fs.existsSync(path.join(process.cwd(), "public", img)))
    .map((img) => `${site.url}${img}`);

  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images,
    },
  ];
}
