import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'

// Fonts are self-hosted (SIL Open Font License) instead of loaded with next/font/google:
// on Vercel, Turbopack failed to resolve the Google font files ("next/font/google queries
// have exactly one entry"). Local files also mean no network fetch during the build.
const bricolage = localFont({
  src: './fonts/bricolage-grotesque-latin-var.woff2',
  weight: '200 800',
  display: 'swap',
  variable: '--font-bricolage',
})

const plex = localFont({
  src: './fonts/ibm-plex-sans-latin-var.woff2',
  weight: '400 600',
  display: 'swap',
  variable: '--font-plex',
})

const siteUrl = 'https://hersvinfredlabastida.vercel.app'
const title = 'Hersvin Fred Labastida: full-stack developer for business systems (React, Next.js, NestJS)'
const description =
  'Developer in Metro Manila with 3+ years building HR, payroll, inventory and operations systems end to end: React and Next.js web apps, NestJS APIs, PostgreSQL and MSSQL, and React Native mobile apps. Open to new opportunities.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'Hersvin Fred Labastida',
    'Full-stack Developer',
    'React Developer',
    'NestJS Developer',
    'Next.js Developer',
    'TypeScript',
    'React Native',
    'Web Developer Philippines',
    'Portfolio',
  ],
  authors: [{ name: 'Hersvin Fred Labastida', url: siteUrl }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: siteUrl,
    siteName: 'Hersvin Fred Labastida',
    title,
    description,
    images: [{ url: '/profile.jpg', alt: 'Hersvin Fred Labastida' }],
  },
  twitter: {
    card: 'summary',
    title,
    description,
    images: ['/profile.jpg'],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f7f4' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1b2d' },
  ],
}

// Applies the saved theme before first paint so the page doesn't flash light → dark.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})()`

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Hersvin Fred Labastida',
  jobTitle: 'Full-stack Developer',
  url: siteUrl,
  image: `${siteUrl}/profile.jpg`,
  address: { '@type': 'PostalAddress', addressLocality: 'Caloocan City', addressCountry: 'PH' },
  sameAs: ['https://github.com/hersvin', 'https://www.linkedin.com/in/hersvinfred'],
  knowsAbout: ['React', 'Next.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'React Native'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
