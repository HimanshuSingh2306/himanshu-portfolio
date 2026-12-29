import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/models";

export const preview = process.env.NODE_ENV === "development";

export function Actions({ project: p }: { project: Project }) {
  if (p.kind === "title") return null;
  return (
    <>
      {p.technologies.length > 0 && (
        <ul className="tags">
          {p.technologies.map((t) => (
            <li key={t}>{t}</li>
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
      <small>Screenshot placeholder</small>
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
  const contribution =
    p.kind === "study"
      ? p.study.contribution
      : p.kind === "card"
        ? p.contribution
        : undefined;
  const image = p.kind !== "title" && p.screenshots?.[0];
  return (
    <article className="project">
      {image ? (
        <Image
          {...image}
          alt={image.alt}
          sizes="(max-width:760px) 90vw, (max-width:1050px) 50vw, 588px"
        />
      ) : (
        preview && <Artwork index={index} />
      )}
      <div className="pad">
        <span className="mono">
          {String(index + 1).padStart(2, "0")} /{" "}
          {p.kind !== "title" && p.category ? p.category : "Project"}
        </span>
        <h3>{p.title}</h3>
        {p.kind !== "title" && (
          <>
            <p>{p.summary}</p>
            {contribution && (
              <p className="contribution">
                <strong>My contribution</strong> {contribution}
              </p>
            )}
            <Actions project={p} />
          </>
        )}
        {(p.kind === "study" || preview) && (
          <Link
            aria-label={
              (p.kind === "study" ? "Case study" : "Preview layout") +
              " for " +
              p.title
            }
            className="study"
            href={"/projects/" + p.slug}
          >
            {p.kind === "study" ? "Case study" : "Preview layout"}{" "}
            <ArrowUpRight size={17} />
          </Link>
        )}
      </div>
    </article>
  );
}
