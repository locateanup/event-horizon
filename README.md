# Event Horizon — Next.js Blog Template

> A clean, fast, and fully-featured blog template built with **Next.js 14**, **Tailwind CSS**, and **Markdown**. No CMS, no database — just files.

**One config file. Drop in your posts. Deploy anywhere.**

🔗 **[Live Demo → event-horizon.pages.dev](https://event-horizon.pages.dev)**

![Demo](image.png)
---

## Why Event Horizon?

Most blog templates are either too simple (missing features) or too complex (hard to customize). Event Horizon hits the sweet spot:

- ✅ Everything you need out of the box
- ✅ One file to configure the entire site (`config/site.ts`)
- ✅ Write posts in plain Markdown — no CMS account needed
- ✅ Exports as a static site — host for free on Vercel, Netlify, GitHub Pages, or Cloudflare Pages
- ✅ Fast by default — no heavy dependencies, no JavaScript bloat

---

## Features

| Feature | Details |
|---|---|
| 🌙 Dark / light mode | Persisted in localStorage, no flash on load |
| 📝 Markdown posts | Write `.md` files, no CMS required |
| 🏷️ Tags | Tag-based filtering and browsing |
| 📋 Table of contents | Auto-generated from headings, highlights active section |
| 📊 Reading progress bar | Thin bar at the top of each post |
| 📋 Copy code button | Appears on hover over every code block |
| 🔍 Search | Client-side full-text search |
| 🖼️ Image zoom | Click any image to zoom in |
| 🔗 Related posts | Shown at the bottom of each post based on shared tags |
| 👤 Author bio card | Shown below each post |
| 📧 Newsletter | Beehiiv embed (optional, toggle in config) |
| 📬 Contact form | Formspree with honeypot bot protection |
| 📤 Social share | Floating + inline share buttons |
| 📡 RSS feed | Auto-generated at `/rss.xml` |
| 🗺️ Sitemap | Auto-generated at `/sitemap.xml` |
| 🖼️ OG images | Dynamic Open Graph image generation |
| 📈 Google Analytics | Add your GA ID to `.env.local` |
| 🚀 Static export | Deploy to any static host |

---

## Quick Start

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/event-horizon.git my-blog
cd my-blog
npm install
```

### 2. Configure your site — one file, everything updates

Open **`config/site.ts`** and fill in your details:

```ts
export const siteConfig = {
  name: 'My Blog',
  title: 'My Blog — Articles & Tutorials',
  description: 'Your site description here.',
  url: 'https://yourdomain.com',
  domain: 'yourdomain.com',

  author: {
    name: 'Your Name',
    bio: 'Short bio shown below each post.',
    avatar: '/images/avatar.png',
    youtube: 'https://youtube.com/@yourhandle',
    x: 'https://x.com/yourhandle',
  },
}
```

> This single file controls the site name, URL, author info, social links, navigation, hero text, topic cards, newsletter, and contact form — everywhere at once.

### 3. Add your avatar

Place your photo at `public/images/avatar.png`.

### 4. Set up environment variables

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX   # optional — Google Analytics
```

### 5. Write your first post

Create a Markdown file in `content/blog/`:

```markdown
---
title: My First Post
description: A short description shown in search results.
date: 2025-01-01
author: Your Name
tags: [beginner, tutorial]
published: true
---

Your content starts here...
```

The filename becomes the URL slug: `my-first-post.md` → `/blog/my-first-post`

### 6. Preview locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 7. Build and deploy

```bash
npm run build
```

The `out/` folder is your static site. Deploy it anywhere:

| Platform | How |
|---|---|
| **Vercel** | Connect repo → auto-deploys on every push |
| **Netlify** | Connect repo or drag & drop the `out/` folder |
| **GitHub Pages** | Push `out/` to the `gh-pages` branch |
| **Cloudflare Pages** | Build command: `npm run build` · Output: `out` |

---

## Post Frontmatter Reference

```markdown
---
title: Your Post Title           # required — keep under 60 chars for SEO
description: Short description   # required — 120–160 chars for best SEO
date: 2025-01-01                 # required — YYYY-MM-DD
author: Your Name                # optional — falls back to siteConfig.author.name
tags: [tutorial, beginner]       # optional — lowercase, hyphen-separated
coverImage: https://...          # optional — 1200×630px, falls back to gradient
published: true                  # optional — set false to hide a draft
---
```

---

## Customization

### Change the accent color

Edit `app/globals.css` — one variable controls links, hover states, and highlights everywhere:

```css
:root {
  --color-primary: #38bdf8;       /* dark mode */
}
html.light {
  --color-primary: #2563eb;       /* light mode */
}
```

### Change the navigation

Edit the `nav` array in `config/site.ts`:

```ts
nav: [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Blog' },
  { href: '/tags', label: 'Tags' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
],
```

### Enable the newsletter (Beehiiv)

```ts
// config/site.ts
newsletter: {
  enabled: true,
  beehiivFormId: 'your-form-id',  // from Beehiiv publication settings
}
```

Set `enabled: false` to hide the section entirely.

### Enable the contact form (Formspree)

```ts
// config/site.ts
contact: {
  formspreeId: 'your-form-id',  // from formspree.io
}
```

---

## Project Structure

```
event-horizon/
├── config/
│   └── site.ts          ← Edit this to configure your entire site
├── content/
│   └── blog/            ← Your Markdown posts live here
├── app/
│   ├── components/      ← Header, Footer, TOC, ShareButtons, etc.
│   ├── blog/[slug]/     ← Individual post page
│   ├── tags/[tag]/      ← Posts filtered by tag
│   ├── about/           ← About page
│   ├── contact/         ← Contact form page
│   ├── search/          ← Search page
│   ├── layout.tsx       ← Root layout (header + footer)
│   ├── page.tsx         ← Home page
│   ├── sitemap.ts       ← Auto-generated sitemap
│   ├── robots.ts        ← robots.txt
│   └── rss.xml/         ← RSS feed endpoint
├── lib/
│   └── posts.ts         ← Markdown reading + parsing utilities
└── public/
    └── images/          ← Avatar and static images
```

---

## Tech Stack

- [Next.js 14](https://nextjs.org) — React framework, App Router, static export
- [Tailwind CSS](https://tailwindcss.com) — utility-first CSS
- [TypeScript](https://typescriptlang.org) — type safety throughout
- [gray-matter](https://github.com/jonschlinkert/gray-matter) — Markdown frontmatter parsing
- [medium-zoom](https://github.com/francoischalifour/medium-zoom) — image zoom on click

---

## Docs

| Guide | Description |
|---|---|
| [Getting Started](/blog/getting-started-with-event-horizon) · [md](./README.md) | Clone, configure, and deploy in minutes |
| [Features Overview](/blog/event-horizon-features) | Everything included in the template |
| [Content Guide](/blog/event-horizon-content-guide) · [md](./CONTENT_GUIDE.md) | How to write posts and customize the site |
| [Deployment Guide](/blog/deploying-event-horizon) · [md](./DEPLOYMENT_GUIDE.md) | Step-by-step deploy instructions for every platform |

---

## License

MIT — free for personal and commercial use. No attribution required.

---

<p align="center">Built with ❤️ · <a href="https://nextjs.org">Next.js</a> · <a href="https://tailwindcss.com">Tailwind CSS</a></p>
