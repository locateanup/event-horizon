# Content Guide — Event Horizon

Everything you need to know to write and manage content on your Event Horizon site. No coding knowledge required for most tasks.

---

## Table of Contents

1. [Writing a New Post](#1-writing-a-new-post)
2. [Post Frontmatter Reference](#2-post-frontmatter-reference)
3. [Markdown Formatting](#3-markdown-formatting)
4. [Updating the Home Page](#4-updating-the-home-page)
5. [Updating the About Page](#5-updating-the-about-page)
6. [Updating the Author Bio](#6-updating-the-author-bio)
7. [Updating the Newsletter](#7-updating-the-newsletter)
8. [Updating Social Links](#8-updating-social-links)
9. [Updating Legal Pages](#9-updating-legal-pages)
10. [Updating the Site Name & URL](#10-updating-the-site-name--url)
11. [Changing the Accent Color](#11-changing-the-accent-color)

---

## 1. Writing a New Post

All posts live in the `content/blog/` folder as `.md` files.

**Steps:**
1. Create a new file in `content/blog/` — e.g. `my-first-post.md`
2. The filename becomes the URL: `my-first-post.md` → `/blog/my-first-post`
3. Use lowercase letters, numbers, and hyphens only in the filename

**Filename rules:**
- ✅ `getting-started-with-nextjs.md`
- ✅ `how-to-deploy-to-vercel.md`
- ❌ `My First Post.md` (no spaces or capitals)

---

## 2. Post Frontmatter Reference

Every post starts with a frontmatter block between `---` lines:

```markdown
---
title: How to Deploy Your Site to Vercel
description: A step-by-step guide to deploying your Next.js site to Vercel for free.
date: 2025-01-01
author: Your Name
tags: [tutorial, deployment, beginner]
coverImage: https://images.unsplash.com/photo-xxx?w=1200&h=630&fit=crop
published: true
---

Your content starts here...
```

| Field | Required | Notes |
|---|---|---|
| `title` | ✅ | Keep under 60 characters for SEO |
| `description` | ✅ | 120–160 characters, shown in search results |
| `date` | ✅ | Format: `YYYY-MM-DD` |
| `author` | ❌ | Shown in the post header. Falls back to `siteConfig.author.name` |
| `tags` | ❌ | Lowercase, use hyphens for multi-word: `[deep-dive, beginner]` |
| `coverImage` | ❌ | Full URL to a 1200×630px image. Falls back to a gradient. |
| `published` | ❌ | Set to `false` to hide a draft without deleting it |

**Free cover image sources:**
- [Unsplash](https://unsplash.com) — append `?w=1200&h=630&fit=crop` to the image URL
- [Pexels](https://pexels.com)

---

## 3. Markdown Formatting

### Headings
```markdown
## Main Section        ← appears in Table of Contents
### Subsection         ← appears in Table of Contents (indented)
```
> Use `##` and `###` only. The post title is already an `h1`.

### Text Formatting
```markdown
**bold text**
*italic text*
`inline code`
```

### Code Blocks
````markdown
```bash
npm install
npm run dev
```
````

### Links
```markdown
[link text](https://example.com)
```

### Images
```markdown
![description](https://example.com/image.png)
```

### Blockquote
```markdown
> This is a highlighted note or tip.
```

### Bullet List
```markdown
- Item one
- Item two
- Item three
```

### Hiding a Draft
Set `published: false` in the frontmatter — the post won't appear on the site but the file stays in the folder.

---

## 4. Updating the Home Page

**File:** `config/site.ts`

### Change the hero section
Edit the `hero` object:
```ts
hero: {
  badge: 'New articles published regularly',
  headline: 'Ideas worth\nreading.',
  headlineAccent: 'reading.',
  subheading: 'Practical articles, guides, and tutorials.',
  ctaPrimary: { label: 'Browse all posts →', href: '/blog' },
  ctaSecondary: { label: 'Start here', href: '/tags/beginner' },
},
```

### Change the topic cards
Edit the `topics` array:
```ts
topics: [
  { icon: '🚀', title: 'Getting Started', desc: '...', href: '/tags/beginner' },
  { icon: '📖', title: 'Tutorials', desc: '...', href: '/tags/tutorial' },
  // add or remove cards as needed
],
```

---

## 5. Updating the About Page

**File:** `app/about/page.tsx`

Edit the text directly in the file. Key sections:
- Opening paragraph — describe the site's mission
- "What You'll Find Here" list — update the bullet points
- Contact paragraph at the bottom

---

## 6. Updating the Author Bio

**File:** `config/site.ts`

```ts
author: {
  name: 'Your Name',
  bio: 'Short bio shown below each post.',
  avatar: '/images/avatar.png',   // place your image in /public/images/
  youtube: 'https://youtube.com/@yourhandle',
  x: 'https://x.com/yourhandle',
},
```

Set `youtube` or `x` to `''` to hide that link.

---

## 7. Updating the Newsletter

**File:** `config/site.ts`

```ts
newsletter: {
  enabled: true,
  beehiivFormId: 'your-form-id-here',
  heading: 'Stay in the loop',
  description: 'Get new posts delivered straight to your inbox.',
},
```

To get your Beehiiv form ID:
1. Log in to [Beehiiv](https://beehiiv.com)
2. Go to your publication settings → Embed
3. Copy the form ID from the embed script

Set `enabled: false` to hide the newsletter section entirely.

---

## 8. Updating Social Links

**File:** `config/site.ts`

```ts
author: {
  youtube: 'https://youtube.com/@yourhandle',
  x: 'https://x.com/yourhandle',
},
```

Social links appear in the footer and the author bio card. Set a value to `''` to hide it.

---

## 9. Updating Legal Pages

| Page | File |
|---|---|
| Privacy Policy | `app/privacy/page.tsx` |
| Terms of Service | `app/terms/page.tsx` |
| Disclaimer | `app/disclaimer/page.tsx` |
| Cookie Policy | `app/cookies/page.tsx` |

Each file has a `date` constant at the top — update it when you make changes:
```tsx
const date = 'January 2025'
```

---

## 10. Updating the Site Name & URL

**File:** `config/site.ts`

```ts
name: 'My Blog',
title: 'My Blog — Articles & Tutorials',
description: 'Your site description here.',
url: 'https://yourdomain.com',
domain: 'yourdomain.com',
```

This single file controls the site name everywhere: header, footer, metadata, OG tags, RSS feed, sitemap, and all legal pages.

---

## 11. Changing the Accent Color

**File:** `app/globals.css`

```css
:root {
  --color-primary: #38bdf8;       /* dark mode */
  --color-primary-hover: #0ea5e9;
}

html.light {
  --color-primary: #2563eb;       /* light mode */
  --color-primary-hover: #1d4ed8;
}
```

Replace the hex values with any color. This updates links, hover states, active TOC items, and highlights across the entire site.

---

## Quick Reference

| Task | File |
|---|---|
| Add a new post | `content/blog/your-post.md` |
| Edit site name, URL, author | `config/site.ts` |
| Edit hero & topic cards | `config/site.ts` |
| Edit about page | `app/about/page.tsx` |
| Edit privacy policy | `app/privacy/page.tsx` |
| Edit terms | `app/terms/page.tsx` |
| Edit disclaimer | `app/disclaimer/page.tsx` |
| Edit cookie policy | `app/cookies/page.tsx` |
| Change accent color | `app/globals.css` |
