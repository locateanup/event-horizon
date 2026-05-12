import Link from 'next/link'
import { siteConfig } from '@/config/site'

const socialLinks = [
  ...(siteConfig.author.youtube ? [{
    label: 'YouTube',
    href: siteConfig.author.youtube,
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  }] : []),
  ...(siteConfig.author.x ? [{
    label: 'X',
    href: siteConfig.author.x,
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  }] : []),
  {
    label: 'RSS',
    href: '/rss.xml',
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19.01 7.38 20 6.18 20C4.98 20 4 19.01 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27V4.44m0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93V10.1z" />
      </svg>
    ),
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-24 border-t border-[var(--color-border)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row justify-between gap-8 mb-10">
          <div className="flex flex-col gap-3">
            <Link href="/" className="text-xl font-bold text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors">
              {siteConfig.name}
            </Link>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-xs">
              {siteConfig.description}
            </p>
            <div className="flex gap-4 mt-1">
              {socialLinks.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="flex gap-12 text-sm">
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-[var(--color-text)] mb-1">Site</span>
              {siteConfig.nav.map(({ href, label }) => (
                <Link key={href} href={href} className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">
                  {label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-[var(--color-text)] mb-1">Legal</span>
              <Link href="/privacy" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">Terms of Service</Link>
              <Link href="/disclaimer" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">Disclaimer</Link>
              <Link href="/cookies" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-text-secondary)] flex flex-col sm:flex-row justify-between gap-2">
          <span>&copy; {year} {siteConfig.name}. All rights reserved.</span>
          <span>
            Built by{' '}
            <a
              href="https://github.com/locateanup"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-primary)] transition-colors"
            >
              @locateanup
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
