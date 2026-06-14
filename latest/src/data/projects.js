import ecommerce from "../assets/projects/ecommerce.png";
import task from "../assets/projects/task.png";
import interview_ai from "../assets/projects/interview_ai.png";

export const projects = [
  {
    id: 1,
    title: "Ecommerce App",
    description: "Full stack MERN ecommerce application with cart & auth",
    image: ecommerce,  
    github: "https://github.com/selvam233/Ecommerce-backend",
    tech: ["React", "Node.js", "MongoDB", "Express"]
  },
  {
    id: 2,
    title: "Task Manager",
    description: "Task tracking app with CRUD operations",
    image: task,       
    github: "https://github.com/selvam233/Task-Manager-MERN",
    tech: ["React", "Tailwind", "Node"]
  },

 {
  id: 3,
  title: "AI Resume Analyzer",
  description: "Analyzes resumes using AI, generates ATS scores, highlights strengths and weaknesses, and recommends improvements for better job opportunities.",
  image: interview_ai,
  github: "https://github.com/selvam233/AI-Interview-Mern",
  tech:["MongoDB", "Express", "React", "Node.js", "Gemini API"]
}
]