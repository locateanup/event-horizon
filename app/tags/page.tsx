import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllTags } from '@/lib/posts'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: `Topics - ${siteConfig.name}`,
  description: `Browse all posts on ${siteConfig.name} by topic.`,
}

export default function TagsPage() {
  const tags = getAllTags()

  return (
    <section className="py-8">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Browse by Topic</h1>
        <p className="text-[var(--color-text-secondary)]">Find posts on the topics that interest you most.</p>
      </div>

      {tags.length === 0 ? (
        <p className="text-[var(--color-text-secondary)]">No topics yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tags.map(({ tag, count }) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag.toLowerCase())}`}
              className="group flex items-center justify-between p-4 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-primary)] bg-[var(--color-surface-secondary)] hover:bg-[var(--color-surface)] transition-all"
            >
              <span className="font-medium text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                #{tag}
              </span>
              <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)]">
                {count} {count === 1 ? 'post' : 'posts'}
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
