import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import { siteConfig } from '@/config/site'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: `All Posts - ${siteConfig.name}`,
  description: `Browse all posts and articles on ${siteConfig.name}.`,
  alternates: { canonical: `${siteConfig.url}/blog` },
}

export default function BlogPage() {
  const posts = getAllPosts()

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

  if (posts.length === 0) {
    return (
      <section className="py-8">
        <h1 className="text-3xl font-bold mb-4 tracking-tight">All Posts</h1>
        <p className="text-[var(--color-text-secondary)]">No posts yet. Check back soon!</p>
      </section>
    )
  }

  const [featured, ...rest] = posts

  return (
    <section className="py-8">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">All Posts</h1>
        <p className="text-[var(--color-text-secondary)]">{posts.length} {posts.length === 1 ? 'post' : 'posts'} and counting.</p>
      </div>

      {/* Featured post */}
      <Link href={`/blog/${featured.slug}`} className="group block mb-10 p-5 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-primary)] bg-[var(--color-surface-secondary)] hover:bg-[var(--color-surface)] transition-all">
        <div className="flex flex-col md:flex-row gap-5">
          <div className="w-full md:w-72 aspect-video rounded-lg overflow-hidden flex-shrink-0">
            {featured.coverImage
              ? <img src={featured.coverImage} alt={featured.title} className="w-full h-full object-cover" />
              : <div className="w-full h-full bg-gradient-to-br from-teal-500 via-cyan-400 to-pink-400" />
            }
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-xs text-[var(--color-primary)] font-semibold uppercase tracking-widest mb-2">Latest</span>
            <h2 className="text-xl sm:text-2xl font-bold mb-2 group-hover:text-[var(--color-primary)] transition-colors leading-snug">
              {featured.title}
            </h2>
            {featured.description && (
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3 line-clamp-2">{featured.description}</p>
            )}
            <div className="flex items-center gap-3 text-xs text-[var(--color-text-secondary)]">
              <time>{formatDate(featured.date)}</time>
              {featured.tags && featured.tags.length > 0 && (
                <><span>·</span><span>{featured.tags.slice(0, 3).map(t => `#${t}`).join(' ')}</span></>
              )}
            </div>
          </div>
        </div>
      </Link>

      {/* Rest of posts */}
      {rest.length > 0 && (
        <div className="flex flex-col gap-3">
          {rest.map(post => (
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
                    <><span>·</span><span>{post.tags.slice(0, 2).map(t => `#${t}`).join(' ')}</span></>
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
