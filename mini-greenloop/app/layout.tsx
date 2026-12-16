import type { Metadata, Viewport } from "next"
import { Geist } from "next/font/google"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })

export const metadata: Metadata = {
  title: "GreenLoop — Make every small action count",
  description: "A little progress, every day. Track simple eco-friendly actions and celebrate the impact you make.",
}

export const viewport: Viewport = {
  themeColor: "#f4f7f2",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
