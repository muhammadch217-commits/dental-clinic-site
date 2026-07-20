import { Hero } from "@/components/sections/hero"
import { QuickAppointmentBar } from "@/components/sections/quick-appointment-bar"
import { IntroFeatures } from "@/components/sections/intro-features"
import { ServicesPreview } from "@/components/sections/services-preview"
import { CtaBanner } from "@/components/sections/cta-banner"

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickAppointmentBar />
      <IntroFeatures />
      <ServicesPreview />
      <CtaBanner />
    </>
  )
}
