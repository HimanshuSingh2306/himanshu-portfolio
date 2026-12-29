import type { Project } from "./models";

export const projects: Project[] = [
  {
    kind: "study",
    title: "KAIRO AI",
    slug: "kairo-ai",
    category: "AI · EdTech · Career Development",
    summary:
      "An AI-integrated student workspace MVP designed to simplify academic guidance, document organization, internship discovery and career planning. Our three-member team developed it for the EVOLOTHON Hackathon.",
    technologies: ["HTML5", "CSS3", "AI API Integration"],
    study: {
      subtitle: "AI-Powered Student Workspace",
      status: "Working MVP",
      role: "Frontend Developer",
      teamSize: 3,
      development: "June 2026",
      event: {
        name: "EVOLOTHON",
        distinction: "Grand Finale Participant",
        location: "Lucknow, Uttar Pradesh, India",
      },
      problem:
        "Students often switch between separate platforms to ask academic questions, find documents, explore internships and plan their next steps.",
      proposedSolution:
        "We brought these tasks into one workspace, using a shared navigation system to connect AI-assisted guidance with academic and career resources.",
      modules: [
        {
          name: "AI Mentor",
          format: "Chat interface preview",
          purpose: "Ask academic questions and get learning guidance.",
        },
        {
          name: "Smart Vault",
          format: "Dashboard preview",
          purpose: "Organize academic documents and certificates.",
        },
        {
          name: "Internship Finder",
          format: "Dashboard preview",
          purpose: "Explore relevant internship opportunities.",
        },
        {
          name: "Career Workspace",
          format: "Concept presentation",
          purpose: "Plan career goals and identify skills to develop.",
        },
      ],
      implementation:
        "Our team integrated an AI API into the working MVP. The interfaces below illustrate intended workflows. Backend functionality for each module has not been verified.",
      contribution:
        "I built the landing page, navigation, hero and feature previews in HTML5 and CSS3. I also designed the branding, statistics and information sections, keeping typography, color and spacing consistent throughout.",
      challenges: [
        "Making four different student workflows easy to understand through a consistent interface.",
        "Coordinating frontend priorities with teammates while balancing design quality against the hackathon deadline.",
      ],
      lessons: [
        "I learned to organize a multi-feature product into clear page sections and communicate AI workflows through interface previews.",
        "Working on a hackathon MVP helped me prioritize essential screens and explain design decisions to teammates.",
      ],
      future:
        "Potential improvements include more personalized mentoring and career plans, internship recommendations, richer dashboards, document management and account controls. Further work could also address backend scaling, accessibility and mobile usability.",
    },
  },
  { kind: "title", title: "ANVAYA Healthcare", slug: "anvaya-healthcare" },
  {
    kind: "title",
    title: "Student Performance Prediction System",
    slug: "student-performance-prediction",
  },
];
