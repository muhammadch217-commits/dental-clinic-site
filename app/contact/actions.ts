"use server"

export type AppointmentFormState = {
  status: "idle" | "success" | "error"
  message: string
}

// This is a Server Function (Next.js runs it on the server, never in the
// browser bundle). It's wired up to the form via `useActionState` in
// contact-form.tsx.
//
// TODO before launch: replace the simulated delay/log below with a real
// integration — e.g. send an email (Resend/SendGrid), save to a database,
// or forward the request to the clinic's booking software.
export async function submitAppointmentRequest(
  _prevState: AppointmentFormState,
  formData: FormData
): Promise<AppointmentFormState> {
  const name = formData.get("name")?.toString().trim() ?? ""
  const email = formData.get("email")?.toString().trim() ?? ""
  const phone = formData.get("phone")?.toString().trim() ?? ""

  if (!name || !phone) {
    return {
      status: "error",
      message: "Please fill in your name and phone number.",
    }
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: "error",
      message: "Please enter a valid email address, or leave it blank.",
    }
  }

  console.log("New appointment request:", Object.fromEntries(formData))

  return {
    status: "success",
    message:
      "Thanks! Your appointment request has been sent. Our front desk will contact you shortly to confirm a time.",
  }
}
