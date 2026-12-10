import type { Testimonial } from "@/types";
import { testimonials } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : name.slice(0, 2)).toUpperCase();
}

function TestimonialCard({ t, hidden }: { t: Testimonial; hidden?: boolean }) {
  return (
    <li aria-hidden={hidden} className="w-[320px] shrink-0 sm:w-[380px]">
      <figure className="glass flex h-full flex-col rounded-3xl p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <span aria-hidden className="font-display text-5xl leading-none text-accent/40">
            &ldquo;
          </span>
          {t.project && (
            <span className="mt-1 truncate rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent">
              {t.project}
            </span>
          )}
        </div>
        <blockquote className="-mt-3 flex-1 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {t.quote}
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/15 text-xs font-bold text-accent"
          >
            {initials(t.name)}
          </span>
          <span>
            <span className="block text-sm font-semibold text-slate-900 dark:text-text-primary">
              {t.name}
            </span>
            <span className="block text-xs text-slate-500 dark:text-text-muted">
              {t.organization ? `${t.role}, ${t.organization}` : t.role}
            </span>
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

function Row({ items, reverse }: { items: Testimonial[]; reverse?: boolean }) {
  return (
    <div className="mask-fade-x overflow-hidden motion-reduce:overflow-x-auto">
      <ul
        className={`marquee-track flex w-max gap-5 py-2 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {items.map((t) => (
          <TestimonialCard key={t.id} t={t} />
        ))}
        {/* Duplicate set for a seamless loop */}
        {items.map((t) => (
          <TestimonialCard key={`${t.id}-dup`} t={t} hidden />
        ))}
      </ul>
    </div>
  );
}

export function Testimonials() {
  if (testimonials.length === 0) return null;
  const mid = Math.ceil(testimonials.length / 2);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-24 md:py-32"
    >
      <div className="px-4 sm:px-6">
        <SectionHeading
          index="05"
          id="testimonials-heading"
          eyebrow="Kind words"
          title="What teammates and clients say."
          highlight={["teammates", "clients"]}
          align="center"
          className="mx-auto max-w-6xl"
        />
      </div>
      <div className="mt-14 space-y-5 md:mt-16">
        <Row items={testimonials.slice(0, mid)} />
        <Row items={testimonials.slice(mid)} reverse />
      </div>
    </section>
  );
}
