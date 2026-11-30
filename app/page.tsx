import { About } from "@/components/landing/about";
import { CTA } from "@/components/landing/cta";
import { DiwaliScene } from "@/components/landing/diwali-scene";
import { Experience } from "@/components/landing/experience";
import { Footer } from "@/components/landing/footer";
import { GitHubSection } from "@/components/landing/github-section";
import { Hero } from "@/components/landing/hero";
import { HowIWork } from "@/components/landing/how-i-work";
import { HomeProjectExplorer } from "@/components/landing/home-project-explorer";
import { HomeSectionRail } from "@/components/landing/home-section-rail";
import { Services } from "@/components/landing/services";
import { GitSkeleton } from "@/components/skeletons/github-skeleton";
import { Skills } from "@/components/landing/skills";
import Social from "@/components/landing/social";
import { PixelDissolve } from "@/components/ui/pixel-dissolve";
import { Separator } from "@/components/ui/separator";
import { projectsConfig, projectsSectionConfig } from "@/config/projects";
import { diwaliConfig } from "@/config/diwali";
import { siteConfig } from "@/config/site";
import type { SectionId } from "@/config/types";
import type { ReactElement } from "react";
import { Suspense } from "react";
import type { ProjectExplorerItem } from "@/components/project-explorer";

/* Keep only the data needed by the project card on the client. */
const explorerProjects: ProjectExplorerItem[] = projectsConfig.map(
  (project) => ({
    id: project.id,
    title: project.title,
    subtitle: project.tagline,
    year: project.year,
    description: project.description,
    category: project.category,
    status: project.status,
    liveUrl: project.liveUrl,
    githubUrl: project.githubUrl,
    image: project.image,
    imageAlt: project.imageAlt,
    enabled: project.enabled,
    order: project.order,
  }),
);

const staticSections: Partial<
  Record<Exclude<SectionId, "github">, ReactElement>
> = {
  socials: <Social />,
  skills: <Skills />,
  about: <About />,
  projects: (
    <HomeProjectExplorer
      projects={explorerProjects}
      title={projectsSectionConfig.title}
    />
  ),
  experience: <Experience />,
  services: <Services />,
  workflow: <HowIWork />,
  contact: <CTA />,
};

export default function Home() {
  const showGithub =
    siteConfig.sectionFlags.github && Boolean(process.env.GITHUB_TOKEN);
  const visibleSections = siteConfig.sectionOrder.filter(
    (id) => siteConfig.sectionFlags[id] && (id !== "github" || showGithub),
  );

  return (
    <>
      <main
        id="main-content"
        className="relative flex flex-col gap-y-4 overflow-x-clip border-x bg-background pt-8 xl:overflow-x-visible"
      >
        <div id="hero" className="bg-background scroll-mt-20">
          <Hero />
        </div>
        {siteConfig.sectionOrder.map((sectionId) => {
          if (
            !siteConfig.sectionFlags[sectionId] ||
            (sectionId === "github" && !showGithub)
          ) {
            return null;
          }

          const content =
            sectionId === "github" ? (
              <Suspense key="github" fallback={<GitSkeleton />}>
                <GitHubSection />
              </Suspense>
            ) : (
              staticSections[sectionId]
            );

          return (
            <div
              key={sectionId}
              id={sectionId}
              className="relative bg-background scroll-mt-20">
              {sectionId === "about" && diwaliConfig.enabled && <DiwaliScene />}
              {content}
            </div>
          );
        })}
      </main>

      <div
        aria-hidden="true"
        className="flex flex-col gap-6 bg-background mb-10 mt-0"
      >
        <Separator className="h-px border-t border-dashed border-border/60 bg-transparent" />
        <Separator className="h-px border-t border-dashed border-border/60 bg-transparent" />
      </div>

      <Footer />
      <HomeSectionRail
        items={[
          { id: "hero", label: "Top" },
          ...visibleSections.map((id) => ({
            id,
            label: id === "github" ? "GitHub" : `${id.charAt(0).toUpperCase()}${id.slice(1)}`,
          })),
        ]}
      />
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 mx-auto w-full max-w-(--frame-max-w)">
        <div aria-hidden="true" className="bottom-blur" />
        <PixelDissolve />
      </div>
    </>
  );
}
