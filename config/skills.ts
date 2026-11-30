import type { SkillCategoryConfig, SkillItem } from "@/config/types";

export const skillsSectionConfig = {
  title: "Stack",
  categories: [
    { id: "language", label: "Language" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
  ] as SkillCategoryConfig[],
};

export const skillsConfig: SkillItem[] = [
  // Language
  {
    id: "typescript",
    name: "TypeScript",
    icon: "typescript",
    category: "language",
    order: 1,
    enabled: true,
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: "javascript",
    category: "language",
    order: 2,
    enabled: true,
  },
  {
    id: "python",
    name: "Python",
    icon: "python",
    category: "language",
    order: 3,
    enabled: true,
  },
  // Frontend
  {
    id: "react",
    name: "React",
    icon: "react",
    category: "frontend",
    order: 4,
    enabled: true,
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    icon: "tailwind",
    category: "frontend",
    order: 5,
    enabled: true,
  },
  {
    id: "mui",
    name: "Material UI",
    icon: "mui",
    category: "frontend",
    order: 6,
    enabled: true,
  },
  {
    id: "redux",
    name: "Redux",
    icon: "redux",
    category: "frontend",
    order: 7,
    enabled: true,
  },

  // Database / Backend
  {
    id: "fastapi",
    name: "FastAPI",
    icon: "fastapi",
    category: "backend",
    order: 8,
    enabled: true,
  },
  {
    id: "sqlalchemy",
    name: "SQLAlchemy",
    icon: "sqlalchemy",
    category: "backend",
    order: 9,
    enabled: true,
  },
  {
    id: "postgres",
    name: "Postgres",
    icon: "postgres",
    category: "backend",
    order: 10,
    enabled: true,
  },
  {
    id: "jwt",
    name: "JWT",
    icon: "jwt",
    category: "backend",
    order: 11,
    enabled: true,
  },
  {
    id: "redis",
    name: "Redis",
    icon: "redis",
    category: "backend",
    order: 12,
    enabled: true,
  }
];
