import { experience } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CvButton } from "@/components/ui/CvButton";
import { MapPinIcon } from "@/components/ui/Icons";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="px-4 py-24 sm:px-6 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              index="04"
              id="experience-heading"
              eyebrow="Experience"
              title="Where I've been building."
              highlight={["building"]}
              description="Three years inside enterprise and product teams, and a freelance practice shipping full-stack systems for clients."
            >
              <ScrollReveal delay={0.2}>
                <CvButton variant="glass" />
              </ScrollReveal>
            </SectionHeading>
          </div>
        </div>

        <ol className="relative lg:col-span-7">
          <span
            aria-hidden
            className="absolute bottom-4 left-[7px] top-4 w-px bg-gradient-to-b from-accent via-slate-900/15 to-transparent dark:via-white/10"
          />
          {experience.map((entry) => (
            <ScrollReveal as="li" key={entry.id} className="relative pb-14 pl-10 last:pb-0">
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full border-2 ${
                  entry.isPresent
                    ? "border-accent bg-background-light dark:bg-background"
                    : "border-slate-300 bg-background-light dark:border-white/20 dark:bg-background"
                }`}
              >
                {entry.isPresent && <span className="size-1.5 rounded-full bg-accent" />}
              </span>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <time className="text-sm font-bold tabular-nums text-accent">
                  {entry.period}
                </time>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-text-muted">
                  <MapPinIcon className="size-3.5" />
                  {entry.location}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 md:text-[1.7rem] dark:text-text-primary">
                {entry.role}
              </h3>
              <p className="font-semibold text-slate-600 dark:text-slate-300">
                {entry.company}
              </p>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-text-muted">
                {entry.summary}
              </p>
              {entry.highlights.length > 0 && (
                <ul className="mt-4 space-y-2.5">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="relative pl-5 text-[15px] leading-relaxed text-slate-700 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-accent dark:text-slate-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                {entry.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
