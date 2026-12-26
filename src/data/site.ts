import type {
  Capability,
  CaseStudyData,
  CvFile,
  EducationEntry,
  ExperienceEntry,
  NavLink,
  Project,
  SocialLink,
  StatCard,
  Testimonial,
} from "@/types";

/** Canonical URL used by metadata, sitemap, robots and JSON-LD. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://fixit.name.ng"
).replace(/\/$/, "");

export const site = {
  name: "John Adeoye",
  alternateNames: ["Adeoye John", "Fixit", "John Fixit"],
  title: "Full-Stack Developer",
  stackLine: "React · Next.js · Node.js",
  location: "Lagos, Nigeria",
  timezone: "WAT (UTC+1)",
  workPreference: "Remote or hybrid",
  availability: "Available · 1 month notice",
  email: "johnfixit293@gmail.com",
  phone: "+234 808 715 4982",
  linkedin: "https://www.linkedin.com/in/adeoye-john-413b67229",
  github: "https://github.com/John-Fixit",
  summary:
    "Full-stack developer with 3+ years building production systems in React, Next.js and Node.js. Sole frontend engineer on three internal platforms for the Nigerian Civil Aviation Authority, builder of two live full-stack platforms (PBARA and DGDF), and frontend owner of Enlace, the lending platform Fundquest runs on, and Guestika, used to run an event with 800+ guests.",
  targetRoles: [
    "Frontend Engineer",
    "Backend Engineer (Node.js)",
    "Full-Stack Developer",
  ],
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", href: site.github, icon: "github" },
  { name: "LinkedIn", href: site.linkedin, icon: "linkedin" },
  { name: "Email", href: `mailto:${site.email}`, icon: "mail" },
];

export const cv: CvFile = {
  title: "Full-Stack Developer CV",
  focus: "React · Next.js · Node.js",
  description:
    "Enterprise frontends, the APIs and databases behind them, and the products I've shipped end to end.",
  href: "/cv/John-Adeoye-CV-FullStack.pdf",
  fileName: "John-Adeoye-CV.pdf",
  pages: 2,
  updated: "December 2026",
};

export const stats: StatCard[] = [
  { value: "3+", label: "Years shipping production software" },
  { value: "4", label: "Enterprise platforms where I own the frontend" },
  { value: "3", label: "Backends designed and built, 2 already live" },
  { value: "10k+", label: "Records per view, optimised for speed" },
];

export const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "TanStack Query",
  "Zustand",
  "Tailwind CSS",
  "Paystack",
  "Cypress",
];

export const capabilities: Capability[] = [
  {
    id: "frontend",
    title: "Frontend",
    headline: "Interfaces teams rely on every day",
    description:
      "Role-based dashboards, multi-step approval flows and data-heavy views built from reusable, typed components.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "TanStack Query / Router / Table",
      "Zustand",
      "Redux Toolkit",
      "React Hook Form + Zod",
      "Tailwind CSS",
      "HeroUI",
      "Ant Design",
    ],
    proof: "Sole frontend engineer on 3 NCAA platforms, maintainer of a 4th",
  },
  {
    id: "backend",
    title: "Backend",
    headline: "APIs with the hard parts done right",
    description:
      "REST APIs on Node.js and Express with clean contracts, secure sessions, validation and documentation.",
    skills: [
      "Node.js",
      "Express",
      "MongoDB (Mongoose)",
      "MySQL (Sequelize)",
      "JWT + httpOnly cookies",
      "Role-based access control",
      "Joi validation",
      "Helmet + rate limiting",
      "Swagger",
    ],
    proof: "23 route modules and 33 data models behind PBARA",
  },
  {
    id: "delivery",
    title: "Integrations & delivery",
    headline: "From payment webhook to production",
    description:
      "Third-party integrations, end-to-end tests and the collaboration that gets releases out on time.",
    skills: [
      "Paystack (verify + webhooks)",
      "Mono Connect",
      "Cloudinary",
      "Clerk",
      "Resend",
      "Cypress E2E",
      "CI/CD",
      "Vercel",
      "Figma",
      "SEO",
    ],
    proof: "Cypress E2E tests for core workflows in the CI/CD pipeline",
  },
];

export const projects: Project[] = [
  {
    id: "immortal-bi",
    title: "Statisense Immortal BI",
    tagline: "AI-powered data and analytics platform",
    description:
      "Immortal is an AI data platform with agents for tax, HR and markets. I build product features end to end on the frontend, from tax filing flows to the data-connections catalogue.",
    kind: "frontend",
    status: "live",
    role: "Frontend Engineer · Clan Africa",
    highlights: [
      "Built the Tax agent's e-invoicing module: onboarding, invoice tracking and filing in one place",
      "Implemented VAT return filing from ERP sales records, with an editable review step and reusable saved returns",
      "Designed Lagos State PAYE onboarding as a guided conversation and rebuilt the Tax agent home into action cards",
      "Integrated Mono bank linking and rebuilt the data-connections catalogue (about 20 sources)",
    ],
    metrics: ["~20 data sources", "Tax · HR · BI agents"],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "Zustand",
      "HeroUI",
      "Tailwind CSS",
    ],
    featured: true,
    image: "/projects/immortal.jpg",
    link: "https://www.useimmortal.com",
  },
  {
    id: "guestika",
    title: "Guestika",
    tagline: "Event guest management and check-in",
    description:
      "Replaces paper guest lists with digital invitations, QR passes and fast check-in at the door. It has already been used to run an event with over 800 guests.",
    kind: "frontend",
    status: "live",
    statusNote: "Used at an 800+ guest event",
    role: "Frontend · Sole owner",
    highlights: [
      "Usher check-in terminal that keeps working offline and sends check-ins when the connection returns",
      "Organiser workspace for events, guests, RSVP users and ushers, with public registration links",
      "Digital invitations and passes with a QR code for each guest",
    ],
    metrics: ["800+ guests at one event", "Offline check-in", "QR passes"],
    stack: [
      "React",
      "TypeScript",
      "TanStack Router",
      "TanStack Query",
      "Zustand",
      "HeroUI",
      "Tailwind CSS",
    ],
    featured: true,
    image: "/projects/guestika.jpg",
    link: "https://guestika.com",
  },
  {
    id: "pbara",
    title: "PBARA",
    tagline: "Church association management platform",
    description:
      "Lets a church association manage its member churches, local groups and members online, replacing paper records and spreadsheets. I designed the API, built the admin dashboard and shipped the public website.",
    kind: "fullstack",
    status: "live",
    role: "Full-stack · Sole developer",
    highlights: [
      "Designed and built the REST API: secure sign-in, role-based permissions, members, events, finances, news and activity logs",
      "JWT authentication with RBAC and audit logging, so every admin action is traceable",
      "Approval workflow for new local groups: leaders request, administrators review before members move in",
      "Admin dashboard so staff publish news, events and photos without a developer",
    ],
    metrics: ["23 API modules", "33 data models", "Audit logging"],
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudinary",
      "Resend",
    ],
    featured: true,
    image: "/projects/pbara.jpg",
    link: "https://pbara.org.ng",
  },
  {
    id: "dgdf",
    title: "DGDF",
    tagline: "Charity website and donation platform",
    description:
      "A website and admin system that lets a charity share its work, take donations and manage its content in one place, built SEO-first.",
    kind: "fullstack",
    status: "live",
    role: "Full-stack · Sole developer",
    highlights: [
      "Paystack integrated end to end: payment initiation, verification and webhook handling",
      "Manual bank-transfer donations that staff confirm from the dashboard",
      "Secure httpOnly-cookie sessions and an audit log on the API",
      "Admin for gallery, blog, testimonials, organisation info and visitor messages, with traffic reporting",
    ],
    metrics: ["Paystack webhooks", "SEO-optimised", "Traffic reporting"],
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Paystack",
      "Cloudinary",
    ],
    featured: true,
    image: "/projects/dgdf.jpg",
    link: "https://dgdelightfound.org",
  },
  {
    id: "enlace",
    title: "Enlace",
    tagline: "Online lending platform",
    description:
      "Customers apply for loans online and repayments are collected automatically from their bank accounts. I'm the sole owner of the frontend.",
    kind: "frontend",
    status: "live",
    statusNote: "Used by Fundquest",
    role: "Frontend · Sole owner",
    highlights: [
      "Full loan application: bank statement upload, guarantor details and bank linking through Mono",
      "Lender admin dashboard to review and approve loans, manage loan products and follow repayment schedules",
      "Mobile-first UI built for clarity in a compliance-heavy flow",
    ],
    metrics: ["Live in production", "Mono direct debit"],
    stack: ["React", "TanStack Query", "Zustand", "Ant Design", "Tailwind CSS"],
    featured: true,
    image: "/projects/enlace.jpg",
    link: "https://enlace.ng",
  },
  {
    id: "obs-remote",
    title: "OBS Remote Control",
    tagline: "Run your OBS stream from your phone",
    description:
      "A mobile web app for churches, streamers and small media teams. It lets them monitor and control OBS Studio from a phone on the same Wi-Fi, without standing at the streaming laptop.",
    kind: "frontend",
    status: "in-development",
    statusNote: "Core features working",
    role: "Creator · Sole developer",
    highlights: [
      "Switch scenes with near-live Preview and Live thumbnails, including OBS Studio Mode transitions",
      "Mute microphones, show or hide sources, and start or stop the stream and recording, with a confirmation before risky live changes",
      "Reconnects by itself when the Wi-Fi drops, and stays in sync with changes made on the laptop",
    ],
    metrics: ["Real-time WebSocket", "Installable PWA", "No server needed"],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "obs-websocket",
      "PWA",
    ],
    featured: true,
    image: "/projects/obs-remote.jpg",
    link: "https://obs-remote-weld.vercel.app",
    repo: "https://github.com/John-Fixit/obs-remote-control",
  },
  {
    id: "insurance-merchant",
    title: "Insurance Checkout & Merchant Dashboard",
    tagline: "Embedded insurance for businesses",
    description:
      "A checkout that lets businesses sell insurance to their own customers in a few steps, plus a dashboard to run it.",
    kind: "frontend",
    status: "awaiting-deployment",
    role: "Frontend · Sole owner",
    highlights: [
      "Checkout flow: identity check, one-time code, policy details and payment",
      "Merchant dashboard for products, transactions, claims, commission and withdrawals",
    ],
    stack: [
      "React",
      "TypeScript",
      "HeroUI",
      "React Hook Form",
      "Zod",
      "TanStack Query",
    ],
    image: "/projects/insurance.jpg",
    link: "https://insurance-merchant.vercel.app",
  },
  {
    id: "logitrust",
    title: "Logitrust",
    tagline: "Delivery marketplace with escrow",
    description:
      "Connects people who need packages delivered with local riders. Funds are held in escrow until the sender confirms delivery. I'm building the whole product, from the database and API to the sender, rider and admin apps.",
    kind: "fullstack",
    status: "in-development",
    role: "Full-stack · Sole developer",
    highlights: [
      "Escrow wallet that holds, releases and refunds funds inside locked database transactions",
      "Three role-based workspaces: senders create and track shipments, riders accept jobs and see earnings, admins verify riders and resolve disputes",
      "Clerk + JWT auth, Joi validation, Helmet, rate limiting and Swagger docs",
    ],
    metrics: ["Escrow wallet", "Sender · Rider · Admin"],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MySQL",
      "Sequelize",
      "TanStack Query",
      "Zustand",
      "HeroUI",
      "Clerk",
    ],
    repo: "https://github.com/John-Fixit/logitrust-be",
    illustration: "schema",
  },
  {
    id: "enlace-group",
    title: "Enlace Group Credit",
    tagline: "Group lending app",
    description:
      "Helps people who can't get a loan on their own borrow as a group, with members backing each other's loans.",
    kind: "frontend",
    status: "in-development",
    statusNote: "~70% complete",
    role: "Frontend · Sole owner",
    highlights: [
      "Group sign-up, group loan applications, repayment tracking and an admin dashboard with charts",
      "Wrote the backend handoff doc defining the data and endpoints each screen needs",
    ],
    stack: ["React", "TypeScript", "HeroUI", "TanStack Query", "Recharts"],
    image: "/projects/enlace-group.jpg",
    link: "https://group-lending.netlify.app",
  },
  {
    id: "vouch",
    title: "Vouch",
    tagline: "Credit-commerce platform",
    description:
      "Installment purchases, bill payments and fuel services on credit. I led the frontend: core UI systems, state management and payment flows.",
    kind: "frontend",
    status: "live",
    role: "Frontend lead · Freelance",
    highlights: [
      "Core UI system and payment flows built for reliability",
      "Mobile-first architecture tuned for performance and accessibility",
    ],
    stack: ["React", "Redux", "Tailwind CSS", "Mono"],
    image: "/projects/vouch.jpg",
    link: "https://vouch.ng",
  },
  {
    id: "mewizo",
    title: "Mewizo",
    tagline: "Event reminders and gifting",
    description:
      "Connect friends, set event dates and wishes, send automated messages and attach gifts. I built the frontend end to end.",
    kind: "frontend",
    status: "live",
    role: "Frontend · Sole owner",
    highlights: [
      "Wishlists, reminders and a shopping layer for attaching gifts",
    ],
    stack: ["Next.js", "TypeScript", "Zustand", "Tailwind CSS", "HeroUI"],
    image: "/projects/mewizo.jpg",
    link: "https://www.mewizo.com",
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: "clan-africa",
    company: "Clan Africa Tech Innovation",
    role: "Frontend Engineer",
    period: "2023 – Present",
    location: "Lagos, Nigeria",
    isPresent: true,
    summary:
      "Enterprise systems for the Nigerian Civil Aviation Authority, and product work on Statisense Immortal BI.",
    highlights: [
      "Sole frontend engineer for three internal platforms (Procurement, Requisition/Store and Executive E-Document), owning UI decisions from design handoff to deployment",
      "Core contributor to a large HR Management System and now its sole frontend maintainer",
      "Built a shared component library adopted across multiple internal apps, cutting UI duplication",
      "Optimised rendering and fixed cross-browser bugs in data-heavy views handling 10,000+ records",
      "Wrote and maintained Cypress end-to-end tests for core workflows in the CI/CD pipeline",
      "Shipped Immortal BI features: e-invoicing, VAT filing, PAYE onboarding and Mono bank linking; contributed to Lyncs, a unified booking app",
    ],
    tags: ["React", "TypeScript", "Zustand", "TanStack Query", "Cypress"],
  },
  {
    id: "freelance",
    company: "Freelance",
    role: "Full-Stack Developer",
    period: "2024 – Present",
    location: "Remote",
    isPresent: true,
    summary:
      "Full-stack systems for community and fintech clients, from database schema to deployed frontend.",
    highlights: [
      "Designed and delivered PBARA and DGDF end to end, and building Logitrust, a delivery marketplace",
      "Built mobile-first fintech interfaces for Enlace, Vouch and an insurance checkout",
      "Wrote a backend handoff document that set out the data and endpoints for each screen of a group-lending app",
      "Tested across browsers and devices, resolving performance and accessibility issues before release",
    ],
    tags: ["Next.js", "Node.js", "Express", "MongoDB", "MySQL", "Paystack"],
  },
  {
    id: "lautech",
    company: "LAUTECH",
    role: "Web Developer (Industrial Training)",
    period: "2022 – 2023",
    location: "Ogbomoso, Nigeria",
    summary: "Built and maintained departmental websites on Drupal CMS.",
    highlights: [
      "Ongoing layout and usability improvements across institutional sites",
    ],
    tags: ["Drupal", "HTML", "CSS"],
  },
  {
    id: "sqi",
    company: "SQI College of ICT",
    role: "Web Developer (Professional Training)",
    period: "2021 – 2023",
    location: "Ogbomoso, Nigeria",
    summary:
      "Built interactive web interfaces for real-world applications in a team setting.",
    highlights: [],
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

export const caseStudy: CaseStudyData = {
  title: "Enterprise systems for Nigeria's aviation regulator",
  client: "Nigerian Civil Aviation Authority (NCAA)",
  duration: "2023 – Present",
  role: "Frontend Engineer",
  team: "Sole frontend on 3 platforms · 3-person frontend teams on HR and Legal",
  overview:
    "A suite of internal platforms for HR, procurement, legal case tracking, executive document routing and stores, each with strict role-based access and multi-level approvals.",
  problem: {
    title: "The problem",
    description:
      "A national regulator needed paper-heavy processes moved into secure internal systems, where every action depends on who you are and where a request sits in its approval chain.",
  },
  approach: {
    title: "The approach",
    description:
      "Role-aware dashboards and multi-step approval interfaces with clear status at every stage, built on a shared component library reused across all five systems.",
  },
  impact: {
    title: "The impact",
    description:
      "Production systems used daily across departments, less UI duplication, clearer approval traceability and fast data-heavy views at 10,000+ records.",
  },
  subsystems: [
    {
      title: "Procurement",
      ownership: "Sole frontend",
      items: ["Multi-level approval UI", "Dynamic forms and status tracking"],
    },
    {
      title: "Requisition & Store",
      ownership: "Sole frontend",
      items: ["Inventory and requisition flows", "Fulfilment lifecycle tracking"],
    },
    {
      title: "Executive E-Document",
      ownership: "Sole frontend",
      items: ["Executive approval routing", "Role-based visibility and history"],
    },
    {
      title: "HR Management",
      ownership: "Sole maintainer",
      items: ["Role-aware staff dashboards", "New features and stability"],
    },
    {
      title: "Legal Case Management",
      ownership: "Team contributor",
      items: ["Case tracking", "Document indexing"],
    },
  ],
  stack: ["React", "TypeScript", "Zustand", "REST APIs", "Cypress", "RBAC"],
};

export const testimonials: Testimonial[] = [
  {
    id: "tolulope-adebayo",
    quote:
      "John took our vision and turned it into a website we're proud to share. The admin portal is so easy to use that our team now updates the gallery and tracks donations without any stress. He was patient during both the virtual and physical training sessions, and every correction we asked for was done quickly.",
    name: "Tolulope Adebayo",
    role: "Programs Coordinator",
    organization: "Divine Gospel Delight Foundation",
    project: "Foundation website & admin portal",
  },
  {
    id: "chidinma-eze",
    quote:
      "The Enlace platform has made managing our lending operations much more organized. The interface is clear, responsive, and easy for the whole team to pick up. John owned the frontend end to end, and it shows in the quality.",
    name: "Chidinma Eze",
    role: "Operations Manager",
    organization: "Fundquest",
    project: "Enlace lending platform",
  },
  {
    id: "emmanuel-okonkwo",
    quote:
      "Before now, it was hard to share what our department does with people outside our circle. The new website fixed that. It loads fast, looks clean on phones, and John handled the domain and hosting setup so we didn't have to worry about the technical side.",
    name: "Emmanuel Okonkwo",
    role: "Department Coordinator",
    organization: "Royal Ambassadors",
    project: "RA department website",
  },
  {
    id: "funmilayo-ajayi",
    quote:
      "Tax workflows are complicated, but John made them feel straightforward. The step-by-step flows, the built-in calculators, and the Excel exports save us real time. He understands both the technical side and the practical needs of the users.",
    name: "Funmilayo Ajayi",
    role: "Tax Consultant",
    organization: "Tax Platform Team",
    project: "Tax agent platform",
  },
  {
    id: "samuel-oyelaran",
    quote:
      "John listened carefully to what we wanted, and the royal blue and gold design matches our identity perfectly. Visitors can now find our service times and see our gallery easily. Working with him was smooth from start to finish.",
    name: "Pastor Samuel Oyelaran",
    role: "Church Administrator",
    organization: "King of Glory Baptist Church",
    project: "Church website",
  },
  {
    id: "ibrahim-yusuf",
    quote:
      "The checkout flow is simple and intuitive, and the merchant dashboard gives us a clear view of everything we need. John pays attention to small details like loading states, validation, and smooth animations that make the product feel polished.",
    name: "Ibrahim Yusuf",
    role: "Product Lead",
    organization: "Insurance Merchant Project",
    project: "Insurance checkout & merchant dashboard",
  },
  {
    id: "enoch-taiwo",
    quote:
      "John delivered our HR and procurement UIs on time. Clean code, clear communication, and the approval workflows he built are solid in production.",
    name: "Enoch Taiwo",
    role: "Tech Lead, Clan Africa",
  },
  {
    id: "stephen-olusegun",
    quote:
      "Working with John on the NCAA systems was smooth. He owns the frontend and keeps things maintainable. Would work with him again.",
    name: "Stephen Olusegun",
    role: "Frontend Developer",
  },
  {
    id: "beboss",
    quote:
      "I've seen his ability to break down complex frontend problems and turn them into intuitive user experiences. He communicates clearly, aligns quickly, and makes collaboration effortless.",
    name: "Beboss",
    role: "Frontend Developer",
  },
  {
    id: "adedotun-adegbola",
    quote:
      "John is the kind of developer who thinks beyond the ticket. He suggested better UX for our approval flows and we shipped it. Great collaboration.",
    name: "Adedotun Adegbola",
    role: "Product Manager",
  },
  {
    id: "godwin",
    quote:
      "We needed someone who could handle role-based UIs and complex state. John stepped in, understood the domain fast, and delivered. Recommended.",
    name: "Godwin",
    role: "Full Stack Developer",
  },
  {
    id: "daniel-joseph",
    quote:
      "His React and TypeScript work is top-notch. Our dashboard performance improved after his optimizations. Professional and easy to work with.",
    name: "Daniel Joseph",
    role: "Frontend Engineer",
  },
  {
    id: "david-adewale",
    quote:
      "John helped us ship the credit-commerce frontend on a tight timeline. Mobile-first, accessible, and the codebase is easy to extend.",
    name: "David Adewale",
    role: "Startup Founder",
  },
  {
    id: "akanji-samson",
    quote:
      "Clear documentation and reusable components. He made our legal case management UI feel consistent with the rest of the product. Solid engineer.",
    name: "Akanji Samson",
    role: "Software Engineer",
  },
  {
    id: "chioma-okeke",
    quote:
      "John brings both speed and quality. He integrated our APIs cleanly and the UI stayed responsive even with large datasets. A reliable partner.",
    name: "Chioma Okeke",
    role: "Backend Lead",
  },
];

export const education: EducationEntry[] = [
  {
    degree: "B.Sc. Computer Science",
    institution: "Ladoke Akintola University of Technology",
    period: "2023 – 2027 (in view)",
  },
  {
    degree: "Diploma, Software Engineering",
    institution: "SQI College of ICT, Ogbomoso",
    period: "2021 – 2023",
  },
];
