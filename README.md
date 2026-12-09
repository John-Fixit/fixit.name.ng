# John Adeoye — Portfolio

Personal portfolio for **John Adeoye**, full-stack developer (React · Next.js · Node.js). Live at [fixit.name.ng](https://fixit.name.ng).

## Stack

- **Next.js 16** (App Router, fully static output) and **React 19**
- **TypeScript**
- **Tailwind CSS 3** (theme tokens in `tailwind.config.ts`)
- **Framer Motion 12** for scroll reveals, parallax and layout transitions; respects `prefers-reduced-motion`
- `next/font` (Syne for display, DM Sans for body)

## Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build && npm start
```

## Editing content

Almost everything lives in **`src/data/site.ts`**:

| Export | What it controls |
| --- | --- |
| `site` | Name, title, contact details, availability, target roles |
| `projects` | Work section (featured rows + filterable grid) |
| `experience` | Experience timeline |
| `caseStudy` | NCAA enterprise case study |
| `capabilities`, `techStack`, `stats` | Skills section, marquee, hero stats |
| `cv` | The downloadable CV (`public/cv/John-Adeoye-CV-FullStack.pdf`); replace the PDF to update it |
| `testimonials` | Testimonials (section hides itself when empty) |

See `docs/PROJECT_IMAGES.md` for adding project screenshots.

## Structure

- `src/app/` — layout, page, metadata, `opengraph-image`, sitemap, robots, icons
- `src/components/sections/` — page sections (Nav, Hero, Projects, Capabilities, CaseStudy, Experience, Testimonials, Resume, Contact, Footer)
- `src/components/projects/` — project row/card, browser frame, illustrations
- `src/components/ui/` — buttons, reveal animations, CV menu, icons
- `src/hooks/` — `useActiveSection` for nav highlighting

## Deploy

Deployed on Vercel. Set `NEXT_PUBLIC_SITE_URL` if the domain ever changes (defaults to `https://fixit.name.ng`); it drives canonical URLs, Open Graph, sitemap and JSON-LD.
