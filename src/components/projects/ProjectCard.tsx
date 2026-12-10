import Image from "next/image";
import type { Project } from "@/types";
import { CodeOnRequest } from "@/components/projects/CodeOnRequest";
import { ProjectIllustration } from "@/components/projects/ProjectIllustration";
import { StatusBadge, kindLabels } from "@/components/projects/ProjectMeta";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/ui/Icons";

const MAX_TAGS = 5;

export function ProjectCard({ project }: { project: Project }) {
  const extraTags = project.stack.length - MAX_TAGS;

  return (
    <SpotlightCard className="flex flex-col">
      <div className="group/img relative overflow-hidden border-b border-slate-900/[0.07] dark:border-white/[0.06]">
        {project.image ? (
          <div className="relative aspect-[16/10]">
            <Image
              src={project.image}
              alt={`${project.title}: ${project.tagline}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover/spot:scale-[1.05]"
            />
          </div>
        ) : (
          project.illustration && <ProjectIllustration type={project.illustration} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge project={project} />
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-text-muted">
            {kindLabels[project.kind]}
          </span>
        </div>

        <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-text-primary">
          {project.title}
        </h3>
        <p className="mt-0.5 text-sm font-medium text-slate-500 dark:text-text-muted">
          {project.tagline}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-text-muted">
          {project.description}
        </p>
        {project.highlights[0] && (
          <p className="mt-3 border-l-2 border-accent/40 pl-3 text-[13px] leading-relaxed text-slate-700 dark:text-slate-300">
            {project.highlights[0]}
          </p>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.slice(0, MAX_TAGS).map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
          {extraTags > 0 && (
            <li className="tag" title={project.stack.slice(MAX_TAGS).join(", ")}>
              +{extraTags}
            </li>
          )}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="truncate text-xs text-slate-500 dark:text-text-muted">
              {project.role}
            </span>
            {!project.repo && <CodeOnRequest project={project.title} compact />}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className="grid size-9 place-items-center rounded-full text-slate-500 transition-colors hover:bg-accent/10 hover:text-accent dark:text-text-muted"
              >
                <GitHubIcon className="size-4" />
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} (opens in a new tab)`}
                className="grid size-9 place-items-center rounded-full bg-slate-900 text-white transition-transform hover:-translate-y-0.5 hover:bg-accent dark:bg-white dark:text-slate-900 dark:hover:bg-accent dark:hover:text-white"
              >
                <ArrowUpRightIcon className="size-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
