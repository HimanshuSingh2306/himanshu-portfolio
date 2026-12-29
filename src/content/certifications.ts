import type { Credential } from "./models";
import { experience } from "./experience";

// Program names are provisional certificate titles until the documents are reviewed.
export const certifications: Credential[] = [
  ...experience.filter(e => e.id === "pbel" || e.id === "mnnit").map(e => ({
    id: e.id, experienceId: e.id, title: e.title,
  })),
  ...[
    "Certificate of Industrial Training",
    "Certificate in Android with Core Java",
    "Certificate of Summer Internship",
    "Certificate in Network Management and Web Development with Ethical Hacking",
  ].map((title, i) => ({
    id: "netcamp-" + (i + 1), experienceId: "netcamp" as const, title,
  })),
].map(record => ({ ...record, received: true, publiclyVisible: false }));
