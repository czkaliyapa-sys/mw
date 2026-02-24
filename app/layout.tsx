import type { Metadata, Viewport } from 'next'
import { DM_Sans, Space_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/lib/auth-context'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#2d6a30',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: {
    default: 'Malawi Produce - Agricultural Marketplace',
    template: '%s | Malawi Produce',
  },
  description: 'The premier B2B marketplace for Malawian agricultural raw materials. Trade maize, soybeans, groundnuts, and more with verified sellers and buyers across Malawi and beyond.',
  keywords: ['Malawi', 'agriculture', 'marketplace', 'maize', 'soybeans', 'groundnuts', 'B2B', 'export', 'farming', 'produce'],
  openGraph: {
    title: 'Malawi Produce - Agricultural Marketplace',
    description: 'Trade Malawian agricultural raw materials with confidence.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${spaceMono.variable}`}>
      <body className="font-sans antialiased">
        <AuthProvider>
          {children}
          <Toaster position="top-right" richColors />
          <Analytics />
        </AuthProvider>
      </body>
    </html>
  )
}
