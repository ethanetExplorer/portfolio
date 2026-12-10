# Portfolio

My personal portfolio site, built with [Astro](https://astro.build) as a fully static site and hosted on Cloudflare Workers (static assets). Every push to `main` deploys automatically through Workers Builds.

## Add a new project

1. **Copy the template.** Duplicate `src/content/projects/_template.md` and rename it. The file name becomes the URL:
   `robot-arm.md` → `/projects/robot-arm/`
2. **Add a cover image.** Put it in `src/content/projects/covers/`. Landscape 3:2 works best (for example 1600 × 1067). JPG, PNG and WebP are all fine, and the site resizes them automatically.
3. **Fill in the frontmatter** at the top of the file:

   ```yaml
   ---
   title: Robotic arm with computer vision
   date: 2026-09-15
   summary: One or two sentences shown on the card and at the top of the page.
   tags: [robotics, python]
   cover: ./covers/robot-arm.jpg
   coverAlt: The arm picking up a red block.
   links: # optional, delete any you don't need
     github: https://github.com/you/robot-arm
     video: https://www.youtube.com/watch?v=...
     report: /reports/robot-arm.pdf # put the PDF in public/reports/
   ---
   ```

4. **Write the page** below the `---` in normal Markdown: headings, lists, images, code blocks and tables all work.
5. **Commit and push.** The site rebuilds and goes live in about a minute.

That's it. The homepage sorts projects newest first, and new tags appear as filter buttons on their own.

| Field      | Required | Notes                                                                          |
| ---------- | -------- | ------------------------------------------------------------------------------ |
| `title`    | yes      |                                                                                |
| `date`     | yes      | `YYYY-MM-DD`. Sets the homepage order (newest first).                          |
| `summary`  | yes      | Up to 240 characters.                                                          |
| `tags`     | no       | A list like `[data, python]`. Lowercase keeps the filters tidy.                |
| `cover`    | yes      | Path relative to the Markdown file, e.g. `./covers/name.jpg`.                  |
| `coverAlt` | no       | Describes the image for screen readers.                                        |
| `links`    | no       | Any of `github`, `video`, `report`.                                            |
| `draft`    | no       | `true` hides the project on the live site; it still shows in `npm run dev`.    |

If a field is missing or has the wrong type, `npm run dev` and `npm run build` print a clear error naming the file and field, so mistakes never reach the live site.

Files that start with `_` (like the template) are ignored. The two example projects can be deleted once you've added your own.

## Other things you'll want to edit

| What                     | Where                                     |
| ------------------------ | ----------------------------------------- |
| Name, intro, email, links | `src/site.config.ts`                     |
| About page text          | `src/pages/about.astro`                   |
| CV                       | Replace `public/cv.pdf` (keep the name)   |
| Colours and fonts        | Tokens at the top of `src/styles/global.css` |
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
