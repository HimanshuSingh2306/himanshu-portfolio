import { CertificateAction } from "./records";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import type { Credential, Experience } from "@/content/models";
import { projects } from "@/content/projects";

const format = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export function ExperienceTimeline({ entries, certificates }: {
  entries: Experience[];
  certificates: Credential[];
}) {
  return (
    <div className="training">
      <p>Hands-on technical training and project work across machine learning, Generative AI, Android development and networking.</p>
      {entries.map(e => {
        const project = projects.find(p => p.slug === e.associatedProjectSlug && p.kind === "study");
        const associated = certificates.filter(c => c.experienceId === e.id && c.received);
        const count = associated.length;
        return (
          <article key={e.id}>
            <div className="period">
              <strong>{e.organization}</strong>
              {e.startDate && e.endDate && (
                <span>
                  <time dateTime={e.startDate}>{format.format(new Date(e.startDate))}</time>
                  {" – "}
                  <time dateTime={e.endDate}>{format.format(new Date(e.endDate))}</time>
                </span>
              )}
              <span>{[e.mode, e.duration].filter(Boolean).join(" · ")}</span>
              <span className="mono">{e.status}</span>
            </div>
            <div className="training-body">
              <h3>{e.title}</h3>
              <p>{e.description}</p>
              {e.projectTitle && <p><strong>Internship project</strong> · {e.projectTitle}</p>}
              {e.achievement && <p>{e.achievement}</p>}
              {project && <Link href={"/projects/" + project.slug}>{project.title} →</Link>}
              <ul className="tags">{e.technologies.map(t => <li key={t}>{t}</li>)}</ul>
              <div className="training-meta">
                {e.stipend && <span>Stipend received · ₹{e.stipend.amount.toLocaleString("en-IN")}</span>}
                {count > 0 && <span><BadgeCheck size={17} aria-hidden />{count === 1 ? "Completion certificate received" : count + " certificates received"}</span>}
              </div>
              <details>
                <summary>{e.detailLabel}</summary>
                <ul className="points">
                  {[...e.responsibilities, ...e.outcomes ?? []].map(line => <li key={line}>{line}</li>)}
                </ul>
              </details>
              <CertificateAction records={associated} />
            </div>
          </article>
        );
      })}
    </div>
  );
}
