import Link from "next/link"

import { Button } from "@/components/ui/button"
import { outlinePillClass } from "@/lib/site-data"

// Reusable closing banner dropped at the bottom of Services/About/FAQ
// pages to keep nudging visitors toward booking an appointment.
export function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex flex-col items-center gap-4 rounded-2xl border bg-muted/40 px-6 py-12 text-center sm:px-12">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Get your perfect smile
        </h2>
        <p className="max-w-md text-muted-foreground">
          Get in touch and our team will help you find an appointment time
          that works for you.
        </p>
        <Button
          size="lg"
          variant="outline"
          className={`mt-2 h-11 px-6 text-base ${outlinePillClass}`}
          nativeButton={false}
          render={<Link href="/contact">Book Appointment</Link>}
        />
      </div>
    </section>
  )
}
