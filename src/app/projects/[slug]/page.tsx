import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { Actions, Artwork, preview } from "@/components/projects";
import { ThemeToggle } from "@/components/theme-toggle";

export function generateStaticParams() {
  return projects
    .filter((p) => p.kind === "study" || preview)
    .map(({ slug }) => ({ slug }));
}

export default async function Detail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((item) => item.slug === slug);
  if (!p || (!preview && p.kind !== "study")) notFound();
  const study = p.kind === "study" ? p.study : undefined;
  const images = p.kind !== "title" ? p.screenshots : undefined;
  const sections = [
    ["Overview", p.kind !== "title" ? p.summary : undefined],
    ["Problem statement", study?.problem],
    ["Proposed solution", study?.proposedSolution],
    ["My contribution", study?.contribution],
    ["Technical architecture", study?.architecture],
    ["Implementation", study?.implementation],
    ["Challenges", study?.challenges],
    ["Verified outcomes", study?.verifiedOutcomes],
    ["Lessons learned", study?.lessons],
  ] as const;
  return (
    <main className="wrap detail">
      <div className="bar">
        <Link href="/#projects">← All projects</Link>
        <ThemeToggle />
      </div>
      <span className="mono">
        {preview ? "Development preview" : "Case study"}
      </span>
      <h1>{p.title}</h1>
      <Actions project={p} />
      {preview && p.kind === "title" && <p>Technology tags pending</p>}
      {images?.length ? (
        images.map((image) => (
          <Image key={image.src} {...image} alt={image.alt} />
        ))
      ) : (
        <Artwork index={projects.indexOf(p)} />
      )}
      {sections.map(
        ([title, content]) =>
          (content || preview) && (
            <section key={title}>
              <h2>{title}</h2>
              {Array.isArray(content) ? (
                content.map((line) => <p key={line}>{line}</p>)
              ) : (
                <p>{content ?? "Content pending"}</p>
              )}
            </section>
          ),
      )}
    </main>
  );
}
