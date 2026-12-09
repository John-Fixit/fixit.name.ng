import type { Project, ProjectKind, ProjectStatus } from "@/types";

const statusStyles: Record<ProjectStatus, { label: string; className: string }> = {
  live: {
    label: "Live",
    className:
      "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  },
  "in-development": {
    label: "In development",
    className:
      "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-highlight",
  },
  "awaiting-deployment": {
    label: "Complete · awaiting deployment",
    className: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-400",
  },
};

export const kindLabels: Record<ProjectKind, string> = {
  fullstack: "Full-stack",
  frontend: "Frontend",
};

export function StatusBadge({ project }: { project: Project }) {
  const { label, className } = statusStyles[project.status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${className}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {label}
      {project.statusNote && (
        <span className="font-medium opacity-80">· {project.statusNote}</span>
      )}
    </span>
  );
}

export function hostname(url?: string) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}
