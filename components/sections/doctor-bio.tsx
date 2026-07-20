import { GraduationCap } from "lucide-react"

import { ImagePlaceholder } from "@/components/image-placeholder"
import { SocialIcons } from "@/components/social-icons"
import { Card, CardContent } from "@/components/ui/card"
import type { Doctor } from "@/lib/site-data"

export function DoctorBio({ doctor }: { doctor: Doctor }) {
  return (
    <Card className="overflow-hidden">
      {/* Large photo tile (matching the design spec's doctor cards)
          instead of a small avatar — swap for a real headshot when
          the clinic provides one. */}
      <ImagePlaceholder
        caption={`Photo needed: ${doctor.name}`}
        className="h-64 bg-accent"
      />

      <CardContent>
        <p className="text-lg font-semibold">{doctor.name}</p>
        <p className="text-sm font-bold text-primary">{doctor.role}</p>
        <p className="mt-3 text-sm text-muted-foreground">{doctor.bio}</p>

        <ul className="mt-4 space-y-1.5">
          {doctor.qualifications.map((qualification) => (
            <li
              key={qualification}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <GraduationCap className="mt-0.5 size-4 shrink-0 text-primary" />
              {qualification}
            </li>
          ))}
        </ul>

        <SocialIcons links={doctor.socials} className="mt-4 flex items-center gap-3" />
      </CardContent>
    </Card>
  )
}
