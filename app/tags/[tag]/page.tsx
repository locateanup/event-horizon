import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts, getAllTags } from '@/lib/posts'
import { siteConfig } from '@/config/site'

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag: encodeURIComponent(tag.toLowerCase()) }))
}

export function generateMetadata({ params }: { params: { tag: string } }): Metadata {
  const tag = decodeURIComponent(params.tag)
  return {
    title: `#${tag} - ${siteConfig.name}`,
    description: `Posts tagged with ${tag} on ${siteConfig.name}`,
  }
}

export default function TagPage({ params }: { params: { tag: string } }) {
  const tag = decodeURIComponent(params.tag)
  const posts = getAllPosts().filter(p =>
    p.tags?.some(t => t.toLowerCase() === tag.toLowerCase())
  )

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

  return (
    <section className="py-8">
      <div className="mb-10">
        <Link href="/tags" className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors mb-4 inline-block">
          ← All topics
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
          <span className="text-[var(--color-primary)]">#</span>{tag}
        </h1>
        <p className="text-[var(--color-text-secondary)] text-sm">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'}
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-16 border border-[var(--color-border)] rounded-xl bg-[var(--color-surface-secondary)]">
          <p className="text-4xl mb-4">📭</p>
          <p className="font-semibold mb-1">No posts yet</p>
          <p className="text-sm text-[var(--color-text-secondary)]">Check back soon or browse other topics.</p>
          <Link href="/tags" className="inline-block mt-4 text-sm text-[var(--color-primary)] hover:underline">Browse all topics →</Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map(post => (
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
                <time className="text-xs text-[var(--color-text-secondary)] mt-1 block">
                  {formatDate(post.date)}
                </time>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
