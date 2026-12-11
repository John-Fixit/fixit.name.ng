import { site, stats } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { CvButton } from "@/components/ui/CvButton";
import { ArrowRightIcon, MapPinIcon } from "@/components/ui/Icons";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-40"
    >
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <HeroBackdrop />
        <div className="grid-pattern absolute inset-0" />
        <div className="absolute -left-40 -top-40 size-[36rem] animate-drift rounded-full bg-accent/20 blur-[120px] dark:bg-accent/25" />
        <div className="absolute -right-40 top-1/3 size-[28rem] animate-drift rounded-full bg-highlight/10 blur-[120px] [animation-delay:-8s]" />
      </div>

      <div className="mx-auto max-w-6xl">
        <div
          className="hero-rise flex flex-wrap items-center gap-x-4 gap-y-2"
          style={delay(0)}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {site.availability}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-text-muted">
            <MapPinIcon className="size-4" />
            {site.location} · {site.workPreference}
          </span>
        </div>

        <h1 className="mt-8 font-display text-[clamp(2.5rem,10vw,8rem)] font-bold leading-[0.92] tracking-[-0.045em] text-slate-900 dark:text-text-primary">
          <span className="sr-only">
            {site.name}, {site.title.toLowerCase()}:{" "}
          </span>
          <span className="hero-rise block" style={delay(80)}>
            Frontend craft.
          </span>{" "}
          <span
            className="hero-rise block text-slate-500 dark:text-white/40"
            style={delay(180)}
          >
            Backend depth.
          </span>{" "}
          <span className="hero-rise block" style={delay(280)}>
            <span className="text-accent">Shipped</span>
            <span className="text-highlight">.</span>
          </span>
        </h1>

        <div className="mt-10 grid items-end gap-12 lg:-mt-24 lg:grid-cols-12 lg:gap-6">
          <div
            className="hero-rise space-y-8 lg:col-span-5 lg:pt-32"
            style={delay(420)}
          >
            <p className="max-w-md text-lg leading-relaxed text-slate-600 dark:text-text-muted">
              I&apos;m <strong className="font-semibold text-slate-900 dark:text-text-primary">{site.name}</strong>,
              a full-stack developer building React and Next.js products on
              Node.js APIs. Fintech, nonprofit and enterprise systems that
              people use every day.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#work" size="lg">
                See selected work
                <ArrowRightIcon className="size-4 transition-transform group-hover/btn:translate-x-1" />
              </ButtonLink>
              <CvButton variant="glass" size="lg" />
            </div>
            <p className="text-sm text-slate-500 dark:text-text-muted">
              <span className="font-semibold text-slate-700 dark:text-text-primary">
                Open to:
              </span>{" "}
              {site.targetRoles.join(" · ")}
            </p>
          </div>

          <div className="hidden md:block lg:col-span-7">
            <div className="hero-rise lg:ml-auto lg:max-w-[520px]" style={delay(520)}>
              <HeroVisual />
            </div>
          </div>
        </div>

        <dl
          className="hero-rise mt-16 grid grid-cols-2 border-t border-slate-900/10 md:mt-20 md:grid-cols-4 dark:border-white/10"
          style={delay(640)}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse gap-2 py-6 pr-4 md:py-8 ${
                i > 0 ? "md:border-l md:pl-6" : ""
              } ${i % 2 === 1 ? "border-l pl-4 md:pl-6" : ""} ${
                i > 1 ? "border-t md:border-t-0" : ""
              } border-slate-900/10 dark:border-white/10`}
            >
              <dt className="text-sm leading-snug text-slate-500 dark:text-text-muted">
                {stat.label}
              </dt>
              <dd className="font-display text-4xl font-bold tracking-tight text-slate-900 md:text-5xl dark:text-text-primary">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
