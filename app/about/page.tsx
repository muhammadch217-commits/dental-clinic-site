import type { Metadata } from "next"

import { ImagePlaceholder } from "@/components/image-placeholder"
import { PageHero } from "@/components/sections/page-hero"
import { DoctorBio } from "@/components/sections/doctor-bio"
import { CtaBanner } from "@/components/sections/cta-banner"
import { clinicInfo, clinicPhotos, doctors } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet our dentists and take a look inside the clinic.",
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Our Clinic"
        description={`Get to know the team behind ${clinicInfo.name} and the qualifications that back their care.`}
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              It&apos;s all about the team, people
            </h2>
            <p className="mt-4 text-muted-foreground">
              Behind every comfortable visit is a team that genuinely enjoys
              what they do. We hire for both clinical skill and bedside
              manner, so patients feel heard and cared for at every step —
              not just treated.
            </p>
          </div>
          <ImagePlaceholder
            caption="Photo needed: the team at work"
            className="aspect-video rounded-2xl"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-center text-2xl font-bold tracking-tight">
          Meet Our Team
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorBio key={doctor.name} doctor={doctor} />
          ))}
        </div>
      </section>

      <section className="bg-muted/40 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-bold tracking-tight">
            Inside the Clinic
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-muted-foreground">
            Real photos coming soon — here&apos;s a preview of the spaces
            you&apos;ll see on your visit.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {clinicPhotos.map((photo) => (
              <ImagePlaceholder
                key={photo.label}
                caption={photo.label}
                className="aspect-square rounded-xl border bg-background"
                captionClassName="text-sm font-medium text-foreground"
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
