import { capabilities } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealItem, ScrollReveal } from "@/components/ui/ScrollReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  CheckIcon,
  LayoutIcon,
  PlugIcon,
  ServerIcon,
} from "@/components/ui/Icons";

const icons = {
  frontend: LayoutIcon,
  backend: ServerIcon,
  delivery: PlugIcon,
} as const;

export function Capabilities() {
  return (
    <section id="skills" className="px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="What I do"
          title="One developer across the whole stack."
          highlight={["whole", "stack"]}
          description="I'm comfortable owning a frontend on my own, designing the API behind it, or slotting into a team on either side. Here's what that looks like in practice."
        />

        <ScrollReveal
          stagger={0.12}
          className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-3"
        >
          {capabilities.map((cap, i) => {
            const Icon = icons[cap.id as keyof typeof icons] ?? LayoutIcon;
            return (
              <RevealItem key={cap.id} className="h-full">
                <SpotlightCard className="flex h-full flex-col p-7 md:p-8">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-accent/10 text-accent">
                      <Icon className="size-6" />
                    </span>
                    <span className="font-display text-sm font-bold tabular-nums text-slate-300 dark:text-white/15">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-text-muted">
                    {cap.title}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-text-primary">
                    {cap.headline}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-text-muted">
                    {cap.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${cap.title} skills`}>
                    {cap.skills.map((skill) => (
                      <li key={skill} className="tag">
                        {skill}
                      </li>
                    ))}
                  </ul>
                  <div aria-hidden className="min-h-8 flex-1" />
                  <p className="flex items-start gap-2 border-t border-slate-900/[0.07] pt-5 text-sm font-medium text-slate-700 dark:border-white/[0.06] dark:text-text-primary">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                    {cap.proof}
                  </p>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
