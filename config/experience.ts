import type { ExperienceItem } from "@/config/types";

export const experienceSectionConfig = {
  title: "Experience",
};


export const experienceConfig: ExperienceItem[] = [
  {
    id: "jtg",
    role: "Frontend Developer Intern",
    company: "JTG",
    period: "July 2026 - Current",
    employmentType: "Full time",
    location: "Gurugram, Onsite",
    logo: "/images/experiences/jtg.png",
    summary:
      "Built BITEGO, a full-stack food delivery platform for customers and restaurant owners.",
    highlights: [
      "Built the React and TypeScript frontend with Redux Toolkit, Redux Persist, Material UI, React Hook Form and React Router.",
      "Implemented JWT authentication and role-based workflows across a FastAPI, PostgreSQL and SQLAlchemy backend.",
      "Designed transactional order and inventory flows with row-level locking and strict order status transitions.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Redux Persist",
      "Material UI",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
    ],
    order: 1,
    enabled: true,
  },
  {
    id: "shadcn-blocks",
    role: "Freelance",
    company: "Shadcn Blocks",
    period: "Feb 2026 - March 2026",
    employmentType: "Part time",
    location: "India, Remote",
    logo: "/images/experiences/shadcnblocks.webp",
    summary:
      "Created reusable UI blocks and published them for developers to copy, customize and ship.",
    highlights: [
      "Built 58 reusable UI blocks with React, JavaScript and Tailwind CSS.",
      "Published the blocks on ShadcnBlocks.com, reaching 5K+ page views and 500+ users.",
      "Improved developer experience through clean abstractions and copy-paste-ready implementation.",
    ],
    technologies: [
      "JavaScript",
      "Tailwind CSS",
      "React",
      "Shadcn",
      "Framer Motion",
    ],
    order: 2,
    enabled: true,
  },
  {
    id: "nexora",
    role: "Data Operations Intern",
    company: "Nexora",
    period: "Feb 2026 - June 2026",
    employmentType: "Internship",
    location: "Remote, Australia",
    logo: "/images/experiences/nexora.png",
    summary:
      "Designed data warehouse layers and automated pipelines for structured client data.",
    highlights: [
      "Implemented Bronze, Silver and Gold warehouse layers and automated ingestion pipelines.",
      "Processed and transformed 50,000+ sales records using SQL joins, CTEs, window functions and aggregates.",
      "Improved query performance by 40% through indexing and query optimization.",
    ],
    technologies: [
      "MySQL",
      "SQL",
      "ETL",
      "Data warehousing",
    ],
    order: 3,
    enabled: true,
  },
];
