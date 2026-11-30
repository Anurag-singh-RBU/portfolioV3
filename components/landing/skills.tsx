import { skillsConfig, skillsSectionConfig } from "@/config/skills";
import type { SkillIcon, SkillItem } from "@/config/types";
import AiSdk from "@/public/stacks/ai-sdk";
import AuthIcon from "@/public/stacks/auth";
import CursorIcon from "@/public/stacks/cursor";
import NextjsIcon from "@/public/stacks/nextjs";
import PrismaIcon from "@/public/stacks/prisma";
import ShadcnIcon from "@/public/stacks/shadcn";
import TailwindIcon from "@/public/stacks/tailwind";
import TrpcIcon from "@/public/stacks/trcp";
import type { ComponentType } from "react";
import { BsClaude } from "react-icons/bs";
import {
  SiFastapi,
  SiJavascript,
  SiJsonwebtokens,
  SiMui,
  SiPostgresql,
  SiPython,
  SiReact,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiSqlalchemy,
  SiTypescript,
} from "react-icons/si";

const skillIconMap: Record<SkillIcon, ComponentType<{ size: string }>> = {
  nextjs: NextjsIcon,
  react: SiReact,
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: SiPython,
  tailwind: TailwindIcon,
  mui: SiMui,
  redux: SiRedux,
  fastapi: SiFastapi,
  sqlalchemy: SiSqlalchemy,
  postgres: SiPostgresql,
  jwt: SiJsonwebtokens,
  redis: SiRedis,
  shadcn: ShadcnIcon,
  "better-auth": AuthIcon,
  "ai-sdk": AiSdk,
  claude: BsClaude,
  tanstack: SiReactquery,
  prisma: PrismaIcon,
  trpc: TrpcIcon,
  cursor: CursorIcon,
};

const enabledSkills = skillsConfig
  .filter((skill) => skill.enabled !== false)
  .sort((a, b) => a.order - b.order);

function SkillChip({ skill }: { skill: SkillItem }) {
  const Icon = skillIconMap[skill.icon];

  const skillClasses: Record<string, string> = {
    typescript: "border-primary/20 bg-primary/[0.05] text-primary",
    javascript: "border-chart-1/60 bg-chart-1/[0.14] text-chart-4",
    python: "border-primary/20 bg-primary/[0.05]",
    react: "border-primary/20 bg-primary/[0.05] text-primary",
    tailwind: "border-primary/20 bg-primary/[0.05] text-primary",
    mui: "border-primary/20 bg-primary/[0.05] text-primary",
    redux: "border-chart-2/35 bg-chart-2/[0.06] text-chart-2",
    fastapi: "border-success/25 bg-success/[0.07] text-success",
    sqlalchemy: "border-primary/20 bg-primary/[0.05] text-primary",
    postgres: "border-primary/20 bg-primary/[0.05] text-primary",
    jwt: "border-chart-4/25 bg-chart-4/[0.07]",
    redis: "border-destructive/25 bg-destructive/[0.07] text-destructive",
  };

  return (
    <div
      className={`no-js-visible inline-flex items-center gap-1.5 rounded-md border border-dashed px-2.5 py-1 font-mono text-xs font-medium ${skillClasses[skill.id] ?? "border-border bg-card"}`}
      aria-label={skill.name}
    >
      <Icon size="16" />
      <span>{skill.name}</span>
    </div>
  );
}

export function Skills() {
  const skills = enabledSkills;

  return (
    <section>
      <h2 className="no-js-visible section-heading">
        {skillsSectionConfig.title}
      </h2>
      <div className="flex flex-wrap gap-2 px-6 py-4">
        {skills.map((skill) => (
          <SkillChip key={skill.id} skill={skill} />
        ))}
      </div>
    </section>
  );
}
