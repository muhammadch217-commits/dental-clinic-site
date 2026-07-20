import Link from "next/link"
import { MapPin, Mail, Phone } from "lucide-react"

import { SocialIcons } from "@/components/social-icons"
import { clinicInfo, socialLinks } from "@/lib/site-data"

const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
]

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-lg font-semibold tracking-tight">
            {clinicInfo.shortName}
            <span className="text-primary">.</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            {clinicInfo.tagline}.
          </p>
          <SocialIcons links={socialLinks} className="mt-4 flex items-center gap-4" />
        </div>

        <div>
          <p className="text-sm font-medium">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              {clinicInfo.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0" />
              <a href={clinicInfo.phoneHref} className="hover:text-foreground">
                {clinicInfo.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0" />
              <a
                href={`mailto:${clinicInfo.email}`}
                className="hover:text-foreground"
              >
                {clinicInfo.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t px-4 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {clinicInfo.name}. All rights reserved.
      </div>
    </footer>
  )
}
