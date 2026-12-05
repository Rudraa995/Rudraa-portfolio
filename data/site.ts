/**
 * Single source of truth for site-wide copy, metadata and navigation.
 * Edit this file to update the name, tagline, hero roles and stats.
 */

export const siteConfig = {
  name: "Rudraa Khadela",
  brand: "ML • AI • Developer",
  title: "Rudraa Khadela | ML • AI • Developer",
  description:
    "Rudraa Khadela is an AI/ML engineer and developer from Surat, India, building intelligent solutions with machine learning, deep learning, generative AI and modern web technologies.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rudraa-portfolio.vercel.app",
  email: "rrudrakhadela@gmail.com",
  location: "Surat, Gujarat, India",
  expertise: "AI/ML, Deep Learning, GenAI & LLMs",
  ogImage: "/og.png",
  keywords: [
    "Rudraa Khadela",
    "AI engineer",
    "machine learning engineer",
    "deep learning developer",
    "GenAI developer",
    "computer vision researcher",
    "Python developer",
    "Portfolio",
    "Surat",
  ],
} as const;

export const navItems = [
  { label: "Home", href: "/#home", section: "home" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Resume", href: "/#resume", section: "resume" },
  { label: "Blog", href: "/#blog", section: "blog" },
  { label: "Contact", href: "/#contact", section: "contact" },
] as const;

export type SectionId = (typeof navItems)[number]["section"];

export const heroRoles = [
  "Deep Learning Developer",
  "Machine Learning Engineer",
  "GenAI Developer",
  "Computer Vision Researcher",
  "Artificial Intelligence Engineer",
] as const;

export const heroIntro =
  "Building intelligent AI solutions, engineering innovative digital experiences, and turning complex problems into impactful technology.";

export const stats = [
  { value: 15, suffix: "+", label: "Projects Completed", icon: "code" },
  { value: 1, suffix: "", label: "Internship Experience", icon: "hourglass" },
  { value: 10, suffix: "+", label: "Technologies Explored", icon: "cpu" },
  { value: 100, suffix: "+", label: "Problems Solved", icon: "trophy" },
] as const;

export const about = {
  eyebrow: "GET TO KNOW ME",
  titleLead: "Who",
  titleAccent: "I Am",
  intro:
    "A passionate developer who loves building intelligent solutions and exploring new technologies.",
  paragraphs: [
    "I am an aspiring AI/ML Engineer with a strong interest in Machine Learning, Deep Learning, Computer Vision, Generative AI and Large Language Models.",
    "I enjoy transforming ideas into practical solutions using Python, PyTorch, Machine Learning and modern AI technologies. I am always curious to understand how intelligent systems work and how they can solve real-world problems.",
    "Along with AI, I also enjoy developing modern and interactive web experiences. My goal is to continuously learn, experiment, build meaningful projects and grow as a technology professional.",
  ],
  tags: [
    "Artificial Intelligence",
    "Generative AI",
    "LLMs",
    "Computer Vision",
    "Python",
  ],
} as const;

export const hobbies = [
  {
    title: "Coding",
    description: "Solving coding problems and experimenting with new ideas.",
    icon: "code",
  },
  {
    title: "Exploring AI",
    description: "Learning about new AI models, tools and emerging technologies.",
    icon: "cpu",
  },
  {
    title: "Learning",
    description: "Exploring new concepts through courses, tutorials and research.",
    icon: "book",
  },
  {
    title: "Photography",
    description: "Capturing interesting moments, places and creative visuals.",
    icon: "camera",
  },
  {
    title: "Music",
    description: "Listening to music and enjoying it during free time.",
    icon: "music",
  },
] as const;

export const sectionCopy = {
  projects: {
    eyebrow: "MY WORK",
    titleLead: "Featured",
    titleAccent: "Projects",
    description:
      "A collection of my major works — blending Artificial Intelligence, Machine Learning, Deep Learning and modern development.",
  },
  skills: {
    eyebrow: "MY EXPERTISE",
    titleLead: "Skills &",
    titleAccent: "Technologies",
    description:
      "A combination of programming, machine learning, development and problem-solving skills that I use to build practical and intelligent applications.",
  },
  resume: {
    eyebrow: "MY JOURNEY",
    titleLead: "My",
    titleAccent: "Resume",
    description:
      "Education, internship experience and certifications — plus the latest resume ready to download.",
  },
  blog: {
    eyebrow: "MY THOUGHTS",
    titleLead: "Ideas, Code &",
    titleAccent: "Perspective",
    description:
      "Thoughts about programming, artificial intelligence, learning, building projects and growing as a developer.",
  },
  contact: {
    eyebrow: "GET IN TOUCH",
    titleLead: "Let's",
    titleAccent: "Connect",
    description: "Have a project, idea, or opportunity? I'd love to hear from you.",
  },
} as const;
