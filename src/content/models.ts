type Url = `https://${string}`;
type Pdf = `/${string}.pdf`;
export type ImageAsset = {
  src: `/${string}.${"webp" | "avif" | "jpg" | "png"}`;
  alt: string;
  width: number;
  height: number;
};

export interface Profile {
  name: string;
  role: string;
  introduction: string;
  portrait?: ImageAsset;
  bio: string;
  contact?: {
    email?: string;
    github?: Url;
    linkedin?: Url;
    other?: { label: string; url: Url }[];
  };
}

interface CaseStudy {
  concepts?: string[];
  proposedArchitecture?: string;
  workflow?: "patient-consent";

  subtitle: string;
  status: string;
  role: string;
  teamSize?: number;
  artwork?: number;
  prediction?: {
    training: string;
    dataset: string;
    results: { model: string; mae: string; mse: string; rmse: string; r2: string }[];
    application: string;
    screens: [ImageAsset, ...ImageAsset[]];
  };
  development: string;
  event?: { name: string; distinction: string; location: string };
  modules?: { name: string; format: string; purpose: string }[];
  future?: string;
  architecture?: string;
  lessons?: string[];
  problem: string;
  proposedSolution: string;
  contribution: string;
  implementation: string;
  challenges: string[];
  verifiedOutcomes?: string[];
}

interface ProjectDetails {
  category?: string;
  contribution?: string;
  summary: string;
  screenshots?: ImageAsset[];
  technologies: string[];
  github?: Url;
  demo?: Url;
}

export interface SearchCopy {
  title: string;
  description: string;
  imageAlt: string;
}

export type Project = { title: string; slug: string } & (
  | { kind: "title" }
  | ({ kind: "card" } & ProjectDetails)
  | ({ kind: "study"; seo: SearchCopy & { credit: "author" | "contributor" }; study: CaseStudy } & ProjectDetails)
);

export interface Background {
  education: {
    institution: string;
    title: string;
    authority: string;
    date: string;
    score: string;
    semesterResults?: string;
    detail?: string;
    logo?: ImageAsset;
    accomplishments?: string[];
  }[];
  skills: {
    category: string;
    items: { name: string; icon?: string; status?: "Basic" | "Learning" }[];
  }[];
  experience: Experience[];
  achievements: Achievement[];
  certifications: Credential[];
  resume?: { file: Pdf; title: string };
}

export interface Experience {
  id: "pbel" | "mnnit" | "netcamp";
  organization: string;
  title: string;
  category: string;
  domain?: string;
  startDate?: string;
  endDate?: string;
  duration?: string;
  mode?: "Virtual" | "Offline" | "Hybrid";
  status: "Completed" | "Ongoing" | "Incomplete";
  description: string;
  detailLabel: string;
  responsibilities: string[];
  technologies: string[];
  outcomes?: string[];
  achievement?: string;
  projectTitle?: string;
  associatedProjectSlug?: string;
  stipend?: { amount: number; currency: "INR" };
  logo?: ImageAsset;
  supportingLinks?: Url[];
}

export type ApprovedDocument =
  | { kind: "image"; image: ImageAsset }
  | { kind: "pdf"; file: Pdf; alt: string };

export interface Achievement {
  letter?: ApprovedDocument;
  photo?: ImageAsset;
  id: "evolothon" | "top-ten" | "letter" | "venturex" | "uhack" | "sih";
  title: string;
  classification: string;
  description: string;
  date?: string;
  featured?: boolean;
  location?: string;
  organizer?: string;
  team?: string;
  parent?: string;
  role?: string;
  project?: string;
  detail?: string;
}

export interface Credential {
  group: string;
  classification: string;
  achievementId?: Achievement["id"];
  reviewed: boolean;
  notes?: string;
  period?: string;
  id: string;
  experienceId?: Experience["id"];
  title: string;
  issuer?: string;
  date?: string;

  received: boolean;
  publiclyVisible: boolean;
  verification?: Url;
  preview?: ApprovedDocument;
}
