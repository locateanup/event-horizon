# Event Horizon — Development Instructions

Event Horizon is a minimal, static Next.js 14 blog template with dark/light mode, Markdown content, tags, RSS, sitemap, and OG image generation.

## Tech Stack

- **Next.js 14** with App Router and static export (`output: 'export'`)
- **Tailwind CSS** with CSS custom properties for theming
- **TypeScript**
- **gray-matter** for Markdown frontmatter parsing
- **medium-zoom** for image zoom

## Key Conventions

- All site-wide configuration lives in `config/site.ts` — never hardcode site name, URL, or author info elsewhere
- Blog posts are Markdown files in `content/blog/`
- CSS custom properties (`--color-primary`, `--color-text`, etc.) are defined in `app/globals.css` and used throughout
- The site is fully statically exported — no server-side rendering, no API routes (except RSS and OG which use edge runtime)
- Components are in `app/components/` — client components are marked with `'use client'`

## Project Structure

```
config/site.ts       ← Single source of truth for all site config
content/blog/        ← Markdown posts
app/
  components/        ← Shared UI components
  blog/[slug]/       ← Post page with custom Markdown parser
  tags/[tag]/        ← Tag filtering page
  layout.tsx         ← Root layout with Header/Footer
  page.tsx           ← Home page
  sitemap.ts         ← Auto-generated sitemap
  robots.ts          ← robots.txt
  rss.xml/route.ts   ← RSS feed
  og/route.tsx       ← Dynamic OG image generation
lib/
  posts.ts           ← Markdown reading and parsing utilities
  author.ts          ← Re-exports author from siteConfig
```
