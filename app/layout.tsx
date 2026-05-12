import type { Metadata } from 'next'
import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'
import GoogleAnalytics from './components/GoogleAnalytics'
import BackToTop from './components/BackToTop'
import { siteConfig } from '@/config/site'

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || ''

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  authors: [{ name: siteConfig.author.name }],
  alternates: { canonical: siteConfig.url },
  icons: { icon: '/icon.svg' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: `${siteConfig.url}/og-default.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  ...(siteConfig.googleVerification && {
    verification: {
      google: siteConfig.googleVerification,
      ...(siteConfig.bingVerification && { other: { 'msvalidate.01': [siteConfig.bingVerification] } }),
    },
  }),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f0f0f" />
        {siteConfig.bingVerification && (
          <meta name="msvalidate.01" content={siteConfig.bingVerification} />
        )}
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            var t = localStorage.getItem('theme');
            if (t === 'light') document.documentElement.classList.add('light');
          })()
        `}} />
      </head>
      <body>
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
        <Header />
        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-16 min-h-screen">
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  )
}
