import type { Metadata } from "next"

import { PageHero } from "@/components/sections/page-hero"
import { FaqAccordion } from "@/components/sections/faq-accordion"
import { CtaBanner } from "@/components/sections/cta-banner"
import { faqs } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about booking, emergencies, insurance, and pain concerns.",
}

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        description="Answers to the questions patients ask us most often. Can't find what you're looking for? Reach out on our Contact page."
      />

      <section className="px-4 py-16">
        <FaqAccordion faqs={faqs} />
      </section>

      <CtaBanner />
    </>
  )
}
