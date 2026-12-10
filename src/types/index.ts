export interface NavLink {
  label: string;
  href: `#${string}`;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: "linkedin" | "github" | "mail";
}

export interface StatCard {
  value: string;
  label: string;
}

export interface CvFile {
  title: string;
  focus: string;
  description: string;
  href: string;
  /** Name the browser saves the download as. */
  fileName: string;
  pages: number;
  updated: string;
}

export interface Capability {
  id: string;
  title: string;
  headline: string;
  description: string;
  skills: string[];
  proof: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  isPresent?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
}

export type ProjectKind = "fullstack" | "frontend";

export type ProjectStatus = "live" | "in-development" | "awaiting-deployment";

/** Bespoke illustrations for projects that don't have a public screenshot yet. */
export type ProjectIllustration = "schema" | "pass";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  kind: ProjectKind;
  status: ProjectStatus;
  /** Shown next to the status, e.g. "Used by Fundquest" or "~70% complete". */
  statusNote?: string;
  role: string;
  highlights: string[];
  metrics?: string[];
  stack: string[];
  featured?: boolean;
  image?: string;
  illustration?: ProjectIllustration;
  link?: string;
  repo?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization?: string;
  /** The project the quote is about, shown as a small tag. */
  project?: string;
}

export interface CaseStudySection {
  title: string;
  description: string;
}

export interface CaseStudySubsystem {
  title: string;
  ownership: string;
  items: string[];
}

export interface CaseStudyData {
  title: string;
  client: string;
  duration: string;
  role: string;
  team: string;
  overview: string;
  problem: CaseStudySection;
  approach: CaseStudySection;
  impact: CaseStudySection;
  subsystems: CaseStudySubsystem[];
  stack: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
}
