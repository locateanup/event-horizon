'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

interface Post {
  slug: string
  title: string
  description: string
  tags?: string[]
}

export default function SearchModal({ posts }: { posts: Post[] }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const results = query.trim()
    ? posts.filter(p => {
        const q = query.toLowerCase()
        return (
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags?.some(t => t.toLowerCase().includes(q))
        )
      }).slice(0, 6)
    : []

  // Open with Cmd/Ctrl+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen(o => !o)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Focus input when opened
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50)
    else setQuery('')
  }, [open])

  return (
    <>
      {/* Search trigger button */}
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
        aria-label="Search"
      >
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden sm:inline text-xs px-1.5 py-0.5 rounded bg-[var(--color-surface-secondary)] font-mono">⌘K</kbd>
      </button>

      {/* Modal overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4"
          onClick={() => setOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Modal */}
          <div
            className="relative w-full max-w-lg bg-[var(--color-surface-secondary)] border border-[var(--color-border)] rounded-xl shadow-2xl overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--color-border)]">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="text-[var(--color-text-secondary)] shrink-0">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search posts..."
                className="flex-1 bg-transparent text-[var(--color-text)] placeholder:text-[var(--color-text-secondary)] outline-none text-sm"
              />
              <kbd className="text-xs px-1.5 py-0.5 rounded bg-[var(--color-surface)] text-[var(--color-text-secondary)] font-mono">Esc</kbd>
            </div>

            {/* Results */}
            {results.length > 0 && (
              <ul className="py-2 max-h-80 overflow-y-auto">
                {results.map(post => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex flex-col px-4 py-3 hover:bg-[var(--color-surface)] transition-colors"
                    >
                      <span className="text-sm font-medium text-[var(--color-text)]">{post.title}</span>
                      {post.description && (
                        <span className="text-xs text-[var(--color-text-secondary)] mt-0.5 line-clamp-1">{post.description}</span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {query.trim() && results.length === 0 && (
              <p className="px-4 py-6 text-sm text-[var(--color-text-secondary)] text-center">
                No posts found for &quot;{query}&quot;
              </p>
            )}

            {!query.trim() && (
              <p className="px-4 py-6 text-xs text-[var(--color-text-secondary)] text-center">
                Type to search posts...
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
