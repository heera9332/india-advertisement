"use client"

import * as React from "react"
import {
  Search,
  MapPin,
  BadgeCheck,
  Star,
  Clock,
  Phone,
  MessageSquare,
  Send,
  RotateCcw,
  Wrench,
  Stethoscope,
  Smartphone,
  UtensilsCrossed,
  GraduationCap,
  Car,
  Scale,
  Sparkles,
  CheckCircle2,
  Building2,
} from "lucide-react"
import { Link } from "@/i18n/routing"
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { AppDialog } from "@/components/app-dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  landingCategories,
  featuredBusinesses,
  landingStats,
  type LandingBusiness,
  type LandingCategory,
} from "@/config/landing"
import { ALL_INDIA_CITIES } from "@/data/india-locations"
import { cn } from "@/lib/utils"

const categoryIcons: Record<LandingCategory["iconName"], React.ElementType> = {
  Wrench,
  Stethoscope,
  Smartphone,
  UtensilsCrossed,
  GraduationCap,
  Car,
  Scale,
  Sparkles,
}

const CITY_OPTIONS = ["All Cities", ...ALL_INDIA_CITIES] as const

const FEATURED_CITY_PILLS = [
  "All Cities",
  "Sagar",
  "Bhopal",
  "Bengaluru",
  "Mumbai",
  "Jaipur",
  "Lucknow",
] as const

const QUICK_SEARCHES = [
  { label: "Electronics", query: "Electronics" },
  { label: "Clinics", query: "Diagnostic" },
  { label: "GST & Tax", query: "GST" },
  { label: "Plumbing", query: "Plumbing" },
  { label: "Sagar 470001", query: "470001" },
] as const

export function DiscoveryExperience() {
  const [query, setQuery] = React.useState("")
  const [selectedCity, setSelectedCity] = React.useState<string>("All Cities")
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all")
  const [revealedPhones, setRevealedPhones] = React.useState<Record<string, boolean>>({})
  const [enquiryTarget, setEnquiryTarget] = React.useState<LandingBusiness | null>(null)
  const [enquiryName, setEnquiryName] = React.useState("")
  const [enquiryPhone, setEnquiryPhone] = React.useState("")
  const [enquiryMessage, setEnquiryMessage] = React.useState("")
  const [enquirySubmitted, setEnquirySubmitted] = React.useState(false)

  const filteredBusinesses = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return featuredBusinesses.filter((business) => {
      const matchesCity =
        selectedCity === "All Cities" ||
        business.city.toLowerCase() === selectedCity.toLowerCase()

      const matchesCategory =
        selectedCategory === "all" || business.categoryId === selectedCategory

      const matchesQuery =
        normalizedQuery.length === 0 ||
        business.name.toLowerCase().includes(normalizedQuery) ||
        business.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        business.locality.toLowerCase().includes(normalizedQuery) ||
        business.city.toLowerCase().includes(normalizedQuery) ||
        business.pincode.includes(normalizedQuery) ||
        business.services.some((s) => s.toLowerCase().includes(normalizedQuery))

      return matchesCity && matchesCategory && matchesQuery
    })
  }, [query, selectedCity, selectedCategory])

  const hasActiveFilters =
    query.trim().length > 0 || selectedCity !== "All Cities" || selectedCategory !== "all"

  const resetFilters = () => {
    setQuery("")
    setSelectedCity("All Cities")
    setSelectedCategory("all")
  }

  const scrollToDirectory = () => {
    const el = document.getElementById("businesses")
    el?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    scrollToDirectory()
  }

  const handleOpenEnquiry = (business: LandingBusiness) => {
    setEnquiryTarget(business)
    setEnquirySubmitted(false)
    setEnquiryMessage(`Hi, I found ${business.name} on India Advertisement and would like to know more about your services.`)
  }

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setEnquirySubmitted(true)
  }

  const togglePhoneReveal = (id: string) => {
    setRevealedPhones((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <>
      {/* Hero & Search Discovery */}
      <section className="relative overflow-hidden border-b border-border/50 pt-12 pb-14 sm:pt-16 sm:pb-18 lg:pt-20 lg:pb-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 transform-gpu overflow-hidden blur-3xl"
        >
          <div className="relative left-[calc(50%-14rem)] aspect-[1155/678] w-[36rem] -translate-x-1/2 rotate-[28deg] bg-gradient-to-tr from-primary/12 to-muted opacity-50 sm:left-[calc(50%-24rem)] sm:w-[54rem]" />
        </div>

        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="outline"
              className="mb-5 rounded-full border-border/80 bg-background/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground shadow-xs"
            >
              <BadgeCheck className="size-3.5 text-primary" />
              India&apos;s National Business Discovery &amp; Local Ad Platform
            </Badge>

            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance leading-[1.1]">
              Discover trusted local businesses across India.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base lg:text-lg text-muted-foreground text-balance leading-relaxed">
              Search verified shops, clinics, and service providers by city, locality, or PIN
              code—while helping local businesses grow through clearly labelled advertising.
            </p>
          </div>

          {/* Search Bar Card */}
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto mt-8 max-w-4xl rounded-2xl border border-border/80 bg-card p-2.5 sm:p-3 shadow-lg"
            role="search"
            aria-label="Search local businesses across India"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative sm:w-48 shrink-0">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
                <label htmlFor="hero-city-select" className="sr-only">
                  Select city
                </label>
                <Select
                  value={selectedCity}
                  onValueChange={(value) => {
                    if (value) setSelectedCity(value)
                  }}
                >
                  <SelectTrigger
                    id="hero-city-select"
                    aria-label="Select city"
                    className="w-full rounded-xl bg-background pl-9 text-sm font-medium data-[size=default]:h-11"
                  >
                    <SelectValue placeholder="All Cities" />
                  </SelectTrigger>
                  <SelectContent>
                    {CITY_OPTIONS.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <label htmlFor="hero-search-input" className="sr-only">
                  Search businesses, categories, or PIN code
                </label>
                <Input
                  id="hero-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search electricians, clinics, electronics, locality or PIN code..."
                  className="h-11 rounded-xl pl-10 text-sm"
                />
              </div>

              <Button type="submit" size="lg" className="h-11 rounded-xl px-6 text-sm font-semibold shrink-0 gap-2">
                <Search className="size-4" />
                <span>Search</span>
              </Button>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-medium text-foreground/80">Popular:</span>
                {QUICK_SEARCHES.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setQuery(item.query)
                      scrollToDirectory()
                    }}
                    className="rounded-full border border-border/70 bg-muted/40 px-2.5 py-0.5 text-[11px] font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <Link
                href="/sign-up"
                className="font-medium text-primary hover:underline underline-offset-4"
              >
                Own a business? List for free →
              </Link>
            </div>
          </form>

          {/* Trust & Platform Metrics */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {landingStats.map((stat) => (
              <div
                key={stat.value}
                className="rounded-xl border border-border/60 bg-card/70 px-4 py-3 text-center"
              >
                <div className="font-heading text-base sm:text-lg font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[11px] text-muted-foreground leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section id="categories" className="py-16 lg:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Browse Categories
              </p>
              <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Every local need, organized clearly
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground max-w-2xl">
                Select a category to filter verified businesses and active local listings below.
              </p>
            </div>
            {selectedCategory !== "all" && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedCategory("all")}
                className="self-start sm:self-auto gap-1.5"
              >
                <RotateCcw className="size-3.5" />
                Show All Categories
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {landingCategories.map((category) => {
              const Icon = categoryIcons[category.iconName]
              const isSelected = selectedCategory === category.id

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(isSelected ? "all" : category.id)
                    scrollToDirectory()
                  }}
                  aria-pressed={isSelected}
                  className={cn(
                    "group flex flex-col items-start rounded-xl border bg-card p-5 text-left transition-all hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "border-primary ring-1 ring-primary/30 bg-primary/[0.03]"
                      : "border-border/70"
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={cn(
                        "flex size-10 items-center justify-center rounded-lg border transition-colors",
                        isSelected
                          ? "border-primary/30 bg-primary text-primary-foreground"
                          : "border-border/70 bg-muted/60 text-foreground group-hover:bg-primary/10 group-hover:text-primary"
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="text-[11px] font-mono font-medium text-muted-foreground">
                      {category.listingCount}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-sm font-semibold text-foreground">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Directory Preview: Sponsored + Organic Listings */}
      <section
        id="businesses"
        className="border-t border-border/50 bg-muted/20 py-16 lg:py-20"
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <Building2 className="size-3.5" />
                <span>Live Directory Preview</span>
              </div>
              <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Verified businesses &amp; transparent placements
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground max-w-2xl">
                Sponsored advertisements are always visibly badged. Organic ranking stays
                strictly independent of paid plans.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FEATURED_CITY_PILLS.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                    selectedCity === city
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/70 bg-background text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  )}
                >
                  {city}
                </button>
              ))}
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={resetFilters} className="h-7 gap-1 text-xs">
                  <RotateCcw className="size-3" />
                  Reset
                </Button>
              )}
            </div>
          </div>

          {filteredBusinesses.length === 0 ? (
            <Card className="border-dashed py-12 text-center">
              <CardContent className="space-y-3">
                <p className="font-heading text-base font-semibold text-foreground">
                  No matching businesses in this preview filter
                </p>
                <p className="text-xs text-muted-foreground max-w-md mx-auto">
                  Try clearing your search query or switching back to all cities and categories.
                </p>
                <Button variant="outline" size="sm" onClick={resetFilters}>
                  Reset All Filters
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredBusinesses.map((business) => {
                const isPhoneVisible = Boolean(revealedPhones[business.id])

                return (
                  <Card
                    key={business.id}
                    className="flex flex-col justify-between border-border/70 transition-shadow hover:shadow-md"
                  >
                    <CardHeader className="space-y-3 pb-3">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {business.isSponsored && (
                            <Badge
                              variant="secondary"
                              className="bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30 text-[10px] font-semibold uppercase tracking-wide"
                            >
                              Sponsored
                            </Badge>
                          )}
                          {business.isVerified && (
                            <Badge
                              variant="outline"
                              className="gap-1 border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold"
                            >
                              <BadgeCheck className="size-3" />
                              Verified
                            </Badge>
                          )}
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-xs font-semibold text-foreground">
                          <Star className="size-3.5 fill-amber-500 text-amber-500" />
                          <span>{business.rating.toFixed(1)}</span>
                          <span className="text-muted-foreground font-normal">
                            ({business.reviewCount})
                          </span>
                        </span>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-primary">
                          {business.categoryLabel}
                        </p>
                        <CardTitle className="mt-0.5 font-heading text-base font-bold leading-snug">
                          {business.name}
                        </CardTitle>
                      </div>
                    </CardHeader>

                    <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-0">
                      <div className="space-y-3">
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {business.description}
                        </p>

                        <div className="space-y-1.5 text-xs text-muted-foreground">
                          <div className="flex items-start gap-1.5">
                            <MapPin className="mt-0.5 size-3.5 shrink-0 text-foreground/70" />
                            <span>
                              {business.locality}, {business.city}, {business.state} —{" "}
                              <span className="font-mono text-foreground">{business.pincode}</span>
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="size-3.5 shrink-0 text-foreground/70" />
                            <span
                              className={cn(
                                "font-medium",
                                business.isOpenNow
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : "text-muted-foreground"
                              )}
                            >
                              {business.hoursLabel}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {business.services.map((service) => (
                            <span
                              key={service}
                              className="rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 text-[11px] text-foreground/85"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 border-t border-border/60 pt-3">
                        <Button
                          size="sm"
                          className="flex-1 gap-1.5 text-xs"
                          onClick={() => handleOpenEnquiry(business)}
                        >
                          <Send className="size-3.5" />
                          <span>Enquire</span>
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1.5 text-xs font-mono"
                          onClick={() => togglePhoneReveal(business.id)}
                          aria-label={`Reveal phone number for ${business.name}`}
                        >
                          <Phone className="size-3.5" />
                          <span>{isPhoneVisible ? "+91 98260 41200" : "Call"}</span>
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleOpenEnquiry(business)}
                          aria-label={`WhatsApp enquiry for ${business.name}`}
                          title="Send WhatsApp enquiry"
                        >
                          <MessageSquare className="size-4 text-emerald-600 dark:text-emerald-400" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-border/70 bg-card px-5 py-4">
            <div className="text-xs sm:text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Are you a local business owner?</span>{" "}
              Create your verified listing in minutes and start receiving direct enquiries.
            </div>
            <Link
              href="/sign-up"
              className={buttonVariants({ variant: "default", size: "sm", className: "shrink-0" })}
            >
              Register Your Business
            </Link>
          </div>
        </div>
      </section>

      {/* Enquiry Preview Modal */}
      <AppDialog
        open={Boolean(enquiryTarget)}
        onOpenChange={(open) => {
          if (!open) setEnquiryTarget(null)
        }}
        title={enquiryTarget ? `Enquire with ${enquiryTarget.name}` : "Send Business Enquiry"}
        description={
          enquiryTarget
            ? `${enquiryTarget.locality}, ${enquiryTarget.city} (${enquiryTarget.pincode})`
            : undefined
        }
        size="md"
      >
        {enquirySubmitted ? (
          <div className="space-y-4 py-4 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading text-base font-semibold text-foreground">
                Enquiry preview captured
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
                In production, this submits to{" "}
                <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]">
                  POST /api/enquiries/create
                </code>{" "}
                and notifies the business owner in their lead pipeline.
              </p>
            </div>
            <Button size="sm" onClick={() => setEnquiryTarget(null)}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleEnquirySubmit} className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label htmlFor="enquiry-name" className="text-xs font-medium">
                Your Name
              </Label>
              <Input
                id="enquiry-name"
                required
                value={enquiryName}
                onChange={(e) => setEnquiryName(e.target.value)}
                placeholder="e.g. Rajesh Verma"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="enquiry-phone" className="text-xs font-medium">
                Phone Number
              </Label>
              <Input
                id="enquiry-phone"
                required
                type="tel"
                value={enquiryPhone}
                onChange={(e) => setEnquiryPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="enquiry-message" className="text-xs font-medium">
                Requirement
              </Label>
              <Textarea
                id="enquiry-message"
                required
                rows={3}
                value={enquiryMessage}
                onChange={(e) => setEnquiryMessage(e.target.value)}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setEnquiryTarget(null)}>
                Cancel
              </Button>
              <Button type="submit" size="sm" className="gap-1.5">
                <Send className="size-3.5" />
                <span>Send Enquiry</span>
              </Button>
            </div>
          </form>
        )}
      </AppDialog>
    </>
  )
}
