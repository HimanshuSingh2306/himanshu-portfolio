import Image from "next/image";
import { DocumentViewer } from "./document-viewer";
import { CertificateAction } from "./records";
import Link from "next/link";
import { achievements } from "@/content/achievements";
import { certifications, cloudLearning } from "@/content/certifications";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import type { Achievement } from "@/content/models";

function ProjectLink({ slug }: { slug?: string }) {
  const project = projects.find(p => p.kind === "study" && p.slug === slug);
  return project && <Link href={"/projects/" + project.slug}>{project.title} →</Link>;
}

function Participation({ event }: { event: Achievement }) {
  return (
    <details className="participation">
      <summary>
        <strong>{event.title}</strong>
        <span>{event.classification} · {event.date}</span>
      </summary>
      <p>{event.description}</p>
      {event.detail && <p>{event.detail}</p>}
      {event.organizer && <p>Organized by {event.organizer}</p>}
      {event.photo && (
        <figure className="event-photo">
          <Image {...event.photo} alt={event.photo.alt} unoptimized loading="lazy" />
          <figcaption>VentureX · E-Summit 2026 at IIT (ISM) Dhanbad</figcaption>
        </figure>
      )}
      <CertificateAction records={certifications.filter(c => c.achievementId === event.id)} />
      <ProjectLink slug={event.project} />
    </details>
  );
}

export function Milestones() {
  return (
    <>
      <div className="milestones">
        {achievements.filter(a => a.featured).map(a => (
          <article key={a.id} className="panel">
            <span className="mono">{a.classification}</span>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            <small>{[a.date, a.location].filter(Boolean).join(" · ")}</small>
            <ProjectLink slug={a.project} />
            {a.letter && <DocumentViewer label="View Appreciation Letter" items={[{title: a.title, media: a.letter}]} />}
          </article>
        ))}
      </div>
      <h3 className="more-events">Hackathon participation</h3>
      {achievements.filter(a => !a.featured).map(a => <Participation key={a.id} event={a} />)}
    </>
  );
}

const date = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export function Learning() {
  const groups = new Set(certifications.map(c => c.group));
  return (
    <div className="learning">
      {[...groups, cloudLearning.group].map(group => (
        <details key={group}>
          <summary>{group}</summary>
          {group === cloudLearning.group && (
            <article><h3>{cloudLearning.title}</h3><p>{cloudLearning.description}</p></article>
          )}
          {certifications.filter(c => c.group === group).map(c => {
            const e = experience.find(entry => entry.id === c.experienceId);
            const period = e?.startDate && e.endDate
              ? date.formatRange(new Date(e.startDate), new Date(e.endDate))
              : c.period;
            return (
              <article key={c.id} data-credential={c.id}>
                <h3>{c.title}</h3>
                <p>{[c.classification, c.issuer, period].filter(Boolean).join(" · ")}</p>
                {c.date && <p>Issued {c.date}</p>}
                {c.notes && <p>{c.notes}</p>}
                <CertificateAction records={[c]} />
              </article>
            );
          })}
        </details>
      ))}
    </div>
  );
}
