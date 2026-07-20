import { AlignVerticalJustifyCenter, Shield, Sparkles, Wrench } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { ServiceCategory } from "@/lib/site-data"

// Maps the plain-string `icon` field in site-data.ts to an actual
// lucide-react icon component, so the data file doesn't need to
// import React components directly.
const iconMap = {
  shield: Shield,
  sparkles: Sparkles,
  wrench: Wrench,
  align: AlignVerticalJustifyCenter,
}

export function ServiceCategoryCard({ category }: { category: ServiceCategory }) {
  const Icon = iconMap[category.icon]

  return (
    <Card id={category.slug} className="scroll-mt-24">
      <CardHeader>
        <div className="mb-2 flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-5.5" />
        </div>
        <CardTitle className="text-xl">{category.title}</CardTitle>
        <CardDescription>{category.summary}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2">
        {category.items.map((item) => (
          <div key={item.title} className="rounded-lg border bg-background p-4">
            <p className="font-medium">{item.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {item.description}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
