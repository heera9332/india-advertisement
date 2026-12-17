import { ShieldCheck, Smartphone, SlidersHorizontal } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { organicRankingWeights } from "@/config/landing"

export function TrustAndPwa() {
  return (
    <section
      id="trust"
      className="border-t border-border/50 bg-muted/20 py-16 lg:py-20"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
          {/* Organic Ranking Transparency */}
          <Card className="border-border/70">
            <CardHeader className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <SlidersHorizontal className="size-3.5" />
                <span>Fair Organic Discovery</span>
              </div>
              <CardTitle className="font-heading text-xl font-bold">
                Relevance-based organic ranking
              </CardTitle>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Paid subscriptions never manipulate organic search order. Customers see the best
                local match based on five transparent signals.
              </p>
            </CardHeader>

            <CardContent className="space-y-4">
              {organicRankingWeights.map((item) => (
                <div key={item.factor} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-semibold text-foreground">{item.factor}</span>
                      <span className="ml-2 text-muted-foreground hidden sm:inline">
                        — {item.detail}
                      </span>
                    </div>
                    <span className="font-mono font-semibold text-foreground">
                      {item.weight}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${item.weight * 2.2}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Verification & PWA Standards */}
          <div className="grid grid-cols-1 gap-5">
            <Card className="border-border/70">
              <CardHeader className="space-y-2 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <ShieldCheck className="size-4.5" />
                  </span>
                  <CardTitle className="font-heading text-base font-bold">
                    Document-Reviewed Business Verification
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Phone OTP confirms number control—not business legitimacy. Verification status is
                kept strictly separate from publication status and reviewed with private document
                storage and full audit logs.
              </CardContent>
            </Card>

            <Card className="border-border/70">
              <CardHeader className="space-y-2 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Smartphone className="size-4.5" />
                  </span>
                  <CardTitle className="font-heading text-base font-bold">
                    Responsive Web + Installable PWA
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Built mobile-first for Android and desktop: fast local search, one-tap Call &amp;
                WhatsApp actions, directions, push notifications, and cached visited profiles on
                intermittent connections.
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
