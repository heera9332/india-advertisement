import { ChevronRight, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { featuredCities } from "@/config/landing"

const hierarchySteps = ["India", "State", "District", "City / Town", "Locality / PIN"] as const

export function LocationsSection() {
  return (
    <section id="locations" className="py-16 lg:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              National Coverage
            </p>
            <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Built for Tier-1 metros and fast-growing Indian towns
            </h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Normalized geographical hierarchy ensures accurate local discovery from district
              headquarters to neighbourhood PIN codes.
            </p>
          </div>

          <div
            aria-label="Normalized Indian location hierarchy"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-border/70 bg-muted/40 px-3.5 py-2 text-xs font-medium text-foreground"
          >
            {hierarchySteps.map((step, index) => (
              <span key={step} className="inline-flex items-center gap-1.5">
                <span className={index === hierarchySteps.length - 1 ? "text-primary font-semibold" : ""}>
                  {step}
                </span>
                {index < hierarchySteps.length - 1 && (
                  <ChevronRight className="size-3.5 text-muted-foreground" />
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCities.map((location) => (
            <Card
              key={location.city}
              className="border-border/70 transition-colors hover:border-primary/40"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="size-4" />
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-foreground">
                        {location.city}
                      </h3>
                      <p className="text-[11px] text-muted-foreground">{location.state}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-medium">
                    {location.tier}
                  </Badge>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3 text-xs">
                  <span className="text-muted-foreground">District: {location.district}</span>
                  <span className="font-mono font-semibold text-foreground">
                    {location.activeListings}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
