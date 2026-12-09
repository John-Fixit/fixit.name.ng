import { techStack } from "@/data/site";

export function TechMarquee() {
  const items = [...techStack, ...techStack];
  return (
    <section
      aria-label="Technologies I work with"
      className="mask-fade-x overflow-hidden border-y border-slate-900/[0.07] py-8 dark:border-white/[0.06]"
    >
      <ul className="marquee-track flex w-max animate-marquee items-center">
        {items.map((tech, i) => (
          <li
            key={`${tech}-${i}`}
            aria-hidden={i >= techStack.length}
            className="flex items-center whitespace-nowrap font-display text-2xl font-bold tracking-tight text-slate-400 md:text-3xl dark:text-slate-600"
          >
            <span className="px-6 transition-colors duration-300 hover:text-accent md:px-8">
              {tech}
            </span>
            <span aria-hidden className="text-accent/60">
              ✦
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
