"use client"

import * as React from "react"
import { Link } from "@/i18n/routing"
import { Menu, ArrowRight, Compass, LayoutDashboard } from "lucide-react"
import { siteConfig } from "@/config/site"
import { marketingNav } from "@/config/navigation"
import { Button, buttonVariants } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LocaleSwitcher } from "@/components/locale-switcher"
import { AppSheet } from "@/components/app-sheet"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/85 backdrop-blur-md transition-colors">
      <div className="container mx-auto flex h-15 max-w-7xl items-center justify-between gap-4 px-3 sm:px-6 lg:px-8">
        {/* Brand Logo & Desktop Navigation */}
        <div className="flex items-center gap-6 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-bold tracking-tight text-foreground group shrink-0"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
              <Compass className="size-4.5" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-heading text-base sm:text-lg font-semibold tracking-tight">
                {siteConfig.name}
              </span>
              <span className="hidden sm:inline text-[10px] font-medium text-muted-foreground tracking-wide">
                Business Discovery & Local Ads
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 pl-2" aria-label="Main Navigation">
            {marketingNav.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:bg-muted/60 rounded-md whitespace-nowrap"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right CTA Actions (Desktop) */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <LocaleSwitcher />
          <ThemeToggle />

          <Link
            href="/sign-in"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Sign In
          </Link>

          <Link
            href="/dashboard"
            className={buttonVariants({ variant: "outline", size: "sm", className: "gap-1.5" })}
          >
            <LayoutDashboard className="size-3.5" />
            <span>Dashboard</span>
          </Link>

          <Link
            href="/sign-up"
            className={buttonVariants({ variant: "default", size: "sm", className: "gap-1.5" })}
          >
            <span>List Free</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0 md:hidden">
          <LocaleSwitcher />
          <ThemeToggle />

          <AppSheet
            open={isOpen}
            onOpenChange={setIsOpen}
            side="right"
            size="sm"
            className="w-[82vw]"
            trigger={
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Toggle navigation menu"
              >
                <Menu className="size-5" />
              </Button>
            }
            header={
              <AppSheet.Header>
                <AppSheet.Title className="flex items-center gap-2.5">
                  <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <Compass className="size-4" />
                  </span>
                  <span className="font-heading text-base font-semibold">
                    {siteConfig.name}
                  </span>
                </AppSheet.Title>
              </AppSheet.Header>
            }
            footer={
              <div className="flex flex-col gap-2.5 w-full">
                <AppSheet.Close
                  render={
                    <Link
                      href="/sign-up"
                      onClick={() => setIsOpen(false)}
                      className={buttonVariants({
                        variant: "default",
                        size: "default",
                        className: "w-full justify-center gap-2",
                      })}
                    />
                  }
                >
                  <span>List Your Business Free</span>
                  <ArrowRight className="size-4" />
                </AppSheet.Close>

                <AppSheet.Close
                  render={
                    <Link
                      href="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className={buttonVariants({
                        variant: "outline",
                        size: "default",
                        className: "w-full justify-center gap-2",
                      })}
                    />
                  }
                >
                  <LayoutDashboard className="size-4" />
                  <span>Open Dashboard</span>
                </AppSheet.Close>

                <AppSheet.Close
                  render={
                    <Link
                      href="/sign-in"
                      onClick={() => setIsOpen(false)}
                      className={buttonVariants({
                        variant: "ghost",
                        size: "default",
                        className: "w-full justify-center",
                      })}
                    />
                  }
                >
                  Sign In
                </AppSheet.Close>
              </div>
            }
          >
            <div className="flex flex-col gap-1.5">
              {marketingNav.map((item) => (
                <AppSheet.Close
                  key={item.title}
                  render={
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center rounded-md px-2 py-2.5 text-base font-medium text-foreground hover:bg-muted/60 hover:text-primary transition-colors"
                    />
                  }
                >
                  {item.title}
                </AppSheet.Close>
              ))}
            </div>
          </AppSheet>
        </div>
      </div>
    </header>
  )
}
