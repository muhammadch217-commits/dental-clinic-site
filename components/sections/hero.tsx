import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { clinicInfo, outlinePillClass } from "@/lib/site-data"
import heroMainPhoto from "@/photos/ref1.jpg"
import heroOverlayPhoto from "@/photos/ref2.jpg"

export function Hero() {
  return (
    <section className="overflow-hidden bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[46%_1fr] md:py-24">
        <div>
          <p className="text-sm font-medium text-primary">
            {clinicInfo.name}
          </p>
          <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
            Gentle dental care that makes your smile{" "}
            <span className="text-primary">sparkle</span>
          </h1>
          <p className="mt-4 max-w-md text-muted-foreground">
            {clinicInfo.tagline}. From routine check-ups to complete smile
            makeovers, our team is here to make every visit comfortable.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button
              size="lg"
              variant="outline"
              className={`h-11 px-6 text-base ${outlinePillClass}`}
              nativeButton={false}
              render={<Link href="/contact">Book Appointment</Link>}
            />
            <a
              href={clinicInfo.phoneHref}
              className="text-base font-bold underline underline-offset-4"
            >
              Call {clinicInfo.phone}
            </a>
          </div>
        </div>

        <div className="relative h-[420px] sm:h-[520px] md:h-[640px]">
          <div className="absolute inset-y-0 right-0 w-[82%] overflow-hidden rounded-bl-[clamp(48px,12vw,160px)]">
            <Image
              src={heroMainPhoto}
              alt="Dentist treating a patient in the clinic"
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-10 left-0 size-36 overflow-hidden rounded-full border-4 border-background shadow-xl sm:size-48 sm:border-8">
            <Image
              src={heroOverlayPhoto}
              alt="Sterile dental instruments laid out for a procedure"
              fill
              className="object-cover"
            />
          </div>

          <div className="absolute right-5 bottom-5 size-6 rounded-full bg-primary sm:size-7" />
        </div>
      </div>
    </section>
  )
}
