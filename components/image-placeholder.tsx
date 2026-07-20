import { ImageIcon } from "lucide-react"

import { cn } from "@/lib/utils"

// No real photography has been supplied for this project yet (and the
// DentistPro design file itself only specifies placeholder captions —
// it doesn't embed real photos either). This renders a clearly-labeled
// stand-in so nobody mistakes it for a real photo, and the caption tells
// whoever adds real assets later exactly what to shoot/source.
export function ImagePlaceholder({
  caption,
  className,
  captionClassName,
}: {
  caption: string
  className?: string
  captionClassName?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 bg-muted text-muted-foreground",
        className
      )}
    >
      <ImageIcon className="size-8" strokeWidth={1.25} />
      <span className={cn("px-3 text-center text-xs", captionClassName)}>
        {caption}
      </span>
    </div>
  )
}
