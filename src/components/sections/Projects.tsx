"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import type { ProjectKind } from "@/types";
import { projects } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectCard } from "@/components/projects/ProjectCard";

type Filter = "all" | ProjectKind;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "fullstack", label: "Full-stack" },
  { id: "frontend", label: "Frontend" },
];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  const { featured, others } = useMemo(() => {
    const visible =
      filter === "all" ? projects : projects.filter((p) => p.kind === filter);
    return {
      featured: visible.filter((p) => p.featured),
      others: visible.filter((p) => !p.featured),
    };
  }, [filter]);

  const countFor = (id: Filter) =>
    id === "all" ? projects.length : projects.filter((p) => p.kind === id).length;

  return (
    <section
      id="work"
      className="relative overflow-x-clip px-4 py-24 sm:px-6 md:py-32"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="01"
            id="work-heading"
            eyebrow="Selected work"
            title="Products I've designed, built and shipped."
            highlight={["shipped"]}
            description="Live platforms used by real organisations, from a regulator's internal systems to lending, payments and community products."
          />

          <LayoutGroup id="work-filter">
            <div
              role="group"
              aria-label="Filter projects"
              className="glass flex w-full shrink-0 gap-1 self-start rounded-full p-1 sm:w-auto lg:self-end"
            >
              {filters.map((f) => {
                const isActive = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(f.id)}
                    className={`relative isolate flex-1 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:flex-none ${
                      isActive
                        ? "text-white"
                        : "text-slate-600 hover:text-slate-900 dark:text-text-muted dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="work-filter-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    {f.label}
                    <span className="ml-1.5 text-xs tabular-nums opacity-70">
                      {countFor(f.id)}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {featured.length > 0 && (
          <div className="mt-20 space-y-28 md:mt-24 md:space-y-36">
            {featured.map((project, i) => (
              <FeaturedProject key={project.id} project={project} index={i} />
            ))}
          </div>
        )}

        {others.length > 0 && (
          <div className={featured.length > 0 ? "mt-32 md:mt-40" : "mt-16"}>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl dark:text-text-primary">
                More projects
              </h3>
              <p className="text-sm text-slate-500 dark:text-text-muted">
                {others.length} {others.length === 1 ? "project" : "projects"}
              </p>
            </div>
            <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {others.map((project) => (
                  <motion.li
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full"
                  >
                    <ProjectCard project={project} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </div>
        )}
      </div>
    </section>
  );
}
