import { caseStudy } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { RevealItem, ScrollReveal } from "@/components/ui/ScrollReveal";

export function CaseStudy() {
  const data = caseStudy;
  const meta = [
    { label: "Client", value: data.client },
    { label: "Role", value: data.role },
    { label: "Duration", value: data.duration },
    { label: "Team", value: data.team },
  ];
  const story = [data.problem, data.approach, data.impact];

  return (
    <section
      id="case-study"
      aria-labelledby="case-study-heading"
      className="px-3 py-8 sm:px-6"
    >
      {/* Always-dark panel: gives the page a change of rhythm in both themes */}
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#0c0c12] px-5 py-16 text-text-primary sm:px-10 md:rounded-[3rem] md:px-16 md:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0 opacity-60" />
          <div className="absolute -right-32 -top-32 size-[30rem] rounded-full bg-accent/25 blur-[140px]" />
          <div className="absolute -bottom-40 left-1/4 size-[24rem] rounded-full bg-highlight/10 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <ScrollReveal>
            <span className="eyebrow">
              <span className="tabular-nums text-text-muted">03</span>
              <span aria-hidden className="h-px w-8 bg-accent/60" />
              Case study
            </span>
          </ScrollReveal>
          <RevealText
            id="case-study-heading"
            text={data.title}
            highlight={["aviation", "regulator"]}
            className="mt-5 max-w-4xl font-display text-[2.25rem] font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl"
          />
          <ScrollReveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted">
              {data.overview}
            </p>
          </ScrollReveal>

          <ScrollReveal
            stagger={0.08}
            as="ul"
            className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4"
          >
            {meta.map((item) => (
              <RevealItem
                as="li"
                key={item.label}
                className="bg-[#0c0c12]/95 p-5 md:p-6"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-text-muted">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug text-text-primary">
                  {item.value}
                </p>
              </RevealItem>
            ))}
          </ScrollReveal>

          <ScrollReveal stagger={0.12} className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
            {story.map((section, i) => (
              <RevealItem key={section.title}>
                <p className="font-display text-5xl font-bold leading-none text-white/15">
                  0{i + 1}
                </p>
                <h3 className="mt-5 font-display text-xl font-bold">
                  {section.title}
                </h3>
                <p className="mt-3 leading-relaxed text-text-muted">
                  {section.description}
                </p>
              </RevealItem>
            ))}
          </ScrollReveal>

          <div className="mt-16 border-t border-white/10 pt-12">
            <h3 className="font-display text-lg font-bold">
              Five systems, one component library
            </h3>
            <ScrollReveal
              stagger={0.07}
              as="ul"
              className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
            >
              {data.subsystems.map((sub) => (
                <RevealItem
                  as="li"
                  key={sub.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-accent/40 hover:bg-accent/[0.06]"
                >
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      sub.ownership.startsWith("Sole")
                        ? "bg-accent/20 text-[#a9a4ff]"
                        : "bg-white/10 text-text-muted"
                    }`}
                  >
                    {sub.ownership}
                  </span>
                  <p className="mt-3 font-semibold">{sub.title}</p>
                  <ul className="mt-2 space-y-1 text-[13px] leading-snug text-text-muted">
                    {sub.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </RevealItem>
              ))}
            </ScrollReveal>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tech stack">
              {data.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
