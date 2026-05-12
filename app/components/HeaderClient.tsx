'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import SearchModal from './SearchModal'
import { siteConfig } from '@/config/site'

interface Post {
  slug: string
  title: string
  description: string
  tags?: string[]
}

export default function HeaderClient({ posts }: { posts: Post[] }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href)

  const linkClass = (href: string) =>
    `transition-colors ${isActive(href) ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)] hover:text-[var(--color-text-secondary)]'}`

  return (
    <header className="border-b border-[var(--color-border)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <nav className="flex items-center justify-between py-4 sm:py-5">

          {/* Logo */}
          <Link href="/" className="text-lg sm:text-xl font-bold text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors">
            {siteConfig.name}
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-6 list-none m-0 p-0 text-sm">
            {siteConfig.nav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass(href)}>{label}</Link>
              </li>
            ))}
          </ul>

          {/* Right side: search, theme, hamburger */}
          <div className="flex items-center gap-3">
            <SearchModal posts={posts} />
            <ThemeToggle />
            {/* Hamburger — mobile only */}
            <button
              className="md:hidden p-1 text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <ul className="md:hidden flex flex-col pb-4 gap-4 list-none m-0 p-0 text-sm border-t border-[var(--color-border)] pt-4">
            {siteConfig.nav.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={linkClass(href)}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  )
}
