# Project screenshots

Projects live in `src/data/site.ts` (`projects`). Each one can show either a screenshot (`image`) or a built-in illustration (`illustration: "schema" | "pass"`) when there is nothing public to show.

## Adding a screenshot

1. Capture the live site's first screen at **1440×900** (desktop, no cookie banner).
2. Export as **JPEG, quality ~80, max 1600px wide**. On macOS:
   ```bash
   sips -s format jpeg -s formatOptions 82 --resampleWidth 1440 shot.png --out public/projects/<id>.jpg
   ```
   Aim for under 300 KB. `next/image` serves AVIF/WebP and resized copies automatically.
3. Set `image: "/projects/<id>.jpg"` on the project.

Screenshots are shown with `object-top`, so the top of the page is always visible.

## Featured vs. grid

- `featured: true` shows the project as a large alternating row (keep this to 3–5 projects).
- Everything else appears in the "More projects" grid.
- `kind` (`"fullstack"` or `"frontend"`) drives the filter tabs.

## Links

- `link`: live site (shows "Visit live site").
- `repo`: public GitHub repository (shows a GitHub/"Source" button). Only add repos you're allowed to share.
