'use client'

import { useEffect, useRef } from 'react'
import { siteConfig } from '@/config/site'

export default function Newsletter() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!siteConfig.newsletter.enabled) return
    if (!ref.current || ref.current.hasChildNodes()) return
    if (!siteConfig.newsletter.beehiivFormId || siteConfig.newsletter.beehiivFormId === 'YOUR_BEEHIIV_FORM_ID') return

    const script = document.createElement('script')
    script.src = 'https://subscribe-forms.beehiiv.com/v3/loader.js'
    script.setAttribute('data-beehiiv-form', siteConfig.newsletter.beehiivFormId)
    script.async = true
    ref.current.appendChild(script)
  }, [])

  if (!siteConfig.newsletter.enabled) return null

  return (
    <div className="my-12 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
        Newsletter
      </p>
      <h3 className="text-lg font-bold mb-2">{siteConfig.newsletter.heading}</h3>
      <p className="text-sm text-[var(--color-text-secondary)] mb-4">
        {siteConfig.newsletter.description}
      </p>
      {siteConfig.newsletter.beehiivFormId === 'YOUR_BEEHIIV_FORM_ID' ? (
        <p className="text-xs text-[var(--color-text-secondary)] italic">
          Add your Beehiiv form ID to <code className="text-[var(--color-code)]">config/site.ts</code> to enable the newsletter form.
        </p>
      ) : (
        <div ref={ref} />
      )}
    </div>
  )
}
