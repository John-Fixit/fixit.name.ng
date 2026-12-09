import { site, socialLinks } from "@/data/site";
import { RevealText } from "@/components/ui/RevealText";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ButtonLink } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { CvButton } from "@/components/ui/CvButton";
import {
  ArrowUpRightIcon,
  MapPinIcon,
  PhoneIcon,
  socialIcons,
} from "@/components/ui/Icons";

export function Contact() {
  const phoneHref = `tel:${site.phone.replace(/\s/g, "")}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden px-4 pb-16 pt-24 sm:px-6 md:pt-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 translate-y-1/3 rounded-full bg-accent/20 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <span className="eyebrow">
            <span className="tabular-nums text-slate-400 dark:text-text-muted">07</span>
            <span aria-hidden className="h-px w-8 bg-accent/60" />
            Contact
          </span>
        </ScrollReveal>

        <RevealText
          id="contact-heading"
          text="Let's build something that ships."
          highlight={["ships"]}
          className="mt-6 max-w-5xl font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-slate-900 dark:text-text-primary"
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-end">
          <ScrollReveal className="lg:col-span-7" delay={0.1}>
            <p className="max-w-xl text-lg leading-relaxed text-slate-600 dark:text-text-muted">
              I&apos;m looking for frontend, backend (Node.js) and full-stack
              roles, remote or hybrid. The fastest way to reach me is email.
              I usually reply within a day.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex min-w-0 items-center gap-3 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-text-primary"
              >
                <span className="truncate bg-gradient-to-r from-accent to-accent bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                  {site.email}
                </span>
                <ArrowUpRightIcon className="size-6 shrink-0 text-accent transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
              <CopyButton value={site.email} label="email address" />
            </div>
          </ScrollReveal>

          <ScrollReveal className="space-y-6 lg:col-span-5" delay={0.2}>
            <ul className="space-y-3 text-slate-600 dark:text-text-muted">
              <li>
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-3 transition-colors hover:text-accent"
                >
                  <PhoneIcon className="size-5 text-accent" />
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPinIcon className="size-5 text-accent" />
                {site.location} · {site.workPreference}
              </li>
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href={`mailto:${site.email}`}>Email me</ButtonLink>
              <CvButton variant="glass" />
            </div>
            <ul className="flex gap-2" aria-label="Profiles">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];
                const external = social.icon !== "mail";
                return (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      aria-label={social.name}
                      className="glass grid size-12 place-items-center rounded-full text-slate-600 transition-[color,transform] hover:-translate-y-0.5 hover:text-accent dark:text-text-muted"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
