import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/posts'
import SearchClient from './SearchClient'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: `Search - ${siteConfig.name}`,
  description: `Search all posts on ${siteConfig.name}`,
}

export default function SearchPage() {
  const posts = getAllPosts()
  return <SearchClient posts={posts} />
}
