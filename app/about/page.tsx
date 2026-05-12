import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: `About - ${siteConfig.name}`,
  description: `Learn about ${siteConfig.name} and what you'll find here.`,
  alternates: { canonical: `${siteConfig.url}/about` },
}

export default function AboutPage() {
  return (
    <section className="py-8 max-w-2xl">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8 tracking-tight">About</h1>

      <div className="space-y-6 text-[var(--color-text-secondary)] leading-relaxed">
        <p>
          <strong className="text-[var(--color-text)]">{siteConfig.name}</strong> is a place for practical articles, guides, and tutorials.
          Everything is written to be clear, useful, and easy to follow.
        </p>

        <p>
          Whether you're just getting started or looking to go deeper, you'll find content for every level.
        </p>

        <div className="pt-4">
          <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">What You'll Find Here</h2>
          <ul className="space-y-2">
            {[
              'Beginner guides to get you up and running quickly',
              'In-depth tutorials on tools, frameworks, and workflows',
              'Tips and tricks to improve your productivity',
              'Honest takes on technology and best practices',
            ].map(item => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6 border-t border-[var(--color-border)]">
          <p>
            Have a question, suggestion, or want to get in touch?{' '}
            <Link href="/contact" className="text-[var(--color-primary)] hover:underline">Send a message</Link> or browse the{' '}
            <Link href="/blog" className="text-[var(--color-primary)] hover:underline">latest posts</Link>.
          </p>
        </div>
      </div>
    </section>
  )
}
