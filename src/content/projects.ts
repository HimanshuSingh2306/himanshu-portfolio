import type { Project } from "./models";

export const projects: Project[] = [
  {
    kind: "study",
    title: "Student Performance Prediction System",
    slug: "student-performance-prediction-system",
    seo: {
      credit: "author",
      title: "Student Exam Score Prediction with Python & Streamlit",
      description: "An individual machine learning project using Linear Regression on 6,607 student records to predict exam scores in a Python and Streamlit app. Test R² 0.7721, MAE 0.4477.",
      imageAlt: "Student Performance Prediction System with an actual Streamlit prediction result.",
    },
    category: "Machine Learning",
    summary: "I used 6,607 student records to predict exam scores. My Linear Regression model achieved R² 0.7721 and MAE 0.4477 on the test set. I deployed it with Streamlit.",
    technologies: ["Python", "NumPy", "Pandas", "Scikit-learn", "Jupyter Notebook", "Streamlit"],
    github: "https://github.com/HimanshuSingh2306/1st_project",
    // Add demo here after verifying the direct Streamlit URL.
    study: {
      artwork: 2,
      subtitle: "From student data to an interactive score estimate",
      status: "Completed & Deployed",
      role: "Machine Learning Developer",
      development: "Jupyter Notebook → Streamlit",
      problem: "How closely can a model estimate a student’s examination score from study habits, past performance and learning conditions?",
      proposedSolution: "I compared three regression models on the same held-out records, then deployed the model with the lowest prediction error.",
      implementation: "During my AI and ML summer internship (22 May – 22 June 2026), I used a Kaggle dataset with 20 columns, including the target, Exam_Score. I filled missing teacher quality, parental education and distance values with Medium, High School and Near, respectively. I mapped ordered categories to numbers and used one-hot encoding for nominal features.",
      contribution: "I prepared the dataset, trained the models and deployed the Streamlit app as an individual project at IIHMF, MNNIT Allahabad.",
      prediction: {
        training: "I created Study_Efficiency by multiplying study hours by attendance. I trained the models on 80% of the records, evaluated them on the remaining 20% and saved the selected model with Joblib.",
        dataset: "6,607 records",
        results: [
          { model: "Linear Regression", mae: "0.4477", mse: "3.3309", rmse: "1.8251", r2: "0.7721" },
          { model: "Random Forest Regressor", mae: "1.0804", mse: "4.8672", rmse: "2.2062", r2: "0.6670" },
          { model: "XGBoost Regressor", mae: "0.9206", mse: "4.7942", rmse: "2.1896", r2: "0.6720" },
        ],
        application: "I turned the notebook model into a deployed Streamlit app. Users enter 19 inputs, including study hours, attendance, previous scores, sleep and access to resources. The app calculates study efficiency and displays an estimated exam score to two decimal places when the user selects Predict Score.",
        screens: [
          { src: "/projects/student-performance-prediction-system/5.png", width: 901, height: 617, alt: "Streamlit displays the predicted exam score below the Predict Score button." },
          { src: "/projects/student-performance-prediction-system/2.png", width: 862, height: 826, alt: "Study hours, attendance and previous scores entered in the form." },
          { src: "/projects/student-performance-prediction-system/3.png", width: 1020, height: 692, alt: "Additional inputs for physical activity, parental education and learning conditions." },
          { src: "/projects/student-performance-prediction-system/4.png", width: 733, height: 693, alt: "Processed input values including calculated study efficiency." },
          { src: "/projects/student-performance-prediction-system/1.png", width: 1037, height: 827, alt: "Initial form with confirmation that the model loaded successfully." },
        ],
      },
      challenges: [
        "The app must encode each input in the same order and format used during training.",
        "Results reflect one dataset and one test split. Estimates may be less accurate for other student populations.",
      ],
      future: "Compare results across multiple splits, evaluate on independent school datasets and investigate which features contribute most to large errors.",
    },
  },
  {
    kind: "study",
    title: "KAIRO AI",
    slug: "kairo-ai",
    seo: {
      credit: "contributor",
      title: "KAIRO AI | Student Workspace MVP",
      description: "Frontend work on a working MVP for an AI-powered student workspace. The team participated in the EVOLOTHON Grand Finale.",
      imageAlt: "KAIRO AI student workspace with geometric concept artwork.",
    },
    category: "AI · EdTech · Career Development",
    summary:
      "I built the landing page and feature previews for a student workspace. Our three-person team integrated an AI API for the MVP.",
    technologies: ["HTML5", "CSS3", "Team AI API integration"],
    study: {
      artwork: 0,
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
    seo: {
      credit: "contributor",
      title: "ANVAYA Healthcare | Patient Consent Prototype",
      description: "Frontend work and ABHA/ABDM research for a healthcare prototype, with a proposed architecture for patient consent to access health records.",
      imageAlt: "ANVAYA Healthcare consent prototype with geometric concept artwork.",
    },
    category: "Digital Healthcare",
    summary:
      "I contributed to the frontend and researched ABHA/ABDM integration for a proposed patient consent workflow in a six-person team.",
    technologies: [],
    study: {
      artwork: 1,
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
];
