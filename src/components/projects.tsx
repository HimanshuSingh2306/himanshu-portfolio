import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, Braces } from "lucide-react";
import type { Project } from "@/content/models";

export const preview = process.env.NODE_ENV === "development";

export function Actions({ project: p }: { project: Project }) {
  if (p.kind === "title") return null;
  return (
    <>
      {p.kind === "study" && p.study.concepts && (
        <ul className="tags" aria-label="Project concepts">
          {p.study.concepts.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
      {p.technologies.length > 0 && (
        <ul className="tags">
          {p.technologies.map((t) => (
            <li key={t}>
              {(t === "HTML5" || t === "CSS3") && (
                <Image
                  src={"/skills/" + t.toLowerCase() + ".webp"}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  loading="lazy"
                />
              )}
              {t === "Team AI API integration" && <Braces size={16} aria-hidden />}
              {t}
            </li>
          ))}
        </ul>
      )}
      <div className="resources">
        {p.github && <a href={p.github}>GitHub ↗</a>}
        {p.demo && <a href={p.demo}>Live demo ↗</a>}
      </div>
    </>
  );
}

export function Artwork({ index }: { index: number }) {
  return (
    <div className={"art art" + index}>
      <svg viewBox="-200 -100 400 200" aria-hidden>
        {Array.from({ length: 32 }, (_, i) => {
          const angle = (i * 180) / 32;
          if (index === 1)
            return (
              <rect
                key={i}
                x="-65"
                y="-65"
                width="130"
                height="130"
                rx="20"
                transform={
                  "rotate(" + angle + ") scale(" + (1 - i * 0.021) + ")"
                }
              />
            );
          if (index === 2)
            return (
              <path
                key={i}
                d="M-210 0Q-90 -160 0 0T210 0"
                transform={
                  "translate(0 " + (i * 3 - 44) + ") rotate(" + (i - 16) + ")"
                }
              />
            );
          return (
            <ellipse
              key={i}
              rx={index === 3 ? 48 : 86}
              ry={index === 4 ? 20 : 35}
              transform={
                "rotate(" +
                angle +
                ") translate(" +
                (index === 3 ? 36 : 0) +
                " 0)"
              }
            />
          );
        })}
      </svg>
      <small>Concept artwork</small>
    </div>
  );
}

export function ProjectCard({
  project: p,
  index,
}: {
  project: Project;
  index: number;
}) {
  const study = p.kind === "study" ? p.study : undefined;
  const contribution = p.kind === "card" ? p.contribution : undefined;
  const result = study?.prediction?.screens[0];
  const image = p.kind !== "title" && p.screenshots?.[0];
  return (
    <article className={study ? "project featured" : "project"}>
      {result ? (
        <figure className="result-cover">
          <Image
            {...result}
            alt={result.alt}
            sizes="(max-width: 508px) calc(100vw - 68px), (max-width: 760px) 440px, (max-width: 1340px) 33vw, 440px"
          />
          <figcaption className="mono">Streamlit · Prediction result</figcaption>
        </figure>
      ) : image ? (
        <Image
          {...image}
          alt={image.alt}
          sizes="(max-width:760px) 90vw, (max-width:1050px) 50vw, 588px"
        />
      ) : (
        <Artwork index={study?.artwork ?? index} />
      )}
      <div className="pad">
        <span className="mono">
          {String(index + 1).padStart(2, "0")} /{" "}
          {p.kind !== "title" && p.category ? p.category : "Project"}
        </span>
        <h3>{p.title}</h3>
        {study && (
          <>

            <p className="role">
              {study.status} · {study.role}
              {study.workflow && (
                <>
                  <br />
                  {study.development}
                </>
              )}
            </p>
          </>
        )}
        {p.kind !== "title" && (
          <>
            <p>{p.summary}</p>
            {contribution && (
              <p className="contribution">
                <strong>My contribution</strong> {contribution}
              </p>
            )}
            <Actions project={p} />
            {study?.event && (
              <p className="honor">
                <Award size={18} aria-hidden />
                {study.event.name} {study.event.distinction}
              </p>
            )}
          </>
        )}
        {(p.kind === "study" || preview) && (
          <Link
            aria-label={
              (p.kind === "study" ? "View Case Study" : "Preview layout") +
              " for " +
              p.title
            }
            className="study"
            href={"/projects/" + p.slug}
          >
            {p.kind === "study" ? "View Case Study" : "Preview layout"}{" "}
            <ArrowUpRight size={17} />
          </Link>
        )}
      </div>
    </article>
  );
}
