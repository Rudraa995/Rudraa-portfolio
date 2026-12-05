/**
 * Project content. Add, remove or reorder entries here — the grid, filters
 * and project count all derive from this array.
 */

export type ProjectFilter =
  | "AI / ML"
  | "NLP"
  | "Machine Learning"
  | "Generative AI"
  | "Web Development";

export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Display label shown over the project image. */
  label: string;
  /** Category used by the filter tabs. */
  category: ProjectFilter;
  tech: string[];
  github: string;
  live?: string;
};

export const projectFilters: readonly ("All" | ProjectFilter)[] = [
  "All",
  "AI / ML",
  "NLP",
  "Machine Learning",
  "Generative AI",
  "Web Development",
];

export const projects: Project[] = [
  {
    id: 1,
    title: "LinkedIn Post Generator",
    description:
      "Developed an AI-powered LinkedIn Post Generator using Python, LangChain, Groq Llama 3, Pandas, and Streamlit that creates posts based on selected topic, length, and language.",
    image: "/images/project1.jpg",
    imageAlt: "Abstract AI illustration for the LinkedIn Post Generator project",
    label: "AI / ML",
    category: "AI / ML",
    tech: ["Python", "LangChain", "Groq Llama 3", "Pandas", "Streamlit"],
    github: "https://github.com/Rudraa995/Linkedln-Post-Generator",
  },
  {
    id: 2,
    title: "Resume Analyzer System",
    description:
      "Developed an AI-powered Resume Analyzer and Job Match System that extracts resume data, calculates ATS score, compares resumes with job descriptions and identifies skill gaps.",
    image: "/images/project2.jpg",
    imageAlt: "Resume review illustration for the Resume Analyzer System project",
    label: "AI / ML",
    category: "AI / ML",
    tech: ["Python", "Streamlit", "Groq API", "Pandas"],
    github: "https://github.com/Rudraa995/Resume-analyzer",
  },
  {
    id: 3,
    title: "YouTube Comment Sentiment Analysis",
    description:
      "Python application utilizing NLP, Streamlit, and YouTube Data API to extract, analyze, and visualize user sentiment and engagement.",
    image: "/images/project3.jpg",
    imageAlt: "Sentiment analysis illustration for the YouTube comment analysis project",
    label: "NLP",
    category: "NLP",
    tech: ["Python", "NLP", "Streamlit"],
    github: "https://github.com/Rudraa995/youtube-comment-sentiment-analysis-main",
  },
  {
    id: 4,
    title: "Breast Cancer Detection",
    description:
      "Developed a Machine Learning-based Breast Cancer Detection web application using Python and Flask to classify tumors as malignant or benign.",
    image: "/images/project4.jpg",
    imageAlt: "Medical data illustration for the breast cancer detection project",
    label: "Machine Learning",
    category: "Machine Learning",
    tech: ["Python", "Flask", "Scikit-learn"],
    github: "https://github.com/Rudraa995/Breast-Cancer-Detection",
  },
  {
    id: 5,
    title: "TripMate AI",
    description:
      "An open-source AI travel planner that turns natural-language trip requests into practical travel plans with flight suggestions, hotel ideas and day-by-day itineraries.",
    image: "/images/project5.png",
    imageAlt: "Travel planning illustration for the TripMate AI project",
    label: "AI Agent",
    category: "Generative AI",
    tech: ["Python", "LangGraph", "LangChain", "FastAPI"],
    github: "https://github.com/Rudraa995/TripMate-AI",
  },
  {
    id: 6,
    title: "AI Chatbot",
    description:
      "Built an AI-powered chatbot using Python, Streamlit, and the Groq API to generate real-time conversational responses.",
    image: "/images/project6.jpg",
    imageAlt: "Chat interface illustration for the AI Chatbot project",
    label: "AI Chatbot",
    category: "Generative AI",
    tech: ["Python", "Streamlit", "Groq API"],
    github: "https://github.com/Rudraa995",
  },
  {
    id: 7,
    title: "FireAware",
    description:
      "Fire safety awareness web application designed to provide safety information, reporting features and location-based fire safety resources.",
    image: "/images/project7.jpg",
    imageAlt: "Fire safety illustration for the FireAware project",
    label: "Web Development",
    category: "Web Development",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/Rudraa995/firex",
  },
  {
    id: 8,
    title: "RAG-Chatbot",
    description:
      "Built a RAG-based AI chatbot that retrieves relevant information from uploaded documents and generates accurate, context-aware answers.",
    image: "/images/project8.png",
    imageAlt: "Document retrieval illustration for the RAG chatbot project",
    label: "Web Application",
    category: "Generative AI",
    tech: ["RAG", "LangChain", "Groq API", "Streamlit"],
    github: "https://github.com/Rudraa995/RAG-chatbot",
  },
];
