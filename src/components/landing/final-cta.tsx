import { Link } from "@/i18n/routing"
import { ArrowRight, LayoutDashboard, Sparkles } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

export function FinalCta() {
  return (
    <section id="list-business" className="border-t border-border/50 py-16 lg:py-24">
      <div className="container mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card p-8 sm:p-12 lg:p-14 shadow-xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center blur-3xl opacity-15"
          >
            <div className="size-96 rounded-full bg-primary" />
          </div>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Sparkles className="size-3 text-primary" />
            <span>Start Growing Locally</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground text-balance">
            Put your business in front of nearby customers.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-muted-foreground text-balance leading-relaxed">
            Launch your free verified profile today or manage leads, reviews, and performance
            reports from your India Advertisement dashboard.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/sign-up"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "w-full sm:w-auto h-11 px-7 text-sm font-semibold shadow-sm gap-2",
              })}
            >
              <span>List Your Business Free</span>
              <ArrowRight className="size-4" />
            </Link>

            <Link
              href="/dashboard"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "w-full sm:w-auto h-11 px-7 text-sm font-medium gap-2 border-border hover:bg-muted",
              })}
            >
              <LayoutDashboard className="size-4 text-muted-foreground" />
              <span>Open Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
