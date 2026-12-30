import { academics, achievements } from "./achievements";
import { experience } from "./experience";
import { certifications } from "./certifications";
import type { Background } from "./models";

export const background: Background = {
  resume: {
    file: "/resume/himanshu-singh.pdf",
    title: "Himanshu Singh — Resume",
  },
  education: [
    {
      title: "B.Tech in Computer Science and Engineering",
      institution: academics.institution,
      authority: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
      date: "Expected graduation · 2029",
      score: `CGPA ${academics.cgpa}/10`,
      detail: "Through Semester 2",
      semesterResults: `SGPA · Semester 1  ${academics.semester1}/10  ·  Semester 2  ${academics.semester2}/10`,
    },
    {
      title: "Class XII — Intermediate",
      institution: "H.I.A. Intermediate College",
      authority: "Uttar Pradesh Board (UP Board)",
      date: "2025",
      score: "87.8%",
      detail: "Mathematics 98/100",
    },
    {
      title: "Class X — High School",
      institution: "H.I.A. Intermediate College",
      authority: "Uttar Pradesh Board (UP Board)",
      date: "2023",
      score: "93%",
    },
  ],
  skills: [
    {
      category: "Programming Languages",
      items: [
        { name: "Python", icon: "python" },
        { name: "C", icon: "c" },
        { name: "C++", icon: "cplusplus" },
        { name: "Java", icon: "java", status: "Basic" },
        { name: "JavaScript", icon: "javascript", status: "Basic" },
      ],
    },
    {
      category: "Artificial Intelligence & Machine Learning",
      items: [
        { name: "NumPy", icon: "numpy" },
        { name: "Pandas", icon: "pandas" },
        { name: "Scikit-learn", icon: "scikitlearn" },
        { name: "Regression" },
        { name: "Classification" },
        { name: "Clustering" },
      ],
    },
    {
      category: "Data Science",
      items: [
        { name: "Exploratory Data Analysis (EDA)" },
        { name: "Data Preprocessing" },
        { name: "Feature Engineering" },
        { name: "Matplotlib", icon: "matplotlib" },
      ],
    },
    {
      category: "Web Development",
      items: [
        { name: "HTML", icon: "html5" },
        { name: "CSS", icon: "css3" },
        { name: "React", icon: "react", status: "Learning" },
        { name: "MERN Stack", status: "Learning" },
      ],
    },
    {
      category: "Android Development",
      items: [
        { name: "Java", icon: "java" },
        { name: "XML", icon: "xml" },
        { name: "Android Studio", icon: "androidstudio" },
        { name: "Firebase Authentication", icon: "firebase" },
        { name: "Firebase Realtime Database", icon: "firebase" },
      ],
    },
    {
      category: "Data Structures & Algorithms",
      items: [
        { name: "Arrays" },
        { name: "Linked Lists" },
        { name: "Stacks" },
        { name: "Queues" },
        { name: "Trees" },
        { name: "Graphs" },
        { name: "Searching" },
        { name: "Sorting" },
      ],
    },
    {
      category: "Development Tools & Platforms",
      items: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "VS Code", icon: "vscode" },
        { name: "Jupyter Notebook", icon: "jupyter" },
        { name: "Google Cloud", icon: "googlecloud" },
        { name: "Linux", icon: "linux" },
        { name: "VMware" },
      ],
    },
  ],
  experience,
  achievements,
  certifications,
};
