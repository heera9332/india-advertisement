import { Check, Info } from "lucide-react"
import { Link } from "@/i18n/routing"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { freemiumPlans } from "@/config/landing"
import { cn } from "@/lib/utils"

export function PricingSection() {
  return (
    <section id="pricing" className="py-16 lg:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Freemium Plans
          </p>
          <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Start free. Scale visibility as you grow.
          </h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            Every business begins with a free verified profile. Upgrade account capacity or launch
            separate sponsored ad campaigns whenever you need extra reach.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {freemiumPlans.map((plan) => (
            <Card
              key={plan.id}
              className={cn(
                "flex flex-col justify-between",
                plan.popular
                  ? "border-primary shadow-md ring-1 ring-primary/20"
                  : "border-border/70"
              )}
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-heading text-base font-bold">
                    {plan.name}
                  </CardTitle>
                  {plan.popular && (
                    <Badge className="text-[10px] font-semibold">Most Popular</Badge>
                  )}
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-heading text-3xl font-extrabold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-xs text-muted-foreground">{plan.billingCycle}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between gap-6 pt-0">
                <ul className="space-y-2.5 border-t border-border/60 pt-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs text-foreground/90"
                    >
                      <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.ctaHref}
                  className={buttonVariants({
                    variant: plan.popular ? "default" : "outline",
                    size: "sm",
                    className: "w-full justify-center text-xs font-semibold",
                  })}
                >
                  {plan.ctaLabel}
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-border/70 bg-muted/40 p-4 text-xs text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" />
          <p className="leading-relaxed">
            <strong className="text-foreground">Subscriptions and Advertising are separate:</strong>{" "}
            Account plans unlock photos, services, offers, and analytics. Sponsored homepage,
            category, search, and city placements are booked as dedicated ad campaigns with
            verified Razorpay webhook activation.
          </p>
        </div>
      </div>
    </section>
  )
}
