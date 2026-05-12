import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: `Cookie Policy - ${siteConfig.name}`,
  description: `Cookie policy for ${siteConfig.name} explaining how cookies and local storage are used.`,
  alternates: { canonical: `${siteConfig.url}/cookies` },
}

const date = 'January 2025'

export default function CookiesPage() {
  return (
    <section className="py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-4 tracking-tight">Cookie Policy</h1>
      <p className="text-[var(--color-text-secondary)] text-sm mb-8">Last updated: {date}</p>

      <div className="space-y-6 text-[var(--color-text-secondary)] leading-relaxed">

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">What Are Cookies?</h2>
          <p>
            Cookies are small text files stored on your device by your browser. They are widely used to make websites work, remember your preferences, and provide analytics data to site owners.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">How We Use Cookies</h2>
          <p>{siteConfig.name} uses a minimal approach to cookies and local storage.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">1. Essential: Local Storage</h2>
          <p>
            We use <strong className="text-[var(--color-text)]">localStorage</strong> (not a cookie) to remember your dark or light mode preference. This data never leaves your device and is not sent to any server.
          </p>
          <div className="mt-3 p-3 rounded-lg bg-[var(--color-surface-secondary)] text-xs font-mono">
            <p>Key: <span className="text-[var(--color-primary)]">theme</span></p>
            <p>Value: <span className="text-[var(--color-primary)]">light</span> or <span className="text-[var(--color-primary)]">dark</span></p>
            <p>Purpose: UI preference</p>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">2. Analytics: Google Analytics</h2>
          <p>
            We use <strong className="text-[var(--color-text)]">Google Analytics</strong> to understand how visitors use this site: which content is most popular, what devices are used, and which countries visitors come from.
          </p>
          <p className="mt-2">Google Analytics sets the following cookies:</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="text-left py-2 pr-4 text-[var(--color-text)] font-semibold">Cookie</th>
                  <th className="text-left py-2 pr-4 text-[var(--color-text)] font-semibold">Purpose</th>
                  <th className="text-left py-2 text-[var(--color-text)] font-semibold">Expiry</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border)]">
                  <td className="py-2 pr-4 font-mono text-[var(--color-primary)]">_ga</td>
                  <td className="py-2 pr-4">Distinguishes unique users</td>
                  <td className="py-2">2 years</td>
                </tr>
                <tr className="border-b border-[var(--color-border)]">
                  <td className="py-2 pr-4 font-mono text-[var(--color-primary)]">_ga_*</td>
                  <td className="py-2 pr-4">Maintains session state</td>
                  <td className="py-2">2 years</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3">
            No personally identifiable information is collected. You can opt out via the{' '}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">
              Google Analytics Opt-out Browser Add-on
            </a>.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Managing Cookies</h2>
          <p>You can control and delete cookies through your browser settings:</p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">Chrome</a></li>
            <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">Firefox</a></li>
            <li><a href="https://support.apple.com/en-us/105082" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] hover:underline">Safari</a></li>
          </ul>
          <p className="mt-2">Note that disabling cookies may affect site functionality.</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">Contact</h2>
          <p>
            Questions about our cookie usage? <a href="/contact" className="text-[var(--color-primary)] hover:underline">Get in touch</a>.
          </p>
        </div>

      </div>
    </section>
  )
}
