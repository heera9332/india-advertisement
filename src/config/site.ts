export const siteConfig = {
  name: "India Advertisement",
  tagline: "National Business Discovery & Local Advertising Platform",
  description:
    "National business discovery and local advertising platform across India. Find verified businesses, connect with service providers, and grow with local ads.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://indiaadvertisement.in",
  links: {
    github: "https://github.com/heera9332/india-advertisement",
    docs: "#documentation",
    dashboard: "/dashboard",
    store: "/dashboard",
    download: "/dashboard",
  },
  author: {
    name: "India Advertisement",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://indiaadvertisement.in",
  },
} as const

export type SiteConfig = typeof siteConfig
