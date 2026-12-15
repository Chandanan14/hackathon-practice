import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { AppShell } from '@/components/app-shell'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'PantryLoop — Good food, shared nearby',
  description: 'Find, share, and rescue good food with neighbors and local organizations.',
  applicationName: 'PantryLoop',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8fafc',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background" data-scroll-behavior="smooth"><body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}><AppShell>{children}</AppShell>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
