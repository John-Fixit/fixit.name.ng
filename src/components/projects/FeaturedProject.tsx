"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Project } from "@/types";
import { BrowserFrame } from "@/components/projects/BrowserFrame";
import { ProjectIllustration } from "@/components/projects/ProjectIllustration";
import { StatusBadge, hostname, kindLabels } from "@/components/projects/ProjectMeta";
import { CodeOnRequest } from "@/components/projects/CodeOnRequest";
import { ButtonLink } from "@/components/ui/Button";
import {
  ArrowUpRightIcon,
  CheckIcon,
  GitHubIcon,
} from "@/components/ui/Icons";

export function FeaturedProject({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [48, -48]);
  const reversed = index % 2 === 1;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
      aria-labelledby={`${project.id}-title`}
    >
      <motion.div
        style={{ y: imageY }}
        className={`group relative lg:col-span-7 ${reversed ? "lg:order-last" : ""}`}
      >
        <div
          aria-hidden
          className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
        />
        <BrowserFrame domain={hostname(project.link ?? project.repo)}>
          {project.image ? (
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={project.image}
                alt={`${project.title}: ${project.tagline}`}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
              />
            </div>
          ) : (
            project.illustration && <ProjectIllustration type={project.illustration} />
          )}
        </BrowserFrame>
      </motion.div>

      <div className="lg:col-span-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display text-sm font-bold tabular-nums text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span aria-hidden className="h-px w-6 bg-slate-900/20 dark:bg-white/20" />
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-text-muted">
            {kindLabels[project.kind]}
          </span>
          <StatusBadge project={project} />
        </div>

        <h3
          id={`${project.id}-title`}
          className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 md:text-5xl dark:text-text-primary"
        >
          {project.title}
        </h3>
        <p className="mt-2 text-lg font-medium text-slate-500 dark:text-text-muted">
          {project.tagline}
        </p>
        <p className="mt-5 leading-relaxed text-slate-600 dark:text-text-muted">
          {project.description}
        </p>

        <ul className="mt-6 space-y-2.5">
          {project.highlights.slice(0, 3).map((item) => (
            <li
              key={item}
              className="flex gap-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300"
            >
              <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>

        {project.metrics && (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Key facts">
            {project.metrics.map((metric) => (
              <li
                key={metric}
                className="rounded-full border border-accent/25 bg-accent/[0.06] px-3 py-1 text-xs font-bold text-accent"
              >
                {metric}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="text-sm text-slate-500 dark:text-text-muted">
            <span className="font-semibold text-slate-700 dark:text-text-primary">
              Role:
            </span>{" "}
            {project.role}
          </p>
          {project.link && (
            <ButtonLink href={project.link} external variant="glass" size="sm">
              Visit live site
              <ArrowUpRightIcon className="size-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              <span className="sr-only">(opens {project.title} in a new tab)</span>
            </ButtonLink>
          )}
          {project.repo ? (
            <ButtonLink href={project.repo} external variant="ghost" size="sm">
              <GitHubIcon className="size-4" />
              Source
            </ButtonLink>
          ) : (
            <CodeOnRequest project={project.title} />
          )}
        </div>
      </div>
    </motion.article>
  );
}
