type Url = `https://${string}`;
type Pdf = `/${string}.pdf`;
type ImageAsset = {
  src: `/${string}.${"webp" | "avif" | "jpg" | "png"}`;
  alt: string;
  width: number;
  height: number;
};

export interface Profile {
  name: string;
  role: string;
  interests: string[];
  portrait?: ImageAsset;
  bio?: string;
  contact?: { email?: string; github?: Url; linkedin?: Url };
}

interface CaseStudy {
  problem: string;
  proposedSolution: string;
  contribution: string;
  implementation: string;
  challenges: string[];
  verifiedOutcomes?: string[];
}

interface ProjectDetails {
  summary: string;
  screenshots?: ImageAsset[];
  technologies: string[];
  github?: Url;
  demo?: Url;
}

export type Project = { title: string; slug: string } & (
  | { kind: "title" }
  | ({ kind: "card" } & ProjectDetails)
  | ({ kind: "study"; study: CaseStudy } & ProjectDetails)
);

export interface Background {
  education: { institution: string; field: string; expectedGraduation: number }[];
  skills: { category: string; items: string[] }[];
  experience: {
    kind: "internship" | "training";
    organization: string;
    role: string;
    period: string;
    responsibilities: string[];
  }[];
  achievements: { event: string; date: string; role?: string; outcome?: string }[];
  certifications: {
    title: string;
    issuer: string;
    date: string;
    verification?: Url;
    preview?: { kind: "image"; image: ImageAsset } | { kind: "pdf"; file: Pdf };
  }[];
  resume?: { file: Pdf; title: string };
}
