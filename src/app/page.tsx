import { Skills, TimelineEntry } from "@/components/background";
import { SocialLinks } from "@/components/social";
import Image from "next/image";
import { ArrowDown, ArrowUp, FileDown, FileText, Award } from "lucide-react";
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
      body: <Skills groups={data.skills} />,
    },
    {
      name: "Education",
      title: "Education",
      body: data.education.map((e) => (
        <TimelineEntry
          key={e.institution}
          education
          title={[e.qualification, e.field].filter(Boolean).join(" · ")}
          date={e.period ?? "Expected graduation · " + e.expectedGraduation}
          organization={e.institution}
          performance={e.cgpa}
          logo={e.logo}
          accomplishments={e.accomplishments}
        />
      )),
    },
    {
      name: "Experience",
      title: "Experience & training",
      hide: !data.experience.length,
      body: data.experience.length
        ? data.experience.map((e) => (
            <TimelineEntry
              key={e.organization + e.period}
              {...e}
              title={e.role}
              date={e.period + " · " + e.kind}
            />
          ))
        : preview && (
            <TimelineEntry
              title="Internship or training"
              date="Preview · Details pending"
            />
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
              I’m exploring how artificial intelligence and machine learning can
              shape the software we build.
            </p>
            <div className="actions">
              <a className="cta" href="#projects">
                Explore My Work <ArrowDown size={18} />
              </a>
              {data.resume && (
                <a className="resume-action" href="#resume">
                  <FileDown size={18} /> Resume
                </a>
              )}
              <SocialLinks />
            </div>
          </div>
          <div className="identity">
            <Blueprint />
            {profile.portrait && (
              <Image
                className="portrait"
                {...profile.portrait}
                alt={profile.portrait.alt}
                preload
                sizes="(max-width:760px) 180px, 260px"
              />
            )}
          </div>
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
