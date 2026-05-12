'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Post } from '@/lib/posts'

export default function SearchClient({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Post[]>(posts)

  useEffect(() => {
    if (!query.trim()) { setResults(posts); return }
    const q = query.toLowerCase()
    setResults(posts.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags?.some(t => t.toLowerCase().includes(q))
    ))
  }, [query, posts])

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

  return (
    <section className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Search</h1>
        <p className="text-[var(--color-text-secondary)] mb-6">Search across {posts.length} guides.</p>
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by title, topic, or tag..."
            className="w-full pl-11 pr-4 py-3 bg-[var(--color-surface-secondary)] border border-[var(--color-border)] rounded-xl text-[var(--color-text)] focus:outline-none focus:border-[var(--color-primary)] transition-colors placeholder:text-[var(--color-text-secondary)]"
            autoFocus
          />
        </div>
      </div>

      {query && (
        <p className="text-sm text-[var(--color-text-secondary)] mb-4">
          {results.length === 0 ? `No results for "${query}"` : `${results.length} result${results.length === 1 ? '' : 's'} for "${query}"`}
        </p>
      )}

      {results.length === 0 && query ? (
        <div className="text-center py-16 border border-[var(--color-border)] rounded-xl bg-[var(--color-surface-secondary)]">
          <p className="text-4xl mb-4">🔍</p>
          <p className="font-semibold mb-1">No guides found</p>
          <p className="text-sm text-[var(--color-text-secondary)]">Try a different keyword or browse by topic.</p>
          <Link href="/tags" className="inline-block mt-4 text-sm text-[var(--color-primary)] hover:underline">Browse topics →</Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {results.map(post => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex items-start gap-4 p-4 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-primary)] bg-[var(--color-surface-secondary)] hover:bg-[var(--color-surface)] transition-all"
            >
              <div className="w-20 h-14 rounded-lg overflow-hidden flex-shrink-0">
                {post.coverImage
                  ? <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
                  : <div className="w-full h-full bg-gradient-to-br from-teal-500 via-cyan-400 to-pink-400" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors leading-snug mb-1">
                  {post.title}
                </p>
                {post.description && (
                  <p className="text-sm text-[var(--color-text-secondary)] truncate">{post.description}</p>
                )}
                <div className="flex items-center gap-2 mt-1 text-xs text-[var(--color-text-secondary)]">
                  <time>{formatDate(post.date)}</time>
                  {post.tags && post.tags.length > 0 && (
                    <><span>·</span><span>{post.tags.slice(0, 3).map(t => `#${t}`).join(' ')}</span></>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
