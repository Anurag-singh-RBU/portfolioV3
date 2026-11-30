"use client";

import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, type ReactNode } from "react";
import { Icon } from "./ui/evervault-card";
import { ArrowUpRight } from "scribbles-icons";

export type ProjectStatus = "building" | "new" | "shipped";

export interface ProjectExplorerItem {
  id: string;
  title: string;
  subtitle?: string;
  year: number;
  description?: string;
  category?: string;
  status?: ProjectStatus;
  href?: string;
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  imageAlt?: string;
  showImage?: boolean;
  enabled?: boolean;
  order?: number;
}

const defaultSampleProjects: ProjectExplorerItem[] = [
  {
    id: "xpire",
    title: "Xpire",
    year: 2026,
    description:
      "A productive social platform focused on consistency, challenges and growth.",
    status: "building",
    category: "Social Media",
    href: "https://xpire.example.com",
    image: "/xpire.png",
  },
];

interface ProjectCardProps {
  project: ProjectExplorerItem;
  onProjectClick?: (
    project: ProjectExplorerItem,
    targetType: "case_study" | "external_url",
    url: string
  ) => void;
  linkIcon?: ReactNode;
}

function ProjectCard({
  project,
  onProjectClick,
  linkIcon,
}: ProjectCardProps) {
  const href =
    project.href ??
    project.liveUrl ??
    (project.id ? `/project/${project.id}` : "#");

  const isExternal =
    Boolean(project.liveUrl) ||
    href.startsWith("http://") ||
    href.startsWith("https://");

  const name = project.subtitle
    ? project.title
    : project.title.split(" — ")[0];

  const hasImage = Boolean(
    project.image && project.showImage !== false
  );

  const handleClick = () => {
    onProjectClick?.(
      project,
      isExternal ? "external_url" : "case_study",
      href
    );
  };

  return (
    <li className="group relative min-w-0 list-none px-2.5 sm:px-0">
      <Link
        href={href}
        onClick={handleClick}
        {...(isExternal
          ? {
            target: "_blank",
            rel: "noopener noreferrer",
          }
          : {})}>
        <div className="border border-black/20 dark:border-white/20 flex flex-col items-start max-w-sm mx-auto p-4 relative h-80">
          <Icon className="absolute h-6 w-6 -top-3 -left-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -bottom-3 -left-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -top-3 -right-3 dark:text-white text-black" />
          <Icon className="absolute h-6 w-6 -bottom-3 -right-3 dark:text-white text-black" />
          {hasImage ? (
            <Image
              src={project.image!}
              alt={project.imageAlt ?? project.title}
              width={1200}
              height={675}
              sizes="(max-width: 620px) 100vw, (max-width: 1024px) 50vw, 580px"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              <ImageIcon className="size-8 stroke-[1.25]" />
            </div>
          )}
          <div className="flex items-start gap-3 pt-4 px-1">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                <h3 className="truncate text-lg font-medium font-mono text-foreground">
                  {name}
                </h3>
                <span
                  aria-hidden="true"
                  className="inline-flex shrink-0 text-muted-foreground/30 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:text-primary">
                  {linkIcon ?? <ArrowUpRight className="size-3.5" />}
                </span>
              </div>

              {project.description && (
                <p className="no-js-visible mt-2 text-sm text-muted-foreground max-sm:text-xs">
                  {project.description}
                </p>
              )}
            </div>
          </div>
        </div>
      </Link>
    </li>
  );
}

export type ProjectExplorerProps = {
  projects?: ProjectExplorerItem[];
  title?: string;
  showHeading?: boolean;
  defaultOpen?: "all" | "latest";
  showHoverPreview?: boolean;
  onProjectClick?: (
    project: ProjectExplorerItem,
    targetType: "case_study" | "external_url",
    url: string
  ) => void;
  onYearToggle?: (
    year: number,
    action: "expand" | "collapse"
  ) => void;
  linkIcon?: ReactNode;
  id?: string;
  className?: string;
};

export function ProjectExplorer({
  projects = defaultSampleProjects,
  title = "Featured Projects",
  showHeading = true,
  onProjectClick,
  linkIcon,
  id,
  className,
}: ProjectExplorerProps) {
  const visibleProjects = useMemo(() => {
    return projects
      .filter((project) => project.enabled !== false)
      .sort(
        (a, b) => (a.order ?? 0) - (b.order ?? 0)
      );
  }, [projects]);

  return (
    <section
      id={id}
      className={cn(
        showHeading && "border-t border-dashed",
        "pt-6",
        className
      )}
    >
      {showHeading && (
        <h2 className="no-js-visible section-heading mb-5">
          {title}
        </h2>
      )}

      <ul className="grid grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:gap-6">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onProjectClick={onProjectClick}
            linkIcon={linkIcon}
          />
        ))}
      </ul>
    </section>
  );
}

export default ProjectExplorer;
