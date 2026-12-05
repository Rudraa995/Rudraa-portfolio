/**
 * Skill groups and proficiency values. The values drive the progress bars,
 * the counters and the infinite LogoLoop marquee.
 */

export type SkillIcon =
  | "code"
  | "globe"
  | "database"
  | "boxes"
  | "cpu"
  | "users";

export type SkillGroup = {
  title: string;
  subtitle: string;
  icon: SkillIcon;
  wide?: boolean;
  skills: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    subtitle: "Core Development",
    icon: "code",
    skills: [
      { name: "Python", level: 95 },
      { name: "C", level: 80 },
      { name: "C++", level: 85 },
      { name: "Java", level: 70 },
    ],
  },
  {
    title: "Web Technologies",
    subtitle: "Frontend Development",
    icon: "globe",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "React", level: 80 },
    ],
  },
  {
    title: "Databases & Tools",
    subtitle: "Development Tools",
    icon: "database",
    skills: [
      { name: "MySQL", level: 80 },
      { name: "MongoDB", level: 75 },
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code", level: 90 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    subtitle: "AI & Development",
    icon: "boxes",
    skills: [
      { name: "TensorFlow", level: 70 },
      { name: "PyTorch", level: 75 },
      { name: "OpenCV", level: 80 },
      { name: "Scikit-learn", level: 88 },
    ],
  },
  {
    title: "Core Concepts",
    subtitle: "AI & Computer Science",
    icon: "cpu",
    wide: true,
    skills: [
      { name: "Data Structures & Algorithms", level: 95 },
      { name: "Machine Learning", level: 90 },
      { name: "Deep Learning", level: 88 },
      { name: "Computer Vision", level: 85 },
    ],
  },
  {
    title: "Soft Skills",
    subtitle: "Professional Skills",
    icon: "users",
    wide: true,
    skills: [
      { name: "Teamwork", level: 90 },
      { name: "Problem Solving", level: 95 },
      { name: "Creativity", level: 92 },
      { name: "Communication", level: 88 },
    ],
  },
];

/** Names used by the LogoLoop marquee (kept in sync with the skill groups). */
export const marqueeSkills = [
  "Python",
  "PyTorch",
  "TensorFlow",
  "Scikit-learn",
  "OpenCV",
  "LangChain",
  "React",
  "TypeScript",
  "FastAPI",
  "Streamlit",
  "MongoDB",
  "MySQL",
  "Git & GitHub",
  "C++",
] as const;
