import { academics } from "@/content/achievements";
import { pageInfo, seo, type PublishedStudy } from "@/content/seo";

export function PageData({ project }: { project?: PublishedStudy }) {
  const { url, description, image, imageAlt } = pageInfo(project);
  const person = {
    "@type": "Person",
    name: seo.name,
    url: seo.origin,
    affiliation: { "@type": "CollegeOrUniversity", name: academics.institution },
    sameAs: seo.profiles,
    knowsAbout: ["Machine learning", "Software development", "Frontend development"],
  };
  const data = {
    "@context": "https://schema.org",
    "@type": project ? "WebPage" : "ProfilePage",
    name: project?.title ?? seo.name,
    description, url,
    isPartOf: { "@type": "WebSite", name: seo.siteName, url: seo.origin },
    mainEntity: project ? {
      "@type": "CreativeWork",
      name: project.title,
      description, url,
      [project.seo.credit]: person,
    } : person,
  };

  return (
    <>
      {!seo.origin && (
        <>
          <meta property="og:image" content={image} />
          <meta property="og:image:width" content={String(seo.image.width)} />
          <meta property="og:image:height" content={String(seo.image.height)} />
          <meta property="og:image:alt" content={imageAlt} />
          <meta name="twitter:image" content={image} />
          <meta name="twitter:image:alt" content={imageAlt} />
        </>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }} />
    </>
  );
}
