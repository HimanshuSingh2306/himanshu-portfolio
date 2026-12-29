import { ConsentFlow } from "@/components/consent-flow";
import Link from "next/link";
import Image from "next/image";
import { Award } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { Actions, Artwork, preview } from "@/components/projects";
import { SectionEntrances } from "@/components/section-entrances";
import { ThemeToggle } from "@/components/theme-toggle";

import { PageData } from "@/components/page-data";
import { pageMetadata } from "@/content/seo";

const metrics = ["MAE", "MSE", "RMSE", "R²"] as const;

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
  return p.kind === "study" ? pageMetadata(p) : { title: p.title, robots: { index: false } };
}

export default async function Detail(props: Props) {
  const p = await getProject(props);
  const study = p.kind === "study" ? p.study : undefined;
  const images = p.kind !== "title" ? p.screenshots : undefined;
  const prediction = study?.prediction;
  const event = study?.event;
  const pending = !study && preview;
  const sections = [
    ["Problem statement", study?.problem],
    [
      prediction ? "Approach" : study?.workflow ? "Overview & proposed solution" : "Proposed solution",
      study?.proposedSolution,
    ],
    ["Technical architecture", study?.architecture],
    ["Verified outcomes", study?.verifiedOutcomes],
  ] as const;
  return (
    <main className="wrap detail" aria-label={p.title}>
      {p.kind === "study" && <PageData project={p} />}
      <div className="bar">
        <Link prefetch={false} href="/#projects">← All projects</Link>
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
        {!images?.length && <Artwork index={study?.artwork ?? projects.indexOf(p)} />}
      </div>
      {study && (
        <dl className="facts">
          <div>
            <dt>My role</dt>
            <dd>{study.role}</dd>
          </div>
          <div>
            <dt>{prediction ? "Dataset" : "Team"}</dt>
            <dd>{prediction?.dataset ?? study.teamSize + " members"}</dd>
          </div>
          <div>
            <dt>Development</dt>
            <dd>{study.development}</dd>
          </div>
        </dl>
      )}
      {study && (
        <section className="ownership">
          <h2>My contribution</h2>
          <p>{study.contribution}</p>
        </section>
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
              {prediction ? "Dataset & preprocessing" : study.workflow
                ? "Prototype scope"
                : "Implementation & technology"}
            </h2>
            <Actions project={p} />
            <p>{study.implementation}</p>
            {study.modules && (
              <div data-entrance="">
                <SectionEntrances />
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
              </div>
            )}
          </section>
          {study.workflow === "patient-consent" && <ConsentFlow />}
          {study.proposedArchitecture && (
            <section>
              <h2>Proposed Technical Architecture</h2>
              <p>{study.proposedArchitecture}</p>
            </section>
          )}
          {prediction && (
            <>
              <section>
                <h2>Feature engineering &amp; training</h2>
                <p>{prediction.training}</p>
              </section>
              <section>
                <h2>Model evaluation</h2>
                <table className="scores">
                  <caption>Test results · Linear Regression selected</caption>
                  <thead><tr>{["Model", ...metrics].map(label =>
                    <th key={label} scope="col">{label}</th>
                  )}</tr></thead>
                  <tbody>{prediction.results.map(row => (
                    <tr key={row.model}>
                      <th scope="row">{row.model}</th>
                      {[row.mae, row.mse, row.rmse, row.r2].map((value, i) => (
                        <td key={i}><span aria-hidden>{metrics[i]}</span>{value}</td>
                      ))}
                    </tr>
                  ))}</tbody>
                </table>
                <p>Linear Regression had the highest R² and the lowest mean absolute error. Its predictions differed from the recorded scores by about 0.45 points on average.</p>
              </section>
              <section className="streamlit">
                <h2>Streamlit application</h2>
                <p>{prediction.application}</p>
                <a href={prediction.screens[0].src}>
                  <Image {...prediction.screens[0]} alt={prediction.screens[0].alt} sizes="(max-width: 760px) 90vw, 660px" />
                </a>
                <details>
                  <summary>Explore the input form and processed values</summary>
                  <div className="modules">
                    {prediction.screens.slice(1).map(image => (
                      <a href={image.src} key={image.src}>
                        <Image {...image} alt={image.alt} sizes="(max-width: 760px) 90vw, 420px" />
                      </a>
                    ))}
                  </div>
                </details>
              </section>
            </>
          )}
          {[
            { title: prediction ? "Challenges & limitations" : "Development challenges", lines: study.challenges },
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
