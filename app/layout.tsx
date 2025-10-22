import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { LanguageSelector } from "@/components/ui/language-selector"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Raksha Setu - Tourist Safety Platform",
  description: "Connecting tourists with safety authorities for a secure travel experience",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          {children}
          <LanguageSelector />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
