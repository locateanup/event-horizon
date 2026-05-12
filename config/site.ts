/**
 * ============================================================
 *  SITE CONFIGURATION — edit this file to customize your site
 * ============================================================
 *
 * This is the single source of truth for all site-wide settings.
 * After cloning the template, update the values below and you're
 * ready to start publishing.
 */

export const siteConfig = {
  // ── Core identity ──────────────────────────────────────────
  /** Your site's display name (used in header, footer, metadata) */
  name: 'Event Horizon',

  /** The tagline shown in the browser tab and OG cards */
  title: 'My Blog — Articles, Guides & Tutorials',

  /** One-sentence description for SEO and social previews */
  description: 'A clean, fast blog built with Next.js. Articles, guides, and tutorials on topics you care about.',

  /** Production URL — no trailing slash */
  url: 'https://event-horizon.pages.dev',

  /** Short domain label shown in the footer and OG image */
  domain: 'event-horizon.pages.dev',

  // ── Author ─────────────────────────────────────────────────
  author: {
    /** Display name shown in post headers and the author bio card */
    name: 'Your Name',

    /** Short bio shown in the author card below each post */
    bio: 'Writer and developer sharing thoughts on technology, programming, and the web.',

    /** Path to avatar image — place the file in /public/images/ */
    avatar: '/images/avatar.png',

    /** Social links — set to '' to hide a link */
    youtube: 'https://youtube.com/@yourhandle',
    x: 'https://x.com/yourhandle',
  },

  // ── Navigation ─────────────────────────────────────────────
  /** Links shown in the header and footer */
  nav: [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Blog' },
    { href: '/tags', label: 'Tags' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ],

  // ── Home page ──────────────────────────────────────────────
  hero: {
    /** Badge text shown above the headline */
    badge: 'Build at the speed of thought.',

    /** Main headline — use \n for a line break */
    headline: 'Build what\nmatters.',

    /** Highlighted part of the headline (rendered in accent color) */
    headlineAccent: 'matters.',

    /** Subheading paragraph */
    subheading: 'Event Horizon gives you a modern open-source foundation for launching websites with speed, clarity, and confidence.',

    /** Primary CTA button */
    ctaPrimary: { label: 'Browse all posts →', href: '/blog' },

    /** Secondary CTA button */
    ctaSecondary: { label: 'Start here', href: '/tags/getting-started' },
  },

  /** Topic cards shown on the home page — update or add/remove as needed */
  topics: [
    {
      icon: '🚀',
      title: 'Getting Started',
      desc: 'New here? Start with the fundamentals and work your way up.',
      href: '/tags/getting-started',
    },
    {
      icon: '📖',
      title: 'Docs',
      desc: 'Step-by-step walkthroughs for common tasks and tools.',
      href: '/tags/docs',
    },
    {
      icon: '💡',
      title: 'Content',
      desc: 'Quick wins and productivity boosts you can use today.',
      href: '/tags/content',
    },
    {
      icon: '📚',
      title: 'Deployment',
      desc: 'Setup guides, content tips, and deployment instructions for this template.',
      href: '/tags/deployment',
    },
  ],

  // ── Newsletter (Beehiiv) ───────────────────────────────────
  newsletter: {
    /** Set to false to hide the newsletter section entirely */
    enabled: true,

    /** Your Beehiiv embed form ID — find it in your Beehiiv publication settings */
    beehiivFormId: 'YOUR_BEEHIIV_FORM_ID',

    heading: 'Stay in the loop',
    description: 'Get new posts delivered straight to your inbox. No spam, unsubscribe anytime.',
  },

  // ── Contact form (Formspree) ───────────────────────────────
  contact: {
    /** Your Formspree form endpoint ID — sign up at formspree.io */
    formspreeId: 'YOUR_FORMSPREE_ID',
  },

  // ── Accent color ───────────────────────────────────────────
  /**
   * Primary accent color used for links, highlights, and hover states.
   * This is injected into globals.css via CSS custom properties.
   * Change --color-primary in app/globals.css to update the color.
   * Current default: sky blue (#38bdf8)
   */

  // ── SEO / verification ─────────────────────────────────────
  /** Paste your Google Search Console verification code here */
  googleVerification: '',

  /** Paste your Bing Webmaster Tools verification code here */
  bingVerification: '',
}

export type SiteConfig = typeof siteConfig
