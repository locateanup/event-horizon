import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: `Disclaimer - ${siteConfig.name}`,
  description: `Disclaimer for ${siteConfig.name}. All content is for educational purposes only.`,
  alternates: { canonical: `${siteConfig.url}/disclaimer` },
}

const date = 'January 2025'

export default function DisclaimerPage() {
  return (
    <section className="py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-4 tracking-tight">Disclaimer</h1>
      <p className="text-[var(--color-text-secondary)] text-sm mb-8">Last updated: {date}</p>

      <div className="space-y-6 text-[var(--color-text-secondary)] leading-relaxed">

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Educational Purpose Only</h2>
          <p>
            All content published on {siteConfig.name} ({siteConfig.domain}), including articles, guides, code snippets, and tutorials, is provided strictly for <strong className="text-[var(--color-text)]">educational and informational purposes only</strong>.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">No Liability</h2>
          <p>
            {siteConfig.name} and its author(s) are <strong className="text-[var(--color-text)]">not responsible</strong> for any damage, data loss, legal consequences, or harm resulting from the use or misuse of information published on this site. You use all information at your own risk.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Accuracy of Information</h2>
          <p>
            We strive to keep all content accurate and up to date, but we make no guarantees. Information, tools, and best practices change over time. Always verify information before acting on it.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">External Links</h2>
          <p>
            This site may link to third-party tools, resources, and websites. We are not responsible for the content, accuracy, or practices of any external site. Links do not constitute endorsement.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Contact</h2>
          <p>
            If you have concerns about any content on this site, please <a href="/contact" className="text-[var(--color-primary)] hover:underline">contact us</a> and we will review it promptly.
          </p>
        </div>

      </div>
    </section>
  )
}
