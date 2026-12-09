"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { navLinks, site, socialLinks } from "@/data/site";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { CvButton } from "@/components/ui/CvButton";
import {
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
  socialIcons,
} from "@/components/ui/Icons";

const sectionIds = navLinks.map((link) => link.href.slice(1));

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const active = useActiveSection(sectionIds);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const themeLabel =
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
      />

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Main"
          className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full pl-2 pr-2 transition-[background-color,box-shadow,border-color] duration-500 sm:h-16 sm:pl-3 ${
            scrolled || open
              ? "glass"
              : "border border-transparent bg-transparent"
          }`}
        >
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-full pr-3 font-display font-bold tracking-tight text-slate-900 dark:text-text-primary"
          >
            <Image
              src="/logo.png"
              alt=""
              width={40}
              height={40}
              priority
              className="size-9 rounded-full object-contain sm:size-10"
            />
            <span className="leading-none">
              <span className="block text-[15px]">{site.name}</span>
              <span className="mt-0.5 hidden text-[11px] font-medium text-slate-500 sm:block dark:text-text-muted">
                {site.title}
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative isolate block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-slate-900 dark:text-white"
                        : "text-slate-600 hover:text-slate-900 dark:text-text-muted dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-slate-900/[0.06] dark:bg-white/[0.08]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="grid size-10 place-items-center rounded-full text-slate-600 transition-colors hover:bg-slate-900/5 hover:text-accent dark:text-text-muted dark:hover:bg-white/5"
            >
              {theme === "dark" ? (
                <SunIcon className="size-[18px]" />
              ) : (
                <MoonIcon className="size-[18px]" />
              )}
            </button>
            <CvButton size="sm" className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-full text-slate-800 transition-colors hover:bg-slate-900/5 lg:hidden dark:text-text-primary dark:hover:bg-white/5"
            >
              {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-background-light/95 px-6 pb-8 pt-28 backdrop-blur-2xl lg:hidden dark:bg-background/95"
          >
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
              className="flex flex-col"
            >
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="border-b border-slate-900/10 dark:border-white/10"
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-text-primary"
                  >
                    {link.label}
                    <span className="font-body text-xs font-semibold tabular-nums text-slate-400 dark:text-text-muted">
                      0{i + 1}
                    </span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            <div className="mt-auto space-y-5">
              <CvButton size="lg" className="w-full" />
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.icon];
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target={social.icon === "mail" ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="glass grid size-12 place-items-center rounded-full text-slate-700 dark:text-text-primary"
                    >
                      <Icon className="size-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
