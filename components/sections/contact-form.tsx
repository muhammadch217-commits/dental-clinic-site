"use client"

import { useActionState } from "react"
import { CheckCircle2, Loader2 } from "lucide-react"

import { submitAppointmentRequest } from "@/app/contact/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { outlinePillClass, serviceCategories } from "@/lib/site-data"

const initialState = { status: "idle", message: "" } as const

export function ContactForm() {
  // useActionState wires this form up to the `submitAppointmentRequest`
  // Server Function in app/contact/actions.ts. `pending` lets us disable
  // the submit button and show a spinner while it runs on the server.
  const [state, formAction, pending] = useActionState(
    submitAppointmentRequest,
    initialState
  )

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" placeholder="Your name" required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Your phone number"
            required
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email (optional)</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="service">Service of interest</Label>
          <Select name="service">
            <SelectTrigger id="service" className="w-full">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              {serviceCategories.map((category) => (
                <SelectItem key={category.slug} value={category.slug}>
                  {category.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Preferred date/time or notes</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="E.g. weekday mornings, or any details about your visit"
          rows={4}
        />
      </div>

      <Button
        type="submit"
        variant="outline"
        disabled={pending}
        className={`w-full sm:w-auto ${outlinePillClass}`}
      >
        {pending && <Loader2 className="animate-spin" />}
        {pending ? "Sending..." : "Request Appointment"}
      </Button>

      {state.status !== "idle" && (
        <p
          role="status"
          className={`flex items-start gap-2 text-sm ${
            state.status === "success" ? "text-emerald-600" : "text-destructive"
          }`}
        >
          {state.status === "success" && (
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          )}
          {state.message}
        </p>
      )}
    </form>
  )
}
