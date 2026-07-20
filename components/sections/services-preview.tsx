import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { outlinePillClass, serviceCategories } from "@/lib/site-data"
import preventivePhoto from "@/photos/ref7.jpg"
import cosmeticPhoto from "@/photos/ref6.jpg"
import restorativePhoto from "@/photos/ref5.jpg"
import orthodonticsPhoto from "@/photos/ref4.jpg"

const photos: Record<string, { src: typeof preventivePhoto; alt: string }> = {
  preventive: {
    src: preventivePhoto,
    alt: "Dentist demonstrating brushing technique with a model",
  },
  cosmetic: {
    src: cosmeticPhoto,
    alt: "Patient smiling while holding a clear aligner tray",
  },
  restorative: {
    src: restorativePhoto,
    alt: "Dental impression mold used for restorative work",
  },
  orthodontics: {
    src: orthodonticsPhoto,
    alt: "Close-up of braces on a patient's teeth",
  },
}

// A quick-glance grid of the four service categories, each linking to
// its section on the full Services page (via the #slug anchor). Styled
// as photo-tile cards to match the design spec's "Expertise in our
// field" section.
export function ServicesPreview() {
  return (
    <section className="bg-muted/40 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">Our Services</h2>
          <p className="mt-3 text-muted-foreground">
            From everyday prevention to complete smile transformations, here&apos;s
            how we can help.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/services#${category.slug}`}
              className="group overflow-hidden rounded-2xl bg-background shadow-md transition-shadow hover:shadow-lg"
            >
              <div className="relative h-48">
                <Image
                  src={photos[category.slug].src}
                  alt={photos[category.slug].alt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="font-bold text-primary">{category.title}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {category.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button
            variant="outline"
            nativeButton={false}
            className={outlinePillClass}
            render={<Link href="/services">View All Services</Link>}
          />
        </div>
      </div>
    </section>
  )
}
