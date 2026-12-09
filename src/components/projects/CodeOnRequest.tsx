import { site } from "@/data/site";
import { LockIcon } from "@/components/ui/Icons";

/** Shown for projects whose code is private: lets a recruiter ask for a walkthrough. */
export function CodeOnRequest({
  project,
  compact = false,
}: {
  project: string;
  compact?: boolean;
}) {
  const subject = encodeURIComponent(`Code walkthrough: ${project}`);
  return (
    <a
      href={`mailto:${site.email}?subject=${subject}`}
      title="The repository is private. Email me to arrange a code walkthrough."
      className={`inline-flex items-center gap-1.5 rounded-full font-medium text-slate-500 transition-colors hover:text-accent dark:text-text-muted dark:hover:text-accent ${
        compact ? "text-xs" : "text-sm"
      }`}
    >
      <LockIcon className={compact ? "size-3.5" : "size-4"} />
      {compact ? "Code on request" : "Private repo · walkthrough on request"}
    </a>
  );
}
