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
  {
    kind: "study",
    title: "ANVAYA Healthcare",
    slug: "anvaya-healthcare",
    category: "Digital Healthcare",
    summary:
      "A digital healthcare platform prototype exploring ABHA/ABDM integration, patient-controlled medical record access and hospital-managed report uploads. Our six-member team developed it for the Smart India Hackathon internal college round.",
    technologies: [],
    study: {
      status: "Prototype",
      subtitle: "Consent-Based Digital Healthcare Platform",
      role: "Frontend Developer & Research Contributor",
      teamSize: 6,
      development: "July – September 2026",
      event: {
        name: "Smart India Hackathon",
        distinction: "— Internal College Round",
        location: "United College of Engineering & Research, Prayagraj",
      },
      concepts: [
        "HealthTech",
        "ABHA/ABDM Research",
        "Healthcare System Design",
        "Consent-Based Access",
      ],
      problem:
        "Patients often have reports scattered across hospitals, clinics and labs. Doctors may lack relevant history during consultations, while sharing entire files can expose unrelated information.",
      proposedSolution:
        "A shared workspace would let hospitals add reports, patients organize them and doctors request only the records relevant to a consultation.",
      implementation:
        "We built a frontend prototype and researched interoperability. Patient identification, report storage, hospital connections and consent handling remained proposed workflows.",
      modules: [
        {
          name: "Patient dashboard",
          format: "Patients",
          purpose:
            "View reports, organize medical history and approve or deny requests.",
        },
        {
          name: "Doctor dashboard",
          format: "Doctors",
          purpose:
            "Request specific records and review them only after authorization.",
        },
        {
          name: "Report uploads",
          format: "Hospitals",
          purpose:
            "Allow authorized staff to upload PDF reports to a patient’s record.",
        },
        {
          name: "Role-based permissions",
          format: "Access design",
          purpose:
            "Separate the actions available to patients, doctors and hospital staff.",
        },
      ],
      workflow: "patient-consent",
      proposedArchitecture:
        "We considered Node.js and Express.js for backend services, MongoDB for storage, JWT for authentication, role-based access control for authorization and FHIR for exchanging health records. These were design options. The prototype’s implementation stack is unconfirmed.",
      contribution:
        "I contributed to the frontend prototype and researched the Ayushman Bharat Health Account (ABHA) and Ayushman Bharat Digital Mission (ABDM). I helped plan how identification, hospital uploads and patient authorization could fit together. My integration work was research and planning only.",
      challenges: [
        "Mapping different permissions to clear screens while keeping patients in control of sharing.",
        "Coordinating research and frontend work across six teammates for the internal round.",
      ],
      lessons: [
        "I learned to separate patient identity from consent and to translate healthcare interoperability requirements into interface decisions.",
      ],
      future:
        "Future work could test ABHA authentication in the ABDM Sandbox, implement controlled uploads and consent records, and evaluate FHIR exchange with authorized systems. Encryption, audit trails, mobile accessibility and independent security and compliance assessments would also be needed.",
    },
  },
  {
    kind: "title",
    title: "Student Performance Prediction System",
    slug: "student-performance-prediction",
  },
];
