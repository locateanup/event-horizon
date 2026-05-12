import type { Metadata } from 'next'
import Link from 'next/link'
import { getPostBySlug, getPostSlugs, getAllPosts } from '@/lib/posts'
import { notFound } from 'next/navigation'
import ShareButtons from '@/app/components/ShareButtons'
import ReadingProgress from '@/app/components/ReadingProgress'
import CopyCodeButton from '@/app/components/CopyCodeButton'
import TableOfContents from '@/app/components/TableOfContents'
import ImageZoom from '@/app/components/ImageZoom'
import BackToTop from '@/app/components/BackToTop'
import FloatingShare from '@/app/components/FloatingShare'
import AuthorBio from '@/app/components/AuthorBio'
import Newsletter from '@/app/components/Newsletter'
import { siteConfig } from '@/config/site'

const BASE = siteConfig.url

function readTime(content: string) {
  return Math.max(1, Math.ceil(content.split(/\s+/).length / 200))
}

export function generateStaticParams() {
  const slugs = getPostSlugs()
  return slugs.map(slug => ({ slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const post = getPostBySlug(params.slug)
  if (!post) return { title: 'Not Found' }
  const ogImage = post.coverImage || `${BASE}/og-default.png`
  return {
    title: `${post.title} - ${siteConfig.name}`,
    description: post.description,
    alternates: { canonical: `${BASE}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url: `${BASE}/blog/${post.slug}`,
      publishedTime: post.date,
      authors: post.author ? [post.author] : undefined,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  }
}

function parseMarkdown(markdown: string): string {
  let html = markdown

  // Headings with IDs for TOC anchors
  html = html.replace(/^### (.+)$/gm, (_, t) => {
    const id = t.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    return `<h3 id="${id}">${t}</h3>`
  })
  html = html.replace(/^## (.+)$/gm, (_, t) => {
    const id = t.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    return `<h2 id="${id}">${t}</h2>`
  })
  html = html.replace(/^# (.+)$/gm, (_, t) => `<h1>${t}</h1>`)

  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  html = html.replace(/__(.*?)__/g, '<strong>$1</strong>')
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>')
  html = html.replace(/_(.*?)_/g, '<em>$1</em>')
  // Images before links (more specific pattern first)
  html = html.replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" class="w-full rounded-lg my-4" />')
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>')
  html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
  html = html.replace(/`(.*?)`/g, '<code>$1</code>')
  html = html.replace(/\n\n/g, '</p><p>')
  html = '<p>' + html + '</p>'
  html = html.replace(/^&gt; (.*?)$/gm, '<blockquote>$1</blockquote>')
  html = html.replace(/^\* (.*?)$/gm, '<li>$1</li>')
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')

  return html
}

export default function BlogPost({
  params,
}: {
  params: { slug: string }
}) {
  const post = getPostBySlug(params.slug)
  const allPosts = getAllPosts()

  if (!post) notFound()

  const related = allPosts
    .filter(p => p.slug !== post.slug && p.tags?.some(t => post.tags?.includes(t)))
    .slice(0, 3)

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  })

  const mins = readTime(post.content)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Person', name: post.author || siteConfig.author.name },
    url: `${BASE}/blog/${post.slug}`,
    ...(post.coverImage && { image: post.coverImage }),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ReadingProgress />
      <CopyCodeButton />
      <ImageZoom />
      <BackToTop />
      <FloatingShare title={post.title} />
      <TableOfContents content={post.content} />
      <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors mb-12">
        ← Back
      </Link>

      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight tracking-tight">{post.title}</h1>
        <div className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
          <time dateTime={post.date}>{formattedDate}</time>
          <span>·</span>
          <span>{mins} min read</span>
          {post.author && <><span>·</span><span>{post.author}</span></>}
        </div>
        {post.description && (
          <p className="mt-4 text-[var(--color-text-secondary)] leading-relaxed">{post.description}</p>
        )}
        {/* Featured image */}
        {post.coverImage ? (
          <div className="w-full rounded-xl overflow-hidden mt-8 aspect-video">
            <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="w-full rounded-xl mt-8 aspect-video bg-gradient-to-br from-teal-500 via-cyan-400 to-pink-400" />
        )}
      </header>

      <div
        className="prose max-w-none text-[var(--color-text)] [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:mb-5 [&_p]:text-[var(--color-text-secondary)] [&_p]:leading-relaxed [&_ul]:ml-5 [&_ul]:mb-5 [&_li]:mb-2 [&_li]:text-[var(--color-text-secondary)] [&_ol]:ml-5 [&_ol]:mb-5 [&_a]:text-[var(--color-primary)] [&_a:hover]:underline [&_strong]:text-[var(--color-text)] [&_code]:bg-[var(--color-code-bg)] [&_code]:text-[var(--color-code)] [&_code]:px-2 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm [&_pre]:bg-[var(--color-code-bg)] [&_pre]:p-5 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_pre]:mb-5 [&_pre_code]:text-[var(--color-text)] [&_blockquote]:border-l-2 [&_blockquote]:border-[var(--color-primary)] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-[var(--color-text-secondary)] [&_hr]:border-[var(--color-border)] [&_hr]:my-8 [&_img]:w-full [&_img]:rounded-lg [&_img]:my-6"
        dangerouslySetInnerHTML={{ __html: parseMarkdown(post.content) }}
      />

      {/* Author bio */}
      <AuthorBio />

      {/* Newsletter */}
      <Newsletter />

      {/* Social share, tags, related posts */}
      <div className="mt-12 pt-8 border-t border-[var(--color-border)] flex flex-col gap-8">

        {/* Share + Tags row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <ShareButtons title={post.title} />
          {post.tags && post.tags.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {post.tags.map(tag => (
                <Link
                  key={tag}
                  href={`/tags/${encodeURIComponent(tag.toLowerCase())}`}
                  className="text-xs px-2.5 py-1 rounded-full bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] border border-transparent transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Related posts */}
        {related.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-secondary)] mb-4">Related Posts</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map(p => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group p-4 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors"
                >
                  <p className="font-semibold text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors leading-snug mb-1">
                    {p.title}
                  </p>
                  {p.description && (
                    <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2">{p.description}</p>
                  )}
                  <time className="text-xs text-[var(--color-text-secondary)] mt-2 block">
                    {new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </time>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>

    </>
  )
}
