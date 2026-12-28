import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  GraduationCap,
  FileText,
  Award,
  BriefcaseBusiness,
} from "lucide-react";
import { profile } from "@/content/profile";
import { background as data } from "@/content/background";
import { projects } from "@/content/projects";
import { Navigation, Entrance } from "@/components/navigation";
import { Blueprint } from "@/components/blueprint";
import { ProjectCard, preview } from "@/components/projects";
import { Certificate, DocumentView } from "@/components/records";

const contact = profile.contact;
const channels = [
  { label: "Email", url: contact?.email && "mailto:" + contact.email },
  { label: "GitHub", url: contact?.github },
  { label: "LinkedIn", url: contact?.linkedin },
  ...(contact?.other ?? []),
].filter((c) => c.url);

function Profiles() {
  return channels.map((c) => (
    <a key={c.label} href={c.url}>
      {c.label} ↗
    </a>
  ));
}

function Pending({ title, icon: Icon }: { title: string; icon: typeof Award }) {
  return (
    preview && (
      <div className="pending">
        <Icon aria-hidden />
        <span>{title} · Placeholder</span>
      </div>
    )
  );
}

export default function Home() {
  const sections = [
    {
      name: "Projects",
      title: "Featured projects",
      body: (
        <div className="projects">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      ),
    },
    {
      name: "About",
      title: "About me",
      body: (
        <div className="split">
          <p className="intro">
            {profile.bio ??
              `I’m ${profile.name}, a Computer Science Engineering student at ${data.education[0]?.institution}. My interests span AI, machine learning, software development and web development.`}
          </p>
          <ul className="interests">
            {profile.interests.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      name: "Skills",
      title: "Technical skills",
      hide: !data.skills.length,
      body: (
        <div className="gallery">
          {data.skills.map((s) => (
            <article className="panel" key={s.category}>
              <h3>{s.category}</h3>
              <p>{s.items.join(" · ")}</p>
            </article>
          ))}
          {!data.skills.length &&
            preview &&
            [
              "Programming languages",
              "AI & machine learning",
              "Web development",
              "Databases & backend",
              "Development tools",
            ].map((s) => (
              <div key={s} className="panel">
                {s}
                <p>Skills pending</p>
              </div>
            ))}
        </div>
      ),
    },
    {
      name: "Education",
      title: "Education",
      body: data.education.map((e) => (
        <article className="timeline" key={e.institution}>
          <GraduationCap aria-hidden />
          <div>
            <span className="mono">
              Expected graduation · {e.expectedGraduation}
            </span>
            <h3>{e.field}</h3>
            <p>{e.institution}</p>
            {e.cgpa && <p>CGPA {e.cgpa}</p>}
          </div>
        </article>
      )),
    },
    {
      name: "Experience",
      title: "Experience & training",
      hide: !data.experience.length,
      body: data.experience.length ? (
        data.experience.map((e) => (
          <article className="timeline" key={e.organization + e.period}>
            <BriefcaseBusiness />
            <div>
              <span className="mono">
                {e.period} · {e.kind}
              </span>
              <h3>{e.role}</h3>
              <p>{e.organization}</p>
              {[...e.responsibilities, ...(e.accomplishments ?? [])].map(
                (r) => (
                  <p key={r}>{r}</p>
                ),
              )}
            </div>
          </article>
        ))
      ) : (
        <Pending title="Internship or training" icon={BriefcaseBusiness} />
      ),
    },
    {
      name: "Credentials",
      title: "Achievements & certifications",
      hide: !data.achievements.length && !data.certifications.length,
      body: (
        <div className="gallery">
          {data.achievements.map((a) => (
            <article className="panel" key={a.event}>
              <span className="mono">{a.date}</span>
              <h3>{a.event}</h3>
              <p>{a.role}</p>
              <p>{a.outcome}</p>
            </article>
          ))}
          {data.certifications.map((item) => (
            <Certificate key={item.title} item={item} />
          ))}
          {preview && !data.achievements.length && (
            <Pending title="Achievement" icon={Award} />
          )}
          {preview && !data.certifications.length && (
            <Pending title="Certificate" icon={FileText} />
          )}
        </div>
      ),
    },
    {
      name: "Resume",
      title: "Resume",
      hide: !data.resume,
      body: data.resume ? (
        <DocumentView {...data.resume} resume />
      ) : (
        <Pending title="Resume PDF" icon={FileText} />
      ),
    },
    {
      name: "Contact",
      title: "Get in touch",
      hide: !channels.length,
      body: channels.length ? (
        <Profiles />
      ) : (
        preview && <p>Contact details pending · Email, GitHub and LinkedIn</p>
      ),
    },
  ].filter((s) => preview || !s.hide);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation
        name={profile.name}
        items={[
          "Home",
          ...sections
            .map((s) => s.name)
            .filter((n) => !["Skills", "Credentials"].includes(n)),
        ]}
      />
      <main id="main" className="wrap">
        <section id="home" className="hero">
          <div>
            <div className="eyebrow mono">
              Portfolio {preview && " / Dev preview"}
            </div>
            <h1>
              {profile.name}
              <span>.</span>
            </h1>
            <h2>{profile.role}</h2>
            <p>
              I’m interested in Artificial Intelligence, Machine Learning and
              Software Development.
            </p>
            <div className="actions">
              <a className="cta" href="#projects">
                Explore My Work <ArrowDown size={18} />
              </a>
              {data.resume && <a href="#resume">Resume ↓</a>}
              <Profiles />
            </div>
          </div>
          {profile.portrait ? (
            <Image {...profile.portrait} alt={profile.portrait.alt} priority />
          ) : (
            <Blueprint />
          )}
        </section>
        {sections.map(({ name, title, body }, i) => (
          <section
            className="portfolio-section"
            id={name.toLowerCase()}
            key={name}
          >
            <Entrance>
              <div className="heading">
                <span className="mono">/ 0{i + 1}</span>
                <h2>{title}</h2>
              </div>
              {body}
            </Entrance>
          </section>
        ))}
      </main>
      <footer className="wrap bar">
        <span>© {profile.name}</span>
        <a href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
