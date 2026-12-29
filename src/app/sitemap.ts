import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { pageInfo, seo } from "@/content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!seo.origin) return [];
  const studies = projects.filter((p) => p.kind === "study");
  return [pageInfo(), ...studies.map(pageInfo)].map(({ url }) => ({ url: url! }));
}
