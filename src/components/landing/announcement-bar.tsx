"use client"

import * as React from "react"
import { Link } from "@/i18n/routing"
import { ArrowRight, MapPin, X } from "lucide-react"

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = React.useState(true)

  if (!isVisible) return null

  return (
    <div className="relative isolate flex items-center justify-center gap-x-3 border-b border-border/50 bg-muted/60 px-9 py-2 text-xs font-medium text-muted-foreground transition-all">
      <Link
        href="/sign-up"
        className="group inline-flex items-center gap-2 text-center hover:text-foreground transition-colors"
      >
        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary shrink-0">
          <MapPin className="size-3" />
          Pan-India Launch
        </span>
        <span className="font-normal text-foreground/90 truncate">
          Create your verified free business listing and reach local customers
        </span>
        <ArrowRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
      </Link>
      <button
        type="button"
        onClick={() => setIsVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Dismiss announcement"
      >
        <X className="size-3.5" />
      </button>
    </div>
  )
}
