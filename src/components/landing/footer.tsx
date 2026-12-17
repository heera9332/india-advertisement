import { Link } from "@/i18n/routing"
import { Compass, ShieldCheck } from "lucide-react"
import { siteConfig } from "@/config/site"
import { footerNav } from "@/config/navigation"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background text-muted-foreground transition-colors">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <Link
              href="/"
              className="flex items-center gap-2.5 font-bold tracking-tight text-foreground"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Compass className="size-4" />
              </span>
              <span className="font-heading text-lg font-semibold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="max-w-sm text-xs text-muted-foreground leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-[11px] font-medium text-foreground">
              <ShieldCheck className="size-3.5 text-primary" />
              <span>Verified Directory • Clearly Labelled Sponsored Ads</span>
            </div>
          </div>

          {/* Navigation Links Columns */}
          {footerNav.map((section) => (
            <div key={section.title} className="space-y-3">
              <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-foreground">
                {section.title}
              </h4>
              <ul className="space-y-2 text-xs">
                {section.items.map((item) => (
                  <li key={item.title}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-foreground transition-colors"
                      >
                        {item.title}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="hover:text-foreground transition-colors"
                      >
                        {item.title}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px]">
            <span>English &amp; हिन्दी</span>
            <span>•</span>
            <span>Web + PWA</span>
            <span>•</span>
            <span>Razorpay Ready</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
