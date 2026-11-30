# Portfolio

<img width="1584" height="396" alt="Banner" src="https://github.com/user-attachments/assets/bc18effa-2f1f-4958-af83-2eb37366c329" />


[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Cloudflare](https://img.shields.io/badge/Cloudflare_Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com)

> 🪙 Samuel Bernardo's personal portfolio — a fast, static site built with Astro, TypeScript and Tailwind CSS and published on Cloudflare.

Dark theme by default (`#141414`), with an optional light theme that persists in `localStorage`. Links keep the text color with a colored underline, randomly picked from green, pink, blue and yellow on each load and on each hover (same behavior as Cassidy's blahg, which served as inspiration). The profile picture spins like a 3D coin on hover and click.

## ✨ Features

- 🎨 **Dark by default, light optional** — `#141414` background, iA Writer Mono (400/700), toggle in the header
- 🔗 **Random underline colors** re-drawn on every hover, no background or text-color change
- 🪙 **3D coin flip** on the profile picture and a rolling brand name in the header
- 🎬 **Entrance animations** (`rise` / `reveal`) on every page, disabled under `prefers-reduced-motion`
- 📝 **Content collections** for projects, with Portuguese descriptions and highlights
- 🌎 **Portuguese at the root, English under `/en`** — `/en` is the recruiter-facing portfolio
- 🧾 **Services page** (`/servicos`, Portuguese only) with prices and per-service WhatsApp links
- 📦 **Zero JavaScript frameworks** — static HTML, a few inline scripts, no hydration
- 🚀 **Static output** ready for Cloudflare Workers static assets

## 🧰 Tech stack

| Layer | Tools |
| --- | --- |
| Framework | Astro 7 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, custom CSS tokens |
| Fonts | iA Writer Mono (`@fontsource`) |
| Package manager | pnpm |
| Hosting | Cloudflare Workers static assets |

## 🚀 Commands

| Command | Action |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Dev server at `localhost:4321` |
| `pnpm build` | Production build to `./dist/` |
| `pnpm preview` | Serve the build locally |
| `pnpm og` | Regenerate `public/og.png` and `public/og-en.png` |

### 🖼️ Social images

`pnpm og` runs `scripts/og.mjs`, which draws the 1200×630 Open Graph cards and writes
`public/og.png` (PT) and `public/og-en.png` (EN). Text is converted to outlines with
`fontkit` from the iA Writer Mono files in `node_modules/@fontsource/ia-writer-mono`,
so the script needs no network and no font installed on the system. Edit the copy or
colors at the top of the script and run it again. Every page uses one of the two:
`/og.png` for PT, `/og-en.png` for EN.

## 🗂️ What to edit where

| What | Where |
| --- | --- |
| Name, email, social links | `src/config/site.ts` |
| Home text (bio) | `src/pages/index.astro` |
| Services text and prices | `src/pages/servicos.astro`, `src/components/servicos/*`, `src/config/services.ts` |
| Tools on the Stack page | `src/pages/stack.astro` and `src/pages/en/stack.astro` |
| Projects | `src/content/projects/*.md` |
| Colors and fonts | `src/styles/global.css` (variables in `:root`) |

### ➕ Add a project

Create a file in `src/content/projects/`:

```markdown
---
title: "Project name"
description: "One sentence about what it is."
url: "https://project-address"       # optional
repo: "https://github.com/you/repo"  # optional
year: 2026
tags: ["web"]
featured: false
---

Free text about the project.
```

### ✍️ Add a project description in Portuguese

Projects live in `src/content/projects/`. The shared fields (`title`, `description`, `tags`) are in English; add `descriptionPt`, `highlightsPt` and `status` to show Portuguese copy on `/portfolio`. `/en` always uses the English fields.

## ☁️ Deploy on Cloudflare

The repository ships a `wrangler.jsonc` that publishes `./dist` as Workers static assets with `not_found_handling: "404-page"`. `public/_redirects` is copied into `dist/` and read by Cloudflare for the 301s.

```bash
pnpm build
npx wrangler deploy
```

### 🔁 Alternatives

- **GitHub Pages**: add the `@astrojs/github-actions` integration or a workflow that runs `pnpm build` and publishes `dist/` — see https://docs.astro.build/en/guides/deploy/github/
- **Netlify**: connect the repository; the Astro preset detects `pnpm build` and `dist` on its own.
- **Coolify**: create an app pointing at the repository, build command `pnpm build`, static folder `dist`.

## 📁 Structure

```
src/
  config/site.ts        identity and links
  config/services.ts    prices, WhatsApp messages and whatsappLink()
  content/projects/     projects (Markdown)
  components/servicos/  sections of /servicos
  i18n/ui.ts            interface strings (pt/en), routes and language switch
  i18n/alternates.ts    hreflang pairs
  layouts/Base.astro    header, footer, scripts, <html lang>, SEO
  pages/                Portuguese pages at the root, plus 404
  pages/en/             English pages (/en, /en/stack, /en/contact)
  styles/global.css     design tokens (colors, fonts, animation)
scripts/og.mjs          generates public/og.png and public/og-en.png
```
