import { ConsentFlow } from "@/components/consent-flow";
import Link from "next/link";
import Image from "next/image";
import { Award } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { Actions, Artwork, preview } from "@/components/projects";
import { Entrance } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects
    .filter((p) => p.kind === "study" || preview)
    .map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((item) => item.slug === slug);
  if (!p || (!preview && p.kind !== "study")) notFound();
  return p;
}

export async function generateMetadata(props: Props) {
  const p = await getProject(props);
  return {
    title: p.title + " | Himanshu Singh",
    description: p.kind !== "title" ? p.summary : undefined,
  };
}

export default async function Detail(props: Props) {
  const p = await getProject(props);
  const study = p.kind === "study" ? p.study : undefined;
  const images = p.kind !== "title" ? p.screenshots : undefined;
  const event = study?.event;
  const pending = !study && preview;
  const sections = [
    ["Problem statement", study?.problem],
    [
      study?.workflow ? "Overview & proposed solution" : "Proposed solution",
      study?.proposedSolution,
    ],
    ["Technical architecture", study?.architecture],
    ["Verified outcomes", study?.verifiedOutcomes],
  ] as const;
  return (
    <main className="wrap detail">
      <div className="bar">
        <Link href="/#projects">← All projects</Link>
        <ThemeToggle />
      </div>
      <div className="case-hero">
        <div>
          <span className="mono">
            {p.kind === "study"
              ? ["Case study", p.category].filter(Boolean).join(" · ")
              : "Development preview"}
          </span>
          <h1>{p.title}</h1>
          {study && (
            <>
              <strong>{study.subtitle}</strong>
              <p className="role">{study.status}</p>
            </>
          )}
        </div>
        {!images?.length && <Artwork index={projects.indexOf(p)} />}
      </div>
      {study && (
        <dl className="facts">
          <div>
            <dt>My role</dt>
            <dd>{study.role}</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>{study.teamSize} members</dd>
          </div>
          <div>
            <dt>Development</dt>
            <dd>{study.development}</dd>
          </div>
        </dl>
      )}
      {event && (
        <aside id="hackathon" className="honor">
          <Award aria-hidden />
          <div>
            <strong>
              {event.name} {event.distinction}
            </strong>
            <br />
            {event.location}
          </div>
        </aside>
      )}
      {images?.map((image) => (
        <Image key={image.src} {...image} alt={image.alt} />
      ))}
      {p.kind !== "title" && !study?.workflow && (
        <section>
          <h2>Overview</h2>
          <p>{p.summary}</p>
        </section>
      )}
      {pending && <p>Technology tags pending</p>}
      {sections.map(
        ([title, content]) =>
          (content || pending) && (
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
      {study && (
        <>
          <section>
            <h2>
              {study.workflow
                ? "Prototype scope"
                : "Implementation & technology"}
            </h2>
            <Actions project={p} />
            <p>{study.implementation}</p>
            {study.modules && (
              <Entrance>
                {study.workflow && <h3>Proposed features by role</h3>}
                <div className="modules">
                  {study.modules.map((m) => (
                    <article key={m.name}>
                      <span className="mono">{m.format}</span>
                      <h3>{m.name}</h3>
                      <p>{m.purpose}</p>
                    </article>
                  ))}
                </div>
              </Entrance>
            )}
          </section>
          {study.workflow === "patient-consent" && <ConsentFlow />}
          {study.proposedArchitecture && (
            <section>
              <h2>Proposed Technical Architecture</h2>
              <p>{study.proposedArchitecture}</p>
            </section>
          )}
          <section>
            <h2>My contribution</h2>
            <p>{study.contribution}</p>
          </section>
          {[
            { title: "Development challenges", lines: study.challenges },
            { title: "What I learned", lines: study.lessons },
          ].map(({ title, lines }) =>
            lines?.length ? (
              <section key={title}>
                <h2>{title}</h2>
                <ul className="points">
                  {lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>
            ) : null,
          )}
          {study.future && (
            <section>
              <h2>Future scope</h2>
              <p>{study.future}</p>
            </section>
          )}
        </>
      )}
      <Link href="/#projects">Back to projects ↑</Link>
    </main>
  );
}
