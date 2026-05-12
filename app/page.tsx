import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts, getAllTags } from '@/lib/posts'
import { siteConfig } from '@/config/site'
import Newsletter from './components/Newsletter'

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
}

export default function Home() {
  const posts = getAllPosts()
  const tags = getAllTags()
  const latest = posts.slice(0, 4)
  const { hero, topics } = siteConfig

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

  return (
    <section className="py-8">

      {/* Hero */}
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-border)] text-xs text-[var(--color-text-secondary)] mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] animate-pulse" />
          {hero.badge}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-6">
          {hero.headline.replace(hero.headlineAccent, '').trim()}<br />
          <span className="text-[var(--color-primary)]">{hero.headlineAccent}</span>
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-xl mb-8">
          {hero.subheading}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={hero.ctaPrimary.href}
            className="px-5 py-2.5 bg-[var(--color-primary)] text-black text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            {hero.ctaPrimary.label}
          </Link>
          <Link
            href={hero.ctaSecondary.href}
            className="px-5 py-2.5 border border-[var(--color-border)] text-sm font-semibold rounded-lg hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
          >
            {hero.ctaSecondary.label}
          </Link>
        </div>
      </div>

      {/* Topic cards */}
      {topics.length > 0 && (
        <div className="mb-16">
          <h2 className="text-2xl font-bold tracking-tight mb-2">What do you want to explore?</h2>
          <p className="text-[var(--color-text-secondary)] text-sm mb-6">Pick a topic and dive in.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {topics.map(t => (
              <Link
                key={t.title}
                href={t.href}
                className="group p-5 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-primary)] bg-[var(--color-surface-secondary)] hover:bg-[var(--color-surface)] transition-all"
              >
                <div className="text-2xl mb-3">{t.icon}</div>
                <h3 className="font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors mb-1">{t.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{t.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Latest posts */}
      {latest.length > 0 && (
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Latest Posts</h2>
              <p className="text-sm text-[var(--color-text-secondary)] mt-1">Fresh content, published regularly.</p>
            </div>
            <Link href="/blog" className="text-sm text-[var(--color-primary)] hover:underline flex-shrink-0">
              View all →
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {latest.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex items-start gap-4 p-4 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-primary)] bg-[var(--color-surface-secondary)] hover:bg-[var(--color-surface)] transition-all"
              >
                <span className="text-2xl font-bold text-[var(--color-border)] group-hover:text-[var(--color-primary)] transition-colors flex-shrink-0 w-8 text-right leading-tight mt-0.5">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors leading-snug mb-1">
                    {post.title}
                  </p>
                  {post.description && (
                    <p className="text-sm text-[var(--color-text-secondary)] truncate">{post.description}</p>
                  )}
                </div>
                <time className="text-xs text-[var(--color-text-secondary)] flex-shrink-0 mt-1 hidden sm:block">
                  {formatDate(post.date)}
                </time>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Tags */}
      {tags.length > 0 && (
        <div className="mb-16">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold tracking-tight">Browse by Topic</h2>
            <Link href="/tags" className="text-sm text-[var(--color-primary)] hover:underline">View all →</Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map(({ tag, count }) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag.toLowerCase())}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--color-border)] text-sm text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
              >
                #{tag}
                <span className="text-xs opacity-60">{count}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Newsletter */}
      <Newsletter />

    </section>
  )
}
