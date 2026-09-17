import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { Masthead } from "@/components/broadsheet/masthead"
import { Colophon } from "@/components/broadsheet/colophon"
import { MotionProvider } from "@/components/broadsheet/motion"

export const metadata: Metadata = {
  metadataBase: new URL("https://draftandwire.com"),
  title: "Draft & Wire — Write Better. Reach Further.",
  description:
    "We write press releases and content — then distribute them where it matters.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Draft & Wire — Write Better. Reach Further.",
    description: "We write press releases and content — then distribute them where it matters.",
    siteName: "Draft & Wire",
    type: "website",
    url: "https://draftandwire.com",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Draft & Wire — Write Better. Reach Further.",
    description: "We write press releases and content — then distribute them where it matters.",
    images: ["/og.png"],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <MotionProvider>
          <Masthead />
          {children}
          <Colophon />
        </MotionProvider>
      </body>
    </html>
  )
}
