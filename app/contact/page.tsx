import type { Metadata } from "next"
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react"

import { PageHero } from "@/components/sections/page-hero"
import { ContactForm } from "@/components/sections/contact-form"
import { Button } from "@/components/ui/button"
import { clinicInfo, whatsappHref } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Address, phone, WhatsApp, and appointment request form.",
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        description="Reach out by phone, WhatsApp, or the form below and our front desk will get back to you shortly."
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left column: contact details, WhatsApp, and the map */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-sm text-muted-foreground">
                    {clinicInfo.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">Phone</p>
                  <a
                    href={clinicInfo.phoneHref}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {clinicInfo.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">Email</p>
                  <a
                    href={`mailto:${clinicInfo.email}`}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {clinicInfo.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">Hours</p>
                  <ul className="text-sm text-muted-foreground">
                    {clinicInfo.hours.map((h) => (
                      <li key={h.days}>
                        {h.days}: {h.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <Button
              className="bg-[#25D366] text-white hover:bg-[#25D366]/85"
              nativeButton={false}
              render={
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle />
                  Chat on WhatsApp
                </a>
              }
            />

            {/* Replace clinicInfo.mapEmbedSrc in lib/site-data.ts with the
                real embed URL from Google Maps > Share > Embed a map. */}
            <div className="overflow-hidden rounded-xl border">
              <iframe
                src={clinicInfo.mapEmbedSrc}
                title="Clinic location map"
                width="100%"
                height="320"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
              />
            </div>
          </div>

          {/* Right column: appointment request form */}
          <div className="rounded-2xl border bg-card p-6 sm:p-8">
            <h2 className="text-xl font-semibold">
              Book your dental visit on your terms
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Complete the form below and we&apos;ll confirm a time that works
              for you.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
