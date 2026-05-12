import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: `Terms of Service - ${siteConfig.name}`,
  description: `Terms of service for ${siteConfig.name}.`,
  alternates: { canonical: `${siteConfig.url}/terms` },
}

const date = 'January 2025'

export default function TermsPage() {
  return (
    <section className="py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-4 tracking-tight">Terms of Service</h1>
      <p className="text-[var(--color-text-secondary)] text-sm mb-8">Last updated: {date}</p>

      <div className="space-y-6 text-[var(--color-text-secondary)] leading-relaxed">
        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Acceptance</h2>
          <p>By accessing {siteConfig.domain}, you agree to these terms. If you do not agree, please do not use this site.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Use of Content</h2>
          <p>All content on this site, including articles, guides, and code examples, is provided for <strong className="text-[var(--color-text)]">educational and informational purposes only</strong>. You are solely responsible for how you use the information provided.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Intellectual Property</h2>
          <p>You may share links to content on this site freely. You may not copy, reproduce, or republish full articles or substantial portions of content without explicit written permission.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Disclaimer of Warranties</h2>
          <p>Content is provided &ldquo;as is&rdquo; without warranties of any kind. We make no guarantees that content is error-free, up to date, or suitable for your specific use case.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">External Links</h2>
          <p>This site may link to external resources. We are not responsible for the content, accuracy, or privacy practices of third-party sites.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Changes</h2>
          <p>We reserve the right to update these terms at any time. Continued use of the site after changes are posted constitutes acceptance of the updated terms.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Contact</h2>
          <p>Questions about these terms? <a href="/contact" className="text-[var(--color-primary)] hover:underline">Get in touch</a>.</p>
        </div>
      </div>
    </section>
  )
}
