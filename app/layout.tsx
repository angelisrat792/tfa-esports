import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Sans_3 as Source_Sans_Pro, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/lib/auth"
import { DataStoreProvider } from "@/lib/data-store"
import { UserEngagementProvider } from "@/lib/user-engagement"

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

const sourceSans = Source_Sans_Pro({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-source-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: {
    default: "Tournament Central - Live Sports & Esports",
    template: "%s | Tournament Central",
  },
  description:
    "Your ultimate destination for live tournaments, player rankings, match updates, and esports competitions. Follow your favorite teams and players in real-time.",
  keywords: ["tournament", "esports", "sports", "live matches", "player rankings", "gaming", "competition"],
  authors: [{ name: "Tournament Central Team" }],
  creator: "Tournament Central",
  publisher: "Tournament Central",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://tournament-central.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://tournament-central.vercel.app",
    title: "Tournament Central - Live Sports & Esports",
    description:
      "Your ultimate destination for live tournaments, player rankings, match updates, and esports competitions.",
    siteName: "Tournament Central",
    images: [
      {
        url: "/esports-tournament-arena-with-purple-lighting.png",
        width: 1200,
        height: 630,
        alt: "Tournament Central - Live Sports & Esports Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tournament Central - Live Sports & Esports",
    description: "Your ultimate destination for live tournaments, player rankings, and match updates.",
    images: ["/esports-tournament-arena-with-purple-lighting.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable} ${jetbrainsMono.variable} antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#646cff" />
        <meta name="msapplication-TileColor" content="#646cff" />
      </head>
      <body>
        <AuthProvider>
          <DataStoreProvider>
            <UserEngagementProvider>{children}</UserEngagementProvider>
          </DataStoreProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
