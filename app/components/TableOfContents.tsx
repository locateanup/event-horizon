'use client'

import { useEffect, useState } from 'react'

interface Heading {
  id: string
  text: string
  level: number
}

export default function TableOfContents({ content }: { content: string }) {
  const [active, setActive] = useState('')

  const headings: Heading[] = []
  const lines = content.split('\n')
  for (const line of lines) {
    const m2 = line.match(/^## (.+)$/)
    const m3 = line.match(/^### (.+)$/)
    if (m2) {
      const text = m2[1].trim()
      headings.push({ id: text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), text, level: 2 })
    } else if (m3) {
      const text = m3[1].trim()
      headings.push({ id: text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), text, level: 3 })
    }
  }

  useEffect(() => {
    if (headings.length === 0) return

    const onScroll = () => {
      const scrollY = window.scrollY + 120 // offset for fixed header

      const ids = headings.map(h => h.id)
      let current = ids[0]

      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollY) {
          current = id
        }
      }

      setActive(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll() // run once on mount
    return () => window.removeEventListener('scroll', onScroll)
  }, [headings.map(h => h.id).join(',')])

  if (headings.length < 1) return null

  return (
    <nav className="hidden xl:block fixed top-[10rem] right-4 w-52 text-xs">
      <p className="font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-4 text-[10px] flex items-center gap-2">
        <span className="w-3 h-px bg-[var(--color-primary)] inline-block" />
        On this page
      </p>
      <ul className="space-y-1">
        {headings.map(h => (
          <li key={h.id} style={{ paddingLeft: h.level === 3 ? '0.875rem' : '0' }}>
            <a
              href={`#${h.id}`}
              onClick={() => setActive(h.id)}
              className={`group flex items-center gap-2 py-1 leading-snug transition-all ${
                active === h.id
                  ? 'text-[var(--color-primary)]'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
              }`}
            >
              <span className={`flex-shrink-0 rounded-full transition-all ${
                active === h.id
                  ? 'w-1.5 h-1.5 bg-[var(--color-primary)]'
                  : 'w-1 h-1 bg-[var(--color-border)] group-hover:bg-[var(--color-text-secondary)]'
              }`} />
              <span className={`truncate transition-all ${
                active === h.id ? 'font-medium' : ''
              }`}>{h.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
