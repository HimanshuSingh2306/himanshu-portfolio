import type { Metadata } from "next";
import { isIP } from "node:net";
import type { Project, SearchCopy } from "./models";
import { profile } from "./profile";

export type PublishedStudy = Extract<Project, { kind: "study" }>;

function productionOrigin(value?: string) {
  if (!value || !URL.canParse(value)) return;
  const url = new URL(value);
  const host = url.hostname;
  if (
    url.protocol !== "https:" || url.port || url.username || url.password ||
    url.href !== url.origin + "/" || isIP(host) || host.includes(":") ||
    !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(host) || host.includes("..") ||
    /(^|\.)(localhost|local|internal|chatgpt\.site)$/.test(host)
  ) return;
  return url.origin;
}

const origin = productionOrigin(process.env.SITE_URL);
const production = process.env.NODE_ENV === "production" &&
  (process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : !process.env.VERCEL) &&
  !process.env.CODEX_PREVIEW_HOST;
const indexable = Boolean(origin && production && process.env.ENABLE_INDEXING === "true");

const home: SearchCopy = {
  title: profile.name + " | CSE Student & AI/ML Portfolio",
  description: profile.name + " is a computer science engineering undergraduate (Class of 2029). Explore his AI/ML and software projects, Generative AI internship and training.",
  imageAlt: profile.name + ", computer science engineering undergraduate, Class of 2029. AI/ML and software development.",
};

export const seo = {
  origin, indexable, home,
  name: profile.name,
  siteName: profile.name + " Portfolio",
  profiles: [profile.contact?.github, profile.contact?.linkedin].filter((url) => url !== undefined),
  image: { width: 1200, height: 630, type: "image/png" },
  robots: { index: indexable, follow: indexable },
} as const;

export function pageInfo(project?: PublishedStudy) {
  const copy = project?.seo ?? home;
  const path = project ? "/projects/" + project.slug : "/";
  return {
    ...copy,
    title: project ? copy.title + " | " + seo.name : copy.title,
    url: origin && origin + path,
    image: "/social/" + (project?.slug ?? "home") + ".png",
  };
}

export function pageMetadata(project?: PublishedStudy): Metadata {
  const { title, description, url, image, imageAlt } = pageInfo(project);
  // Relative metadata images otherwise resolve to a framework deployment or localhost URL.
  const images = origin ? [{ ...seo.image, url: origin + image, alt: imageAlt }] : undefined;
  return {
    title, description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { title, description, url, siteName: seo.siteName, type: project ? "article" : "profile", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
