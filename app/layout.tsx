import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { StoreProvider } from '@/components/store-provider'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'FurnishFusion — Premium Furniture Online in India',
  description:
    'Shop premium sofas, beds, chairs, tables and wardrobes at FurnishFusion. Free delivery above ₹25,000, easy EMI, UPI, card and Cash on Delivery.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#faf6ef',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" className={`${dmSans.variable} ${playfair.variable} bg-background`}>
      <body className="antialiased min-h-dvh flex flex-col">
        <StoreProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </StoreProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
