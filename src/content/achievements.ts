import { appreciation, campus } from "./approved-assets";
import type { Achievement } from "./models";

export const academics = {
  institution: "United College of Engineering & Research, Prayagraj",
  cgpa: "9.0",
  semester1: "8.95",
  semester2: "9.00",
};

export const achievements: Achievement[] = [
  {
    id: "evolothon", title: "EVOLOTHON Hackathon", classification: "Grand Finale Participant",
    featured: true, date: "2026", location: "Lucknow", role: "Frontend Developer",
    project: "kairo-ai",
    description: "Reached the grand finale of EVOLOTHON in Lucknow as a frontend developer contributing to KAIRO AI, an AI-powered student productivity and career workspace MVP.",
  },
  {
    id: "top-ten", title: "First Semester Academic Top-10", classification: "Academic recognition",
    featured: true, location: academics.institution,
    description: `Recognized among the Top-10 students for first-semester academic performance with an SGPA of ${academics.semester1}/10.`,
  },
  {
    id: "letter", letter: appreciation, title: "Academic Letter of Appreciation", classification: "First sessional test",
    featured: true, date: "14 November 2025", location: academics.institution,
    description: "Received a Letter of Appreciation for outstanding performance in the first sessional test, achieving 95 out of 100 marks.",
  },
  {
    id: "venturex", photo: campus, title: "VentureX", classification: "Participant", date: "7–9 August 2026",
    location: "Indian Institute of Technology (Indian School of Mines), Dhanbad",
    organizer: "Entrepreneurship Cell", team: "Model Mavericks", parent: "E-Summit 2026",
    description: "Participated in the 36-hour VentureX hackathon as part of E-Summit 2026 at IIT (ISM) Dhanbad with Team Model Mavericks, exploring an E-Waste Recommerce and Buyback problem statement through collaborative ideation and time-constrained problem-solving.",
    detail: "Our team selected the problem statement during the event.",
  },
  {
    id: "uhack", title: "UHack 4.0", classification: "Hackathon Participant",
    date: "17–18 March 2026", organizer: "United Group of Institutions, Prayagraj", role: "Researcher",
    description: "Participated in UHack 4.0 as a researcher, contributing to project research, problem analysis, and presentation preparation in a collaborative hackathon environment.",
  },
  {
    id: "sih", title: "Smart India Hackathon", classification: "Internal College Round",
    date: "2026", project: "anvaya-healthcare",
    description: "Participated in the internal college round of Smart India Hackathon with the ANVAYA Healthcare prototype, contributing to frontend development, healthcare research and conceptual ABHA/ABDM integration planning.",
  },
];
