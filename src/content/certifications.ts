import { approvedCertificates } from "./approved-assets";
import type { Credential, Experience } from "./models";
import { experience } from "./experience";
import { achievements } from "./achievements";

function program(id: Experience["id"]) {
  const entry = experience.find(e => e.id === id);
  if (!entry) throw new Error("Missing program " + id);
  return entry;
}

function participation(id: "uhack" | "venturex") {
  const event = achievements.find(a => a.id === id);
  if (!event) throw new Error("Missing event " + id);
  return {
    id, achievementId: id, issuer: event.organizer, period: event.date,
    group: "Hackathon Participation", classification: "Participation",
  };
}

const netcamp = {
  experienceId: "netcamp", issuer: program("netcamp").organization,
  group: "Networking and Web Development", classification: "Technical training",
} as const;

type Reviewed = Omit<Credential, "publiclyVisible" | "received" | "reviewed" | "id"> & { id: keyof typeof approvedCertificates };
const reviewed: Reviewed[] = [
  {
    id: "pbel", experienceId: "pbel", title: program("pbel").title,
    group: "Generative AI", issuer: "IBMMooc", date: "16 September 2026",
    classification: "Virtual internship",
    notes: "Provided by IBMCEP on IBM Developer Skills Network. Completed with a passing grade.",
  },
  {
    id: "mnnit", experienceId: "mnnit", title: program("mnnit").title,
    group: "Artificial Intelligence and Machine Learning",
    issuer: "Innovation & Incubation Hub MNNIT Foundation (IIHMF)", classification: "Summer internship",
  },
  { ...netcamp, id: "netcamp-1", title: "Certificate of Industrial Training" },
  { ...netcamp, id: "netcamp-2", title: "Certificate in Android with Core Java", group: "Android and Core Java" },
  { ...netcamp, id: "netcamp-3", title: "Certificate of Summer Internship", classification: "Summer internship" },
  { ...netcamp, id: "netcamp-4", title: "Certificate in Network Management and Web Development with Ethical Hacking" },
  { ...participation("uhack"), title: "UHack 4.0 — Certificate of Appreciation" },
  {
    ...participation("venturex"), title: "VentureX — Certificate of Participation",
    date: "18 August 2026", notes: "Team Model Mavericks · E-Summit 2026. The Entrepreneurship Cell is named as organizer.",
    issuer: undefined,
  },
  {
    id: "yes", title: "Youth Empowerment & Skills (YES!+)", issuer: "The Art of Living",
    group: "Professional and Personal Development", period: "16–19 April 2026",
    classification: "Personal development",
    notes: "Completed the YES!+ program at United Group of Institutions, Naini, Prayagraj, gaining exposure to personal development, communication, creativity and leadership skills.",
  },
];

// Publication requires a separately approved asset for this exact record.
export const certifications: Credential[] = reviewed.map(item => ({
  ...item, received: true, reviewed: true, publiclyVisible: true,
  preview: approvedCertificates[item.id],
}));

export const cloudLearning = {
  group: "Cloud Learning", title: "Google Cloud — Hands-on Learning",
  description: "Completed practical cloud learning exercises involving environment setup, Python virtual environments, speech services, and Cloud Run-related activities.",
};
