import { site, socialLinks } from "@/data/site";
import { ArrowUpIcon } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="border-t border-slate-900/[0.07] px-4 py-10 sm:px-6 dark:border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 text-sm text-slate-500 md:flex-row md:items-center dark:text-text-muted">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.title},{" "}
          {site.location}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              {...(social.icon !== "mail"
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="font-medium transition-colors hover:text-accent"
            >
              {social.name}
            </a>
          ))}
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-slate-900 transition-colors hover:text-accent dark:text-text-primary"
          >
            Back to top
            <ArrowUpIcon className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
