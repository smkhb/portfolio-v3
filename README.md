# Portfolio

<img width="1584" height="396" alt="Banner" src="https://github.com/user-attachments/assets/bc18effa-2f1f-4958-af83-2eb37366c329" />


[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?logo=cloudflarepages&logoColor=white)](https://pages.cloudflare.com)

> 🪙 Samuel Bernardo's personal portfolio — a fast, dark-only static site built with Astro, TypeScript and Tailwind CSS and published on Cloudflare Pages.

Fixed dark theme (`#141414`). Links keep the text color with a colored underline, randomly picked from green, pink, blue and yellow on each load and on each hover (same behavior as Cassidy's blahg, which served as inspiration). The profile picture spins like a 3D coin on hover and click.

## ✨ Features

- 🎨 **Dark-only design** with a `#141414` background and iA Writer Mono (400/700)
- 🔗 **Random underline colors** re-drawn on every hover, no background or text-color change
- 🪙 **3D coin flip** on the profile picture and a rolling brand name in the header
- 🎬 **Entrance animations** (`rise` / `reveal`) on every page
- 📝 **Content collections** for blog posts and projects, with drafts and tags
- 🌎 **Blog in English and Portuguese**: English is the default, and each post can have a Portuguese version at `/pt/blog/<slug>`, with a switch link between them
- 📦 **Zero JavaScript frameworks** — static HTML, a few inline scripts, no hydration
- 🚀 **Static output** ready for Cloudflare Pages

## 🧰 Tech stack

| Layer | Tools |
| --- | --- |
| Framework | Astro 7 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, custom CSS tokens |
| Fonts | iA Writer Mono (`@fontsource`) |
| Package manager | pnpm |
| Hosting | Cloudflare Pages |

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
| Services text | `src/pages/services.astro` |
| Tools on the Stack page | `src/pages/stack.astro` |
| Projects | `src/content/projects/*.md` |
| Blog posts (English) | `src/content/posts/en/*.md` |
| Blog posts (Portuguese) | `src/content/posts/pt/*.md` |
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

### ✍️ Publish a post

Create a file in `src/content/posts/en/` with `title`, `description`, `pubDate` and `tags` in the header. The file name becomes the URL: `my-post.md` -> `/blog/my-post`. Use `draft: true` for drafts.

### 🌎 Add a Portuguese version

Create a file with the **same name** in `src/content/posts/pt/`, for example `src/content/posts/pt/my-post.md`. The language comes from the folder, so no `lang` field is needed.

- The English post gets a **Português** link, pointing to `/pt/blog/my-post`.
- The Portuguese post gets an **English** link back to `/blog/my-post`.
- A post without a translation shows no switch link.
- Portuguese posts are listed only in `/pt/blog`, and English posts only in `/blog`.

## ☁️ Deploy on Cloudflare Pages (recommended)

1. Push this repository to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages -> Create -> Pages -> Connect to Git**, and select the repository.
3. In the build settings:
   - Framework preset: **Astro**
   - Build command: `pnpm build`
   - Build output directory: `dist`
4. Under **Environment variables**, add `NODE_VERSION` with the value `22` (or higher).
5. Deploy. After that, every `git push` to the main branch publishes automatically.

To use your own domain: **Pages -> your project -> Custom domains** and follow the dashboard steps.

### 🔁 Alternatives

- **GitHub Pages**: add the `@astrojs/github-actions` integration or a workflow that runs `pnpm build` and publishes `dist/` — see https://docs.astro.build/en/guides/deploy/github/
- **Netlify**: connect the repository; the Astro preset detects `pnpm build` and `dist` on its own.
- **Coolify**: create an app pointing at the repository, build command `pnpm build`, static folder `dist`.

## 📁 Structure

```
src/
  config/site.ts        identity and links
  content/posts/en/     blog posts in English (Markdown)
  content/posts/pt/     blog posts in Portuguese (Markdown)
  content/projects/     projects (Markdown)
  layouts/Base.astro    header, footer, scripts, <html lang>
  lib/dates.ts          date formatting (en-US or pt-BR)
  pages/                one page per section
  pages/pt/blog/        Portuguese blog index and posts
  styles/global.css     design tokens (colors, fonts, animation)
```
