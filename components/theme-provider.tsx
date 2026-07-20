"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// This client site always renders in light mode — no dark mode, and no
// following the visitor's OS/browser preference. `forcedTheme="light"`
// locks it regardless of system settings.
function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      forcedTheme="light"
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}

export { ThemeProvider }
