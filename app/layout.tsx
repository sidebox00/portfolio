import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Premium Portfolio | AI Developer & Mobile Builder',
  description: 'Explore my work in AI, mobile development, and SaaS solutions. Premium portfolio showcasing cutting-edge projects.',
  keywords: 'portfolio, developer, AI, mobile development, Flutter, React, Next.js',
  viewport: 'width=device-width, initial-scale=1.0',
  authors: [{ name: 'Portfolio Owner' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://portfolio.com',
    title: 'Premium Portfolio',
    description: 'Explore my work in AI and mobile development',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Portfolio Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Premium Portfolio',
    description: 'Explore my work in AI and mobile development',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className="bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  )
}
