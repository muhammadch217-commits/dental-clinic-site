"use client"

import Link from "next/link"
import { useState } from "react"
import { Clock, Menu, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { clinicInfo, outlinePillClass } from "@/lib/site-data"

// Every nav link lives in one array so the desktop menu and the
// mobile Sheet menu below always stay in sync.
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
]

export function SiteHeader() {
  // Controls the mobile menu so we can close it automatically
  // whenever a link inside it is clicked.
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      {/* Top info bar: hidden on small screens to save vertical space */}
      <div className="hidden border-b bg-primary/5 text-xs text-muted-foreground sm:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
          <div className="flex items-center gap-4">
            <a
              href={clinicInfo.phoneHref}
              className="flex items-center gap-1.5 hover:text-foreground"
            >
              <Phone className="size-3.5" />
              {clinicInfo.phone}
            </a>
            <span className="hidden items-center gap-1.5 md:flex">
              {clinicInfo.address}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {clinicInfo.hours[0].days}: {clinicInfo.hours[0].time}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          {clinicInfo.shortName}
          <span className="text-primary">.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className={`hidden sm:inline-flex ${outlinePillClass}`}
            nativeButton={false}
            render={<Link href="/contact">Book Appointment</Link>}
          />

          {/* Mobile nav: a Sheet slides in from the right.
              Base UI components use a `render` prop (instead of Radix's
              `asChild`) to swap the underlying element the primitive renders. */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu />
                  <span className="sr-only">Open menu</span>
                </Button>
              }
            />
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>{clinicInfo.name}</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-2 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                  >
                    {link.label}
                  </Link>
                ))}
                <Button
                  variant="outline"
                  className={`mt-3 ${outlinePillClass}`}
                  nativeButton={false}
                  render={
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                      Book Appointment
                    </Link>
                  }
                />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
