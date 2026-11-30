import type { Project } from "@/config/types";

export const projectsSectionConfig = {
  title: "Projects",
  liveButtonLabel: "Live site",
  sourceButtonLabel: "Source code",
};

export const projectsConfig: Project[] = [
  {
    id: "xpire",
    title: "XPIRE",
    tagline: "Productive social media",
    description:
      "A social media platform that helps you stay productive and focused.",
    image: "/zeno.png",
    imageAlt: "XPIRE homepage",
    imageTone: "dark",
    liveUrl: "https://xpire.app",
    tags: ["Social media", "Productivity", "React", "Privacy"],
    year: 2026,
    status: "building",
    category: "Social media",
    order: 1,
    enabled: true,
  },
  {
    id: "shadyxui",
    title: "SHADYX UI",
    tagline: "UI component library",
    description:
      "A collection of reusable UI components for building modern web applications.",
    image: "/zeno.png",
    imageAlt: "Shadyx UI homepage",
    imageTone: "dark",
    liveUrl: "https://shadyxui.app",
    tags: ["UI", "Components", "React", "Design"],
    year: 2024,
    status: "shipped",
    category: "UI Components",
    order: 2,
    enabled: true,
  },
];
