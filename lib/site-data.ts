// Central place for placeholder clinic content.
// Swap these values for the real client details before launch —
// every page pulls its text from here, so this is the only file
// you need to edit to rebrand the whole site.

// The design spec's CTA style: fully rounded, blue border + blue text,
// no fill. Pass alongside `variant="outline"` on <Button>.
export const outlinePillClass = "rounded-full border-primary text-primary hover:bg-primary/5"

export const clinicInfo = {
  name: "Bright Smile Dental Clinic",
  shortName: "BrightSmile",
  tagline: "Gentle, modern dental care for your whole family",
  phone: "+1 800 123 6789",
  phoneHref: "tel:+18001236789",
  whatsappNumber: "18001236789", // digits only, used to build the wa.me link
  email: "hello@brightsmiledental.example",
  address: "492 Plaza Suite 714, New York, NY 10001",
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 7:00 PM" },
    { days: "Saturday", time: "9:00 AM – 4:00 PM" },
    { days: "Sunday", time: "Closed (emergencies only)" },
  ],
  // Replace with the real embed src from Google Maps > Share > Embed a map
  mapEmbedSrc:
    "https://www.google.com/maps?q=New+York,NY&output=embed",
} as const

export const whatsappHref = `https://wa.me/${clinicInfo.whatsappNumber}`

export type SocialLink = {
  platform: "twitter" | "instagram" | "linkedin" | "facebook"
  href: string
}

// Placeholder handles — swap the hrefs for the clinic's real social
// profiles. Shown in the footer (all platforms) and on each doctor's
// card (twitter/instagram/linkedin only).
export const socialLinks: SocialLink[] = [
  { platform: "twitter", href: "#" },
  { platform: "linkedin", href: "#" },
  { platform: "facebook", href: "#" },
  { platform: "instagram", href: "#" },
]

export type ServiceItem = {
  title: string
  description: string
}

export type ServiceCategory = {
  slug: string
  title: string
  icon: "shield" | "sparkles" | "wrench" | "align"
  summary: string
  items: ServiceItem[]
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "preventive",
    title: "Preventive Care",
    icon: "shield",
    summary: "Routine care to stop problems before they start.",
    items: [
      {
        title: "Dental Check-Ups",
        description:
          "Comprehensive exams to catch cavities, gum disease, and other issues early.",
      },
      {
        title: "Professional Cleaning",
        description:
          "Removes plaque and tartar buildup that regular brushing can't reach.",
      },
      {
        title: "Fluoride Treatment",
        description:
          "Strengthens enamel and helps protect teeth against decay.",
      },
      {
        title: "Dental X-Rays",
        description:
          "Low-dose digital imaging to spot issues hidden beneath the surface.",
      },
    ],
  },
  {
    slug: "cosmetic",
    title: "Cosmetic Dentistry",
    icon: "sparkles",
    summary: "Treatments focused on a brighter, more confident smile.",
    items: [
      {
        title: "Teeth Whitening",
        description:
          "In-office and take-home whitening options for a noticeably brighter smile.",
      },
      {
        title: "Porcelain Veneers",
        description:
          "Thin custom shells that reshape and brighten teeth with a natural look.",
      },
      {
        title: "Cosmetic Bonding",
        description:
          "Repairs chips, gaps, and discoloration in a single visit.",
      },
      {
        title: "Smile Makeovers",
        description:
          "A personalized treatment plan combining multiple cosmetic services.",
      },
    ],
  },
  {
    slug: "restorative",
    title: "Restorative Dentistry",
    icon: "wrench",
    summary: "Repairing damaged or missing teeth to restore function.",
    items: [
      {
        title: "Dental Fillings",
        description:
          "Tooth-colored fillings that repair cavities while blending in naturally.",
      },
      {
        title: "Crowns & Bridges",
        description:
          "Custom restorations that protect damaged teeth or replace missing ones.",
      },
      {
        title: "Dental Implants",
        description:
          "A permanent, natural-looking replacement for one or more missing teeth.",
      },
      {
        title: "Root Canal Therapy",
        description:
          "Relieves pain and saves an infected tooth from extraction.",
      },
    ],
  },
  {
    slug: "orthodontics",
    title: "Orthodontics",
    icon: "align",
    summary: "Straightening teeth and correcting bite alignment.",
    items: [
      {
        title: "Traditional Braces",
        description:
          "Reliable, effective treatment for even the most complex alignment issues.",
      },
      {
        title: "Clear Aligners",
        description:
          "A nearly invisible way to straighten teeth without metal brackets.",
      },
      {
        title: "Retainers",
        description:
          "Keeps teeth in their new position after orthodontic treatment ends.",
      },
      {
        title: "Bite Correction",
        description:
          "Addresses overbite, underbite, and crossbite concerns.",
      },
    ],
  },
]

export type Doctor = {
  name: string
  role: string
  initials: string
  bio: string
  qualifications: string[]
  socials: SocialLink[]
}

const doctorSocials: Doctor["socials"] = [
  { platform: "twitter", href: "#" },
  { platform: "instagram", href: "#" },
  { platform: "linkedin", href: "#" },
]

export const doctors: Doctor[] = [
  {
    name: "Dr. Jane Doe",
    role: "Lead Dentist & Founder",
    initials: "JD",
    bio: "Dr. Doe founded the clinic with a simple goal: make dental visits comfortable, not something to dread. She focuses on preventive and restorative care and enjoys walking every patient through their treatment step by step.",
    qualifications: [
      "DDS, Placeholder University School of Dentistry",
      "Member, American Dental Association (placeholder)",
      "10+ years of clinical experience (placeholder)",
    ],
    socials: doctorSocials,
  },
  {
    name: "Dr. John Smith",
    role: "Cosmetic & Restorative Dentist",
    initials: "JS",
    bio: "Dr. Smith specializes in smile makeovers and restorative work, combining an eye for detail with a gentle chairside manner for patients who feel anxious about dental work.",
    qualifications: [
      "DMD, Placeholder Dental College",
      "Certified in Cosmetic Dentistry (placeholder)",
      "Fluent in English and Spanish (placeholder)",
    ],
    socials: doctorSocials,
  },
  {
    name: "Amy Nguyen",
    role: "Registered Dental Hygienist",
    initials: "AN",
    bio: "Amy leads our hygiene team, focusing on patient education so families leave every visit knowing exactly how to care for their teeth at home.",
    qualifications: [
      "RDH License (placeholder)",
      "Certified in Pediatric Hygiene (placeholder)",
    ],
    socials: doctorSocials,
  },
]

export const clinicPhotos = [
  { label: "Reception Area" },
  { label: "Treatment Room" },
  { label: "Waiting Lounge" },
  { label: "Sterilization Room" },
]

export type Faq = {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: "How do I book an appointment?",
    answer:
      "You can request an appointment through the form on our Contact page, call us directly, or message us on WhatsApp. Our front desk will confirm your appointment time within one business day.",
  },
  {
    question: "What should I do in a dental emergency?",
    answer:
      "Call our office immediately — if it's outside business hours, our voicemail includes instructions for urgent cases. For severe trauma or uncontrolled bleeding, please go to your nearest emergency room first.",
  },
  {
    question: "Do you accept dental insurance?",
    answer:
      "We work with most major dental insurance providers and will help you understand your coverage before treatment. Contact our front desk with your provider details and we'll verify your benefits ahead of your visit.",
  },
  {
    question: "Will my treatment hurt?",
    answer:
      "We use modern techniques and local anesthesia to keep procedures as comfortable as possible, and we're happy to discuss sedation options for patients who feel anxious about pain.",
  },
  {
    question: "How often should I come in for a check-up?",
    answer:
      "Most patients benefit from a check-up and cleaning every six months, though some may need more frequent visits depending on their oral health. Your dentist will recommend a schedule that fits your needs.",
  },
  {
    question: "Do you treat children?",
    answer:
      "Yes, we welcome patients of all ages and are happy to make a child's first dental visits calm and reassuring.",
  },
]
