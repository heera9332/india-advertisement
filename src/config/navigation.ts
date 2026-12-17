export interface NavItem {
  title: string
  href: string
  disabled?: boolean
  external?: boolean
  label?: string
  description?: string
}

export interface NavSection {
  title: string
  items: NavItem[]
}

export const marketingNav: NavItem[] = [
  {
    title: "Categories",
    href: "#categories",
  },
  {
    title: "Businesses",
    href: "#businesses",
  },
  {
    title: "Cities",
    href: "#locations",
  },
  {
    title: "For Business",
    href: "#for-business",
  },
  {
    title: "Pricing",
    href: "#pricing",
  },
]

export const footerNav: NavSection[] = [
  {
    title: "Discover",
    items: [
      { title: "Categories", href: "#categories" },
      { title: "Featured Businesses", href: "#businesses" },
      { title: "Browse Cities", href: "#locations" },
      { title: "Ranking & Trust", href: "#trust" },
    ],
  },
  {
    title: "For Business",
    items: [
      { title: "List Your Business", href: "/sign-up" },
      { title: "Freemium Plans", href: "#pricing" },
      { title: "Local Advertising", href: "#for-business" },
      { title: "Business Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Platform",
    items: [
      { title: "Sign In", href: "/sign-in" },
      { title: "Reports & Analytics", href: "/dashboard/reports" },
      { title: "Reviews Moderation", href: "/dashboard/reviews" },
      { title: "Help Center", href: "/dashboard/help-center" },
    ],
  },
]
