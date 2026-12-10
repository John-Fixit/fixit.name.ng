import { RevealText } from "@/components/ui/RevealText";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface SectionHeadingProps {
  eyebrow: string;
  index?: string;
  id?: string;
  title: string;
  highlight?: string[];
  description?: string;
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  index,
  id,
  title,
  highlight,
  description,
  align = "left",
  className = "",
  children,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={`flex flex-col gap-5 ${centered ? "items-center text-center" : ""} ${className}`}
    >
      <ScrollReveal>
        <span className="eyebrow">
          {index && (
            <span className="tabular-nums text-slate-400 dark:text-text-muted">
              {index}
            </span>
          )}
          <span aria-hidden className="h-px w-8 bg-accent/60" />
          {eyebrow}
        </span>
      </ScrollReveal>
      <RevealText
        id={id}
        text={title}
        highlight={highlight}
        className={`max-w-4xl font-display text-[2.25rem] font-bold leading-[1.02] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-text-primary ${centered ? "mx-auto" : ""}`}
      />
      {description && (
        <ScrollReveal delay={0.15}>
          <p
            className={`max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg dark:text-text-muted ${centered ? "mx-auto" : ""}`}
          >
            {description}
          </p>
        </ScrollReveal>
      )}
      {children}
    </div>
  );
}
