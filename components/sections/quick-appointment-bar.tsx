"use client"

import { useActionState } from "react"
import { Loader2 } from "lucide-react"

import { submitAppointmentRequest } from "@/app/contact/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { doctors, outlinePillClass } from "@/lib/site-data"

const initialState = { status: "idle", message: "" } as const

// Floating quick-booking bar shown right under the homepage hero,
// matching the design spec's "Book your dental visits on your terms"
// card. It reuses the same server action as the full Contact page form
// (app/contact/actions.ts) instead of duplicating validation logic.
export function QuickAppointmentBar() {
  const [state, formAction, pending] = useActionState(
    submitAppointmentRequest,
    initialState
  )

  return (
    <div className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:-mt-16">
      <form
        action={formAction}
        className="rounded-md border-l-4 border-primary bg-card p-6 shadow-xl sm:p-9"
      >
        <p className="mb-5 text-lg font-bold">
          Book your dental visits on your terms, complete the form
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Input
            name="name"
            placeholder="Your name"
            required
            className="h-11 min-w-[160px] flex-1 rounded-full px-5"
          />
          <Input
            name="email"
            type="email"
            placeholder="Your email"
            className="h-11 min-w-[160px] flex-1 rounded-full px-5"
          />
          <Input
            name="phone"
            type="tel"
            placeholder="Phone number"
            required
            className="h-11 min-w-[160px] flex-1 rounded-full px-5"
          />
          <Select name="doctor">
            <SelectTrigger className="h-11 min-w-[160px] flex-1 rounded-full px-5">
              <SelectValue placeholder="Select Doctor" />
            </SelectTrigger>
            <SelectContent>
              {doctors.map((doctor) => (
                <SelectItem key={doctor.name} value={doctor.name}>
                  {doctor.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            type="submit"
            variant="outline"
            disabled={pending}
            className={`h-11 shrink-0 px-7 text-base ${outlinePillClass}`}
          >
            {pending && <Loader2 className="animate-spin" />}
            {pending ? "Sending..." : "Make Appointment"}
          </Button>
        </div>

        {state.status !== "idle" && (
          <p
            role="status"
            className={`mt-4 text-sm ${
              state.status === "success" ? "text-emerald-600" : "text-destructive"
            }`}
          >
            {state.message}
          </p>
        )}
      </form>
    </div>
  )
}
