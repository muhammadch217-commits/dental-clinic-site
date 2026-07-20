import type { SVGProps } from "react"

import type { SocialLink } from "@/lib/site-data"

// lucide-react dropped brand/logo icons in this version, so these small
// platform glyphs are defined inline instead of imported.
function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.24 3H21l-6.6 7.54L22.2 21h-6.24l-4.89-6.39L5.4 21H2.6l7.06-8.07L2 3h6.4l4.42 5.84L18.24 3Zm-1.1 16.17h1.73L7.02 4.74H5.16l12 14.43Z" />
    </svg>
  )
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9.5h4v11H3v-11Zm7 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v6.45h-4v-5.72c0-1.37-.02-3.13-1.9-3.13-1.9 0-2.2 1.49-2.2 3.03v5.82H10v-11Z" />
    </svg>
  )
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-8.05h2.7l.4-3.15h-3.1V7.8c0-.91.25-1.53 1.56-1.53h1.67V3.46A22.4 22.4 0 0 0 14.3 3.3c-2.4 0-4.05 1.47-4.05 4.16v2.34H7.5v3.15h2.75V21h3.25Z" />
    </svg>
  )
}

const iconMap = {
  twitter: XIcon,
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
}

const labelMap = {
  twitter: "X (Twitter)",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  facebook: "Facebook",
}

// Shared icon row used on doctor cards and in the footer, so both stay
// visually consistent and pull from the same placeholder links.
export function SocialIcons({
  links,
  className,
}: {
  links: SocialLink[]
  className?: string
}) {
  return (
    <div className={className ?? "flex items-center gap-3"}>
      {links.map((link) => {
        const Icon = iconMap[link.platform]
        return (
          <a
            key={link.platform}
            href={link.href}
            aria-label={labelMap[link.platform]}
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <Icon className="size-4" />
          </a>
        )
      })}
    </div>
  )
}
