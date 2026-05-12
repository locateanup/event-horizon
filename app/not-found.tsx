import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] mb-6 text-4xl">
        🔦
      </div>
      <h1 className="text-6xl font-bold text-[var(--color-primary)] mb-3">404</h1>
      <p className="text-xl font-semibold mb-2">Page not found</p>
      <p className="text-[var(--color-text-secondary)] mb-8 max-w-sm mx-auto text-sm">
        Looks like this page doesn't exist. It may have been moved or deleted.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="px-5 py-2.5 bg-[var(--color-primary)] text-black text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
        >
          ← Back to home
        </Link>
        <Link
          href="/blog"
          className="px-5 py-2.5 border border-[var(--color-border)] text-sm font-semibold rounded-lg hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
        >
          Browse guides
        </Link>
      </div>
    </div>
  )
}
