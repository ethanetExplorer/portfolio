# Portfolio

My personal portfolio site, built with [Astro](https://astro.build) as a fully static site and hosted on Cloudflare Workers (static assets). Every push to `main` deploys automatically through Workers Builds.

## How the homepage is organised

1. **Projects:** a grid of projects that have their own page.
2. **Timeline:** every project and every role, newest first, as cards with a three-line description. Roles are ordered by end date, so ongoing roles sit at the top under "Now". Project cards link to the project's page when it has one.
3. **Education** and **Certifications**, side by side.

A section with nothing in it is hidden on the live site. In `npm run dev` it shows a hint about where to add content.

## Add a project

1. **Copy the template.** Duplicate `src/content/projects/_template.md` and rename it. The file name becomes the URL:
   `robot-arm.md` → `/projects/robot-arm/`
2. **Fill in the frontmatter** at the top of the file:

   ```yaml
   ---
   title: Robotic arm with computer vision
   date: 2026-09-15
   summary: Two or three sentences shown on cards and at the top of the page.
   category: Engineering
   cover: ./covers/robot-arm.jpg
   coverAlt: The arm picking up a red block.
   links: # optional, delete any you don't need
     github: https://github.com/you/robot-arm
     video: https://www.youtube.com/watch?v=...
     report: /reports/robot-arm.pdf # put the PDF in public/reports/
   ---
   ```

3. **Decide whether it gets a page:**
   - **Full project:** write the page below the closing `---` in normal Markdown (headings, lists, images, code blocks and tables all work). It gets its own page, a card in the Projects grid, and a linked card on the timeline. Add a cover image in `src/content/projects/covers/`. Landscape 3:2 (for example 1600 × 1067) works best, and the site resizes it automatically.
   - **Timeline only:** leave nothing below the `---`. The project shows on the timeline as a title and description, with no page. `cover` and `links` aren't needed.
4. **Commit and push.** The site rebuilds and goes live in about a minute.

| Field      | Required | Notes                                                                       |
| ---------- | -------- | --------------------------------------------------------------------------- |
| `title`    | yes      |                                                                             |
| `date`     | yes      | `YYYY-MM-DD`. Sets the order (newest first).                                |
| `summary`  | yes      | Up to 320 characters. Cards show the first three lines.                     |
| `category` | no       | One broad category such as Engineering, Software, Research or Design. Once two or more categories are used, filter buttons appear above the grid. |
| `cover`    | no       | Recommended for projects with a page. Path relative to the Markdown file.   |
| `coverAlt` | no       | Describes the image for screen readers.                                     |
| `links`    | no       | Any of `github`, `video`, `report`.                                         |
| `draft`    | no       | `true` hides it on the live site; it still shows in `npm run dev`.          |

## Add a role (experience)

Copy `src/content/experience/_template.md` to a new file in the same folder (any name) and fill it in:

```yaml
---
role: Research Assistant
organisation: X Lab, Your University
start: 2025-06
# end: 2026-01       # leave out while the role is ongoing; it shows "Present"
summary: What you did and what came of it.
location: Singapore  # optional
link: https://...    # optional link to the organisation
---
```

When the role ends, add an `end:` date. The card then moves from "Now" to the year it ended.

## Add education or a certification

Both are plain lists in `src/data/`. Add a block for each entry. Each file has a commented example at the top.

```yaml
# src/data/education.yaml
- qualification: BEng Mechanical Engineering
  institution: Your University
  start: 2023-09
  end: 2027-06          # a future date shows as "(expected)"
  details: Focus on robotics and control.   # optional
```

```yaml
# src/data/certifications.yaml
- name: AWS Certified Cloud Practitioner
  issuer: Amazon Web Services
  date: 2025-08
  url: https://...      # optional link to verify it
```

Order doesn't matter, because the site sorts entries newest first. Indentation does matter in YAML: keep two spaces before every line after the `-`.

## If something is wrong

If a field is missing or has the wrong type, `npm run dev` and `npm run build` print an error naming the file and field, so mistakes never reach the live site. Files that start with `_` (the templates) are always ignored.

## Other things you'll want to edit

| What                     | Where                                     |
| ------------------------ | ----------------------------------------- |
| Name, intro, email, links | `src/site.config.ts`                     |
| About page text and skills | `src/pages/about.astro`                 |
| CV                       | Replace `public/cv.pdf` (keep the name)   |
| Colours and font         | Tokens at the top of `src/styles/global.css`. The font is OpenMono (files and licence in `src/fonts/`) |
| Real domain (for SEO)    | `site` in `astro.config.mjs`              |

## Run it locally

```sh
npm install
npm run dev            # http://localhost:4321, live-reloads as you edit
npm run build          # build the static site into ./dist
npm run preview:worker # build, then serve ./dist exactly as Cloudflare will
```

## Deployment

- `wrangler.jsonc` defines an assets-only Worker named `portfolio` that serves `./dist`.
- Cloudflare Workers Builds is connected to this GitHub repo. On every push it runs `npm run build` and then `npx wrangler deploy`.
- Pushes to other branches get a preview URL without touching the live site.
- To deploy by hand from your machine: `npx wrangler login` once, then `npm run deploy`.
