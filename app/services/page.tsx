import type { Metadata } from "next"

import { PageHero } from "@/components/sections/page-hero"
import { ServiceCategoryCard } from "@/components/sections/service-card"
import { CtaBanner } from "@/components/sections/cta-banner"
import { serviceCategories } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Preventive, cosmetic, restorative, and orthodontic dental services.",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        description="Every treatment we offer, organized by category. Click a service category below to see what's included."
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16">
        {serviceCategories.map((category) => (
          <ServiceCategoryCard key={category.slug} category={category} />
        ))}
      </section>

      <CtaBanner />
    </>
  )
}
