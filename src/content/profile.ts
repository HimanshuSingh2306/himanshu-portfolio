import { academics } from "./achievements";
import type { Profile } from "./models";

export const profile: Profile = {
  name: "Himanshu Singh",
  contact: {
    email: "himanshusingh6654321@gmail.com",
    github: "https://github.com/HimanshuSingh2306",
    linkedin: "https://www.linkedin.com/in/himanshu-singh-989b62373/",
  },
  role: "Computer Science Engineering Undergraduate",
  introduction: "I focus on AI/ML and software development. I built and deployed a student score predictor with Python and Streamlit, and completed a Generative AI internship.",
  bio: `I’m pursuing a B.Tech at ${academics.institution}. Alongside my machine learning work, I’ve built frontend interfaces for a student workspace and researched patient consent for a healthcare prototype. I’m now learning React and the MERN stack.`,
};
