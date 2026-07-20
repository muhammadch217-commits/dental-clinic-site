import { MessageCircle } from "lucide-react"

import { whatsappHref } from "@/lib/site-data"

// Floating action button, fixed to the corner of the viewport on every
// page. Uses a plain <a> tag (not next/link) since it points to an
// external wa.me URL rather than an internal route.
export function WhatsappButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-50 flex size-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="size-6" fill="currentColor" strokeWidth={0} />
    </a>
  )
}
