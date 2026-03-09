import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, Crimson_Pro } from 'next/font/google'
import './globals.css'

// Font configurations
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['300', '400', '500', '600'],
})

const crimson = Crimson_Pro({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-crimson',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: {
    default: 'Luminous Hair | Elite Hair Colourists',
    template: '%s | Luminous Hair',
  },
  description: 'Where artistry meets colour. Discover elite hair colourists across the country, specializing in balayage, colour corrections, and signature transformations.',
  keywords: ['hair colourist', 'balayage', 'hair transformation', 'colour specialist', 'luxury salon'],
  authors: [{ name: 'Luminous Hair' }],
  creator: 'Luminous Hair',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'Luminous Hair',
    title: 'Luminous Hair | Elite Hair Colourists',
    description: 'Where artistry meets colour. Discover elite hair colourists across the country.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luminous Hair | Elite Hair Colourists',
    description: 'Where artistry meets colour. Discover elite hair colourists across the country.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${crimson.variable}`}>
      <body className="min-h-screen bg-cream text-charcoal antialiased">
        {children}
      </body>
    </html>
  )
}
