/**
 * Resume content. The education and internship entries are typed placeholders
 * (the old site never published the details). Replace the TODO values below —
 * no JSX changes are needed.
 */

export type TimelineEntry = {
  id: string;
  period: string;
  title: string;
  organisation: string;
  location?: string;
  description: string;
  tags?: string[];
  /** Renders a subtle "update this entry" badge until real details are added. */
  placeholder?: boolean;
};

export const resumeSummary =
  "Aspiring AI/ML Engineer with hands-on experience building machine learning, deep learning and generative AI projects with Python, PyTorch and modern LLM tooling.";

export const resumeUrl = "/resume.pdf";

export const education: TimelineEntry[] = [
  {
    id: "degree",
    period: "20XX — 20XX",
    title: "Your Degree",
    organisation: "University / College name",
    location: "Surat, Gujarat, India",
    description:
      "Add your degree, specialisation and academic highlights in data/resume.ts.",
    placeholder: true,
  },
];

export const experience: TimelineEntry[] = [
  {
    id: "internship",
    period: "20XX",
    title: "AI / ML Internship",
    organisation: "Company name",
    location: "Remote / On-site",
    description:
      "Add the internship role, responsibilities and outcomes in data/resume.ts.",
    placeholder: true,
  },
];

export type Certification = {
  title: string;
  issuer: string;
  image: string;
  href: string;
  type: "image" | "pdf";
};

export const certifications: Certification[] = [
  {
    title: "Wadhwani Foundation Certificate",
    issuer: "Wadhwani Foundation",
    image: "/images/wadhwani-foundation-certificate.pdf",
    href: "/images/wadhwani-foundation-certificate.pdf",
    type: "pdf",
  },
  {
    title: "Finishing School Certificate",
    issuer: "Finishing School",
    image: "/images/finishing-school-certificate.jpeg",
    href: "/images/finishing-school-certificate.jpeg",
    type: "image",
  },
];

export const resumeHighlights = [
  "8 featured AI, ML and full-stack projects",
  "Python, PyTorch, LangChain, FastAPI and React",
  "Computer vision, NLP and generative AI experience",
] as const;
