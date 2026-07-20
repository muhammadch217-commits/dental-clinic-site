import { Geist_Mono, Inter } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { WhatsappButton } from "@/components/layout/whatsapp-button"
import { clinicInfo } from "@/lib/site-data"

// Matches the DentistPro design spec exactly (`font-family: 'Inter',
// Helvetica, Arial, sans-serif`) — confirmed via the client's design file,
// not a guess from screenshots like the earlier Plus Jakarta Sans choice.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

// Default metadata for every page. Individual pages can override `title`
// (Next.js merges it into the "%s | Clinic Name" template below).
export const metadata: Metadata = {
  title: {
    default: clinicInfo.name,
    template: `%s | ${clinicInfo.name}`,
  },
  description: clinicInfo.tagline,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable)}
    >
      <body>
        <ThemeProvider>
          <div className="flex min-h-svh flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <WhatsappButton />
        </ThemeProvider>
      </body>
    </html>
  )
}
