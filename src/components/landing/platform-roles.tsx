import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Megaphone,
  SearchCheck,
  UserCheck,
} from "lucide-react"
import { Link } from "@/i18n/routing"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { platformRoles } from "@/config/landing"

const roleIcons: Record<string, React.ElementType> = {
  customer: SearchCheck,
  "business-owner": BriefcaseBusiness,
  advertiser: Megaphone,
  "sales-agent": UserCheck,
}

export function PlatformRoles() {
  return (
    <section
      id="for-business"
      className="border-t border-border/50 bg-muted/20 py-16 lg:py-20"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Role-Based Architecture
          </p>
          <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Designed for every participant in local commerce
          </h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            One unified platform powering customer discovery, business lead management,
            advertising campaigns, and verification operations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {platformRoles.map((item) => {
            const Icon = roleIcons[item.id] ?? BriefcaseBusiness

            return (
              <Card
                key={item.id}
                className="flex flex-col justify-between border-border/70 bg-card"
              >
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <Badge variant="secondary" className="text-[11px] font-medium">
                      {item.role}
                    </Badge>
                  </div>
                  <CardTitle className="font-heading text-base font-bold leading-snug">
                    {item.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between gap-5 pt-0">
                  <div className="space-y-4">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                    <ul className="space-y-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs text-foreground/90"
                        >
                          <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={item.ctaHref}
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className: "w-full justify-between text-xs",
                    })}
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
