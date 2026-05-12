import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: `Privacy Policy - ${siteConfig.name}`,
  description: `Privacy policy for ${siteConfig.name}.`,
  alternates: { canonical: `${siteConfig.url}/privacy` },
}

const date = 'January 2025'

export default function PrivacyPage() {
  return (
    <section className="py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-4 tracking-tight">Privacy Policy</h1>
      <p className="text-[var(--color-text-secondary)] text-sm mb-8">Last updated: {date}</p>

      <div className="space-y-6 text-[var(--color-text-secondary)] leading-relaxed">
        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Overview</h2>
          <p>{siteConfig.name} (&ldquo;we&rdquo;, &ldquo;this site&rdquo;) is committed to protecting your privacy. This policy explains what data is collected and how it is used when you visit {siteConfig.domain}.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Information We Collect</h2>
          <p>We collect the following information:</p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li><strong className="text-[var(--color-text)]">Contact form</strong>: name, email address, and message when you submit the contact form.</li>
            <li><strong className="text-[var(--color-text)]">Analytics</strong>: anonymous usage data via Google Analytics (page views, device type, country). No personally identifiable information is collected.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">How We Use It</h2>
          <p>Contact form data is used solely to respond to your message. Analytics data is used to understand which content is most helpful and improve the site. We do not sell or share your data with third parties for marketing purposes.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Third-Party Services</h2>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li><a href="https://formspree.io/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">Formspree</a>: processes contact form submissions.</li>
            <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">Google Analytics</a>: anonymous site analytics.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Cookies</h2>
          <p>This site uses localStorage to remember your dark/light mode preference. No tracking cookies are set by us. Third-party services (Google Analytics) may set their own cookies as described in their respective privacy policies.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Your Rights</h2>
          <p>You may request deletion of any personal data you have submitted via the contact form by reaching out through the <a href="/contact" className="text-[var(--color-primary)] hover:underline">contact page</a>.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Contact</h2>
          <p>For any privacy-related questions, please use the <a href="/contact" className="text-[var(--color-primary)] hover:underline">contact page</a>.</p>
        </div>
      </div>
    </section>
  )
}
