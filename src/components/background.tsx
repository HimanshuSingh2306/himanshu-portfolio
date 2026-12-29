import Image from "next/image";
import {
  BrainCircuit,
  PanelsTopLeft,
  ChartNoAxesCombined,
  Smartphone,
  Network,
  Terminal,
  Wrench,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";
import type { Background, ImageAsset } from "@/content/models";

const categories = new Map([
  ["Programming Languages", Terminal],
  ["Artificial Intelligence & Machine Learning", BrainCircuit],
  ["Web Development", PanelsTopLeft],
  ["Data Science", ChartNoAxesCombined],
  ["Android Development", Smartphone],
  ["Data Structures & Algorithms", Network],
  ["Development Tools & Platforms", Wrench],
]);

export function Skills({ groups }: { groups: Background["skills"] }) {
  return (
    <div className="skill-grid">
      {groups.map(({ category, items }) => {
        const Icon = categories.get(category) ?? Terminal;
        return (
          <article className="skill panel" key={category}>
            <h3>
              <Icon size={22} aria-hidden />
              {category}
            </h3>
            <ul className="tags">
              {items.map(({ name, icon, status }) => (
                <li key={name}>
                  {icon && (
                    <Image
                      src={"/skills/" + icon + ".webp"}
                      alt=""
                      unoptimized
                      loading="eager"
                      width={20}
                      height={20}
                    />
                  )}
                  <span>{name}</span>
                  {status && <small>{status}</small>}
                </li>
              ))}
            </ul>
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
  authority?: string;
  detail?: string;
  semesterResults?: string;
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
  authority,
  detail,
  semesterResults,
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
        {authority && <p>{authority}</p>}
        {semesterResults && <p>{semesterResults}</p>}
        {performance && (
          <div className="academic-score">
            <strong>{performance}</strong>
            {detail && <span>{detail}</span>}
          </div>
        )}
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
