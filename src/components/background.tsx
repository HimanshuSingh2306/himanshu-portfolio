import Image from "next/image";
import {
  BrainCircuit,
  PanelsTopLeft,
  Database,
  Terminal,
  Wrench,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";
import type { Background, ImageAsset } from "@/content/models";

const categories = new Map([
  ["Programming languages", Terminal],
  ["AI & machine learning", BrainCircuit],
  ["Web development", PanelsTopLeft],
  ["Databases & backend", Database],
  ["Development tools", Wrench],
]);

export function Skills({ groups }: { groups: Background["skills"] }) {
  const entries = groups.length
    ? groups
    : Array.from(categories.keys(), (category) => ({ category, items: [] }));
  return (
    <div className="skill-grid">
      {entries.map(({ category, items }) => {
        const Icon = categories.get(category) ?? Terminal;
        return (
          <article className="skill panel" key={category}>
            <Icon aria-hidden size={25} strokeWidth={1.6} />
            <h3>{category}</h3>
            {items.length ? (
              <ul className="tags">
                {items.map((item) => {
                  const name = typeof item === "string" ? item : item.name;
                  return (
                    <li key={name}>
                      {typeof item !== "string" && (
                        <Image {...item.icon} alt="" width={18} height={18} />
                      )}
                      {name}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <span className="unlisted">Skills pending</span>
            )}
          </article>
        );
      })}
    </div>
  );
}

interface Entry {
  title: string;
  organization?: string;
  date: string;
  logo?: ImageAsset;
  education?: boolean;
  performance?: string;
  responsibilities?: string[];
  accomplishments?: string[];
}
export function TimelineEntry({
  title,
  organization,
  date,
  logo,
  education,
  performance,
  responsibilities,
  accomplishments,
}: Entry) {
  const Icon = education ? GraduationCap : BriefcaseBusiness;
  return (
    <article className="timeline">
      <div className="marker">
        {logo ? (
          <Image {...logo} alt="" width={40} height={40} />
        ) : (
          <Icon aria-hidden />
        )}
      </div>
      <div className="record">
        <span className="mono">{date}</span>
        <h3>{title}</h3>
        {organization && <p>{organization}</p>}
        {performance && <p>CGPA {performance}</p>}
        {responsibilities?.length ? (
          <ul>
            {responsibilities.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : null}
        {accomplishments?.length ? (
          <>
            <h4>Accomplishments</h4>
            <ul>
              {accomplishments.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </article>
  );
}
