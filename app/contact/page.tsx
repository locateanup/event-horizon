'use client'

import { useState } from 'react'
import { siteConfig } from '@/config/site'

const inputClass = "w-full px-3 py-2.5 bg-transparent border border-[var(--color-border)] rounded text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-text-secondary)] transition-colors"

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [lastSubmit, setLastSubmit] = useState(0)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // Honeypot check
    const honeypot = (e.currentTarget.elements.namedItem('_gotcha') as HTMLInputElement)?.value
    if (honeypot) return
    // Rate limit: 60s between submissions
    if (Date.now() - lastSubmit < 60_000) {
      setStatus('error')
      return
    }
    setStatus('sending')

    const formData = new FormData(e.currentTarget)

    const res = await fetch(`https://formspree.io/f/${siteConfig.contact.formspreeId}`, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
    })

    if (res.ok) {
      setStatus('success')
      setLastSubmit(Date.now())
      ;(e.target as HTMLFormElement).reset()
    } else {
      setStatus('error')
    }
  }

  return (
    <section className="py-8">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-10 tracking-tight">Get in touch</h1>

      <form className="w-full max-w-sm space-y-5 sm:space-y-6" onSubmit={handleSubmit}>
        {/* Honeypot — hidden from humans, bots fill it in */}
        <input type="text" name="_gotcha" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
        <div>
          <label htmlFor="name" className="block text-sm mb-2">Your name</label>
          <input type="text" id="name" name="name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm mb-2">Your email</label>
          <input type="email" id="email" name="email" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm mb-2">Subject</label>
          <input type="text" id="subject" name="subject" className={inputClass} />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm mb-2">Message</label>
          <textarea id="message" name="message" rows={6} required className={`${inputClass} resize-none`} />
        </div>

        {status === 'success' && (
          <p className="text-sm text-green-500">Message sent! I'll get back to you soon.</p>
        )}
        {status === 'error' && (
          <p className="text-sm text-red-500">
            {Date.now() - lastSubmit < 60_000 ? 'Please wait a minute before sending again.' : 'Something went wrong. Please try again.'}
          </p>
        )}

        {siteConfig.contact.formspreeId === 'YOUR_FORMSPREE_ID' && (
          <p className="text-xs text-[var(--color-text-secondary)] italic">
            Contact form is not configured. Add your Formspree ID to <code className="text-[var(--color-code)]">config/site.ts</code>.
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="px-6 py-2.5 bg-white text-black text-sm font-semibold rounded hover:bg-gray-100 transition-colors disabled:opacity-50"
        >
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </button>
      </form>
    </section>
  )
}
