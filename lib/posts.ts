import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const postsDir = path.join(process.cwd(), 'content/blog')

export interface Post {
  slug: string
  title: string
  description: string
  date: string
  author?: string
  tags?: string[]
  content: string
  coverImage?: string
}

function readPost(slug: string): Post | null {
  const safeSlug = path.basename(slug).replace(/[^a-z0-9_-]/gi, '')
  const fullPath = path.join(postsDir, `${safeSlug}.md`)
  if (!fullPath.startsWith(postsDir + path.sep)) return null
  if (!fs.existsSync(fullPath)) return null

  const { data, content } = matter(fs.readFileSync(fullPath, 'utf8'))

  // skip unpublished (if published field exists and is false)
  if (data.published === false) return null

  return {
    slug: safeSlug,
    content,
    title: data.title || 'Untitled',
    description: data.description || '',
    date: data.date ? String(data.date) : new Date().toISOString().split('T')[0],
    author: data.author,
    tags: data.tags || [],
    coverImage: data.coverImage,
  }
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDir)) return []

  return fs
    .readdirSync(postsDir)
    .filter(f => f.endsWith('.md'))
    .map(f => readPost(f.replace(/\.md$/, '')))
    .filter((p): p is Post => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string): Post | null {
  return readPost(slug)
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDir)) return []
  return fs
    .readdirSync(postsDir)
    .filter(f => f.endsWith('.md'))
    .map(f => f.replace(/\.md$/, ''))
}

export function getAllTags(): { tag: string; count: number }[] {
  const map = new Map<string, number>()
  getAllPosts().forEach(p => p.tags?.forEach(t => map.set(t, (map.get(t) ?? 0) + 1)))
  return Array.from(map.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
}
