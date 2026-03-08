import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ChatWidget } from "@/components/chat/chat-widget"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "FIFA World Cup 2026 Hub | North America",
  description:
    "Official management hub for the FIFA World Cup 2026. Matches, ticketing, volunteers, and more across USA, Canada, and Mexico.",
  generator: "v0.app",
  keywords: ["World Cup 2026", "FIFA", "USA", "Canada", "Mexico", "Football", "Soccer"],
  authors: [{ name: "World Cup 2026 Hub Team" }],
  icons: {
    icon: "/images/can2025-logo.png",
    shortcut: "/images/can2025-logo.png",
    apple: "/images/can2025-logo.png",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0A3161" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1120" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <ChatWidget />
        <Analytics />
      </body>
    </html>
  )
}
