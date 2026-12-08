import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'The Klawd Effect — Nail Art, With Intention.',
    template: '%s | The Klawd Effect',
  },
  description: 'Premium nail art studio in Montego Bay, Jamaica. Specialising in Gel-X, BIAB, and Polygel. Book your appointment today.',
  keywords: ['nail artist Montego Bay', 'Gel-X BIAB Polygel Montego Bay', 'nail art Montego Bay', 'book nail appointment Montego Bay'],
  openGraph: {
    type: 'website',
    locale: 'en_JM',
    siteName: 'The Klawd Effect',
    title: 'The Klawd Effect — Nail Art, With Intention.',
    description: 'Premium nail art studio in Montego Bay, Jamaica.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  )
}
