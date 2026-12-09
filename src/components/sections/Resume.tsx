import { cv, education, site } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealItem, ScrollReveal } from "@/components/ui/ScrollReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ButtonLink } from "@/components/ui/Button";
import { CvButton } from "@/components/ui/CvButton";
import {
  ClockIcon,
  EyeIcon,
  GlobeIcon,
  GraduationIcon,
  MapPinIcon,
} from "@/components/ui/Icons";

const facts = [
  { icon: ClockIcon, label: "Availability", value: "1 month notice" },
  { icon: GlobeIcon, label: "Work setup", value: site.workPreference },
  { icon: MapPinIcon, label: "Based in", value: `${site.location} · ${site.timezone}` },
  { icon: GlobeIcon, label: "Language", value: "English (fluent)" },
];

export function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="px-4 py-24 sm:px-6 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          id="resume-heading"
          eyebrow="Resume"
          title="The short version, ready to forward."
          highlight={["forward"]}
          description="Everything on this page in a PDF you can share with a hiring manager. Frontend- or backend-focused versions are available on request."
        />

        <ScrollReveal stagger={0.1} className="mt-14 grid gap-5 md:mt-16 lg:grid-cols-3">
          <RevealItem className="h-full lg:col-span-2">
            <SpotlightCard className="flex flex-col gap-8 p-7 sm:flex-row sm:items-center md:p-9">
              {/* Paper preview */}
              <div
                aria-hidden
                className="relative mx-auto h-48 w-36 shrink-0 rotate-[-3deg] rounded-lg border border-slate-900/10 bg-white p-4 shadow-xl shadow-slate-900/10 transition-transform duration-500 group-hover/spot:rotate-0 sm:mx-0 dark:border-white/10 dark:shadow-black/40"
              >
                <div className="h-2 w-16 rounded-full bg-slate-800" />
                <div className="mt-1.5 h-1.5 w-20 rounded-full bg-accent/70" />
                <div className="mt-4 space-y-1.5">
                  {[100, 92, 96, 70].map((w, i) => (
                    <div key={i} className="h-1 rounded-full bg-slate-200" style={{ width: `${w}%` }} />
                  ))}
                </div>
                <div className="mt-4 h-1.5 w-12 rounded-full bg-slate-400" />
                <div className="mt-2 space-y-1.5">
                  {[88, 100, 76, 94, 60].map((w, i) => (
                    <div key={i} className="h-1 rounded-full bg-slate-200" style={{ width: `${w}%` }} />
                  ))}
                </div>
                <span className="absolute -bottom-2 -right-2 rounded-md bg-accent px-1.5 py-0.5 text-[10px] font-bold text-white">
                  PDF
                </span>
              </div>

              <div className="flex-1">
                <p className="text-xs text-slate-500 dark:text-text-muted">
                  {cv.pages} pages · Updated {cv.updated}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl dark:text-text-primary">
                  {cv.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-300">
                  {cv.focus}
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-text-muted">
                  {cv.description}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  <CvButton />
                  <ButtonLink
                    href={cv.href}
                    external
                    variant="ghost"
                    aria-label="Preview the CV in a new tab"
                  >
                    <EyeIcon className="size-4" />
                    Preview
                  </ButtonLink>
                </div>
              </div>
            </SpotlightCard>
          </RevealItem>

          <RevealItem className="h-full">
            <div className="glass h-full rounded-3xl p-7">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-text-muted">
                <GraduationIcon className="size-4 text-accent" />
                Education
              </p>
              <ul className="mt-5 space-y-5">
                {education.map((edu) => (
                  <li key={edu.degree}>
                    <p className="font-semibold text-slate-900 dark:text-text-primary">
                      {edu.degree}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-text-muted">
                      {edu.institution}
                    </p>
                    <p className="text-xs tabular-nums text-slate-500 dark:text-text-muted">
                      {edu.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </RevealItem>
        </ScrollReveal>

        <ScrollReveal className="mt-5">
          <dl className="glass grid grid-cols-2 gap-6 rounded-3xl p-7 md:grid-cols-4">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label}>
                <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-text-muted">
                  <Icon className="size-4 text-accent" />
                  {label}
                </dt>
                <dd className="mt-2 font-medium text-slate-900 dark:text-text-primary">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      </div>
    </section>
  );
}
