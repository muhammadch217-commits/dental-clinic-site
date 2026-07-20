import Image from "next/image"
import { HeartHandshake, ShieldCheck, Smile, Wallet } from "lucide-react"

import { clinicInfo } from "@/lib/site-data"
import introPhoto from "@/photos/ref3.jpg"

const features = [
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description: "Transparent treatment plans with no hidden costs.",
  },
  {
    icon: ShieldCheck,
    title: "Experienced Dentists",
    description: "A qualified team focused on gentle, modern care.",
  },
  {
    icon: HeartHandshake,
    title: "Patient-First Approach",
    description: "We take the time to explain every step of your treatment.",
  },
  {
    icon: Smile,
    title: "Comfortable Visits",
    description: "A calm, welcoming clinic designed to ease dental anxiety.",
  },
]

export function IntroFeatures() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-10 md:grid-cols-[42%_1fr] md:items-center">
        <div className="relative aspect-4/5 overflow-hidden rounded-3xl md:aspect-auto md:h-full">
          <Image
            src={introPhoto}
            alt="Close-up of a dental exam in progress"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
            Welcome to
            <span className="mt-1 block w-fit rounded-md bg-primary px-3 py-1 text-primary-foreground">
              {clinicInfo.name}
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            We&apos;re a family-focused dental practice combining modern
            technology with a warm, unhurried approach to care. Whether
            you&apos;re due for a routine check-up or considering a full smile
            makeover, our team will walk you through every option so you can
            make the choice that&apos;s right for you.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-xl border p-5">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="size-5" />
              </div>
              <p className="mt-3 font-medium">{feature.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
