export interface LandingCategory {
  id: string
  name: string
  listingCount: string
  description: string
  iconName:
    | "Wrench"
    | "Stethoscope"
    | "Smartphone"
    | "UtensilsCrossed"
    | "GraduationCap"
    | "Car"
    | "Scale"
    | "Sparkles"
}

export interface LandingBusiness {
  id: string
  name: string
  categoryId: string
  categoryLabel: string
  locality: string
  city: string
  state: string
  pincode: string
  rating: number
  reviewCount: number
  isVerified: boolean
  isSponsored: boolean
  isOpenNow: boolean
  hoursLabel: string
  services: string[]
  description: string
}

export interface LandingLocation {
  city: string
  state: string
  district: string
  activeListings: string
  tier: string
}

export interface LandingRoleCard {
  id: string
  role: string
  title: string
  description: string
  highlights: string[]
  ctaLabel: string
  ctaHref: string
}

export interface LandingPlan {
  id: string
  name: string
  price: string
  billingCycle: string
  description: string
  popular?: boolean
  features: string[]
  ctaLabel: string
  ctaHref: string
}

export const landingStats = [
  { value: "28 States", label: "Normalized India location hierarchy" },
  { value: "100% Labelled", label: "Sponsored vs. organic separation" },
  { value: "Verified", label: "Document-checked business profiles" },
  { value: "Web + PWA", label: "Fast mobile & offline-ready access" },
] as const

export const landingCategories: LandingCategory[] = [
  {
    id: "electronics",
    name: "Electronics & Appliances",
    listingCount: "14,200+",
    description: "Authorized dealers, mobile repair, laptops & home appliances",
    iconName: "Smartphone",
  },
  {
    id: "home-services",
    name: "Home & Repair Services",
    listingCount: "22,800+",
    description: "Electricians, plumbers, AC technicians & interior contractors",
    iconName: "Wrench",
  },
  {
    id: "healthcare",
    name: "Healthcare & Clinics",
    listingCount: "18,450+",
    description: "Multi-specialty clinics, diagnostics, pharmacies & dental care",
    iconName: "Stethoscope",
  },
  {
    id: "restaurants",
    name: "Restaurants & Catering",
    listingCount: "31,600+",
    description: "Family dining, cloud kitchens, sweet marts & event caterers",
    iconName: "UtensilsCrossed",
  },
  {
    id: "education",
    name: "Education & Coaching",
    listingCount: "11,900+",
    description: "Competitive exam institutes, skill academies & tuition hubs",
    iconName: "GraduationCap",
  },
  {
    id: "automobiles",
    name: "Automobiles & Service",
    listingCount: "9,700+",
    description: "Car workshops, two-wheeler showrooms, tyres & detailing",
    iconName: "Car",
  },
  {
    id: "legal-finance",
    name: "CA, Legal & Finance",
    listingCount: "8,350+",
    description: "Chartered accountants, GST consultants, advocates & tax filing",
    iconName: "Scale",
  },
  {
    id: "events",
    name: "Weddings & Events",
    listingCount: "12,400+",
    description: "Banquet halls, decorators, photographers & sound systems",
    iconName: "Sparkles",
  },
]

export const featuredBusinesses: LandingBusiness[] = [
  {
    id: "biz-1",
    name: "Shree Ganesh Electronics & Appliances",
    categoryId: "electronics",
    categoryLabel: "Electronics & Appliances",
    locality: "Civil Lines",
    city: "Sagar",
    state: "Madhya Pradesh",
    pincode: "470001",
    rating: 4.8,
    reviewCount: 164,
    isVerified: true,
    isSponsored: true,
    isOpenNow: true,
    hoursLabel: "Open until 9:30 PM",
    services: ["Smart TVs", "Home Appliances", "Same-Day Delivery"],
    description:
      "Authorized retail showroom for LED TVs, refrigerators, washing machines, and inverter ACs with doorstep installation.",
  },
  {
    id: "biz-2",
    name: "Narmada Diagnostic & Polyclinic",
    categoryId: "healthcare",
    categoryLabel: "Healthcare & Clinics",
    locality: "MP Nagar Zone II",
    city: "Bhopal",
    state: "Madhya Pradesh",
    pincode: "462011",
    rating: 4.9,
    reviewCount: 312,
    isVerified: true,
    isSponsored: false,
    isOpenNow: true,
    hoursLabel: "Open 24 Hours",
    services: ["Pathology Lab", "Digital X-Ray", "General Physician"],
    description:
      "NABL-aligned diagnostic centre and specialist consultation clinic offering same-day digital lab reports.",
  },
  {
    id: "biz-3",
    name: "Kaveri Rapid Home Plumbing & Electricals",
    categoryId: "home-services",
    categoryLabel: "Home & Repair Services",
    locality: "Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560038",
    rating: 4.7,
    reviewCount: 228,
    isVerified: true,
    isSponsored: false,
    isOpenNow: true,
    hoursLabel: "Open until 8:00 PM",
    services: ["Wiring & MCB", "Pipe Leakage", "Solar Water Heater"],
    description:
      "Background-verified technicians for residential wiring, bathroom fittings, motor repair, and preventive maintenance.",
  },
  {
    id: "biz-4",
    name: "Mehta & Associates GST & Tax Advisory",
    categoryId: "legal-finance",
    categoryLabel: "CA, Legal & Finance",
    locality: "Andheri West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400053",
    rating: 4.9,
    reviewCount: 97,
    isVerified: true,
    isSponsored: true,
    isOpenNow: true,
    hoursLabel: "Open until 7:00 PM",
    services: ["GST Filing", "Company Incorporation", "Income Tax Audit"],
    description:
      "Dedicated compliance and advisory practice serving MSMEs, local retailers, and growing startups across Mumbai.",
  },
  {
    id: "biz-5",
    name: "Saffron Courtyard Family Kitchen",
    categoryId: "restaurants",
    categoryLabel: "Restaurants & Catering",
    locality: "C-Scheme",
    city: "Jaipur",
    state: "Rajasthan",
    pincode: "302001",
    rating: 4.6,
    reviewCount: 418,
    isVerified: true,
    isSponsored: false,
    isOpenNow: true,
    hoursLabel: "Open until 11:00 PM",
    services: ["Dine-In", "Corporate Catering", "Family Thali"],
    description:
      "Authentic North Indian and Rajasthani dining with hygienic kitchen standards and custom bulk event catering.",
  },
  {
    id: "biz-6",
    name: "Apex Career & Tech Coaching Institute",
    categoryId: "education",
    categoryLabel: "Education & Coaching",
    locality: "Gomti Nagar",
    city: "Lucknow",
    state: "Uttar Pradesh",
    pincode: "226010",
    rating: 4.8,
    reviewCount: 185,
    isVerified: true,
    isSponsored: false,
    isOpenNow: false,
    hoursLabel: "Opens 7:30 AM",
    services: ["Foundation Batches", "Mock Test Series", "Doubt Clinics"],
    description:
      "Structured classroom and hybrid mentorship programs with weekly performance analytics for state and national exams.",
  },
]

export const featuredCities: LandingLocation[] = [
  { city: "Sagar", state: "Madhya Pradesh", district: "Sagar", activeListings: "3,400+", tier: "Launch Hub" },
  { city: "Bhopal", state: "Madhya Pradesh", district: "Bhopal", activeListings: "12,800+", tier: "State Capital" },
  { city: "Indore", state: "Madhya Pradesh", district: "Indore", activeListings: "18,200+", tier: "Commercial Hub" },
  { city: "Mumbai", state: "Maharashtra", district: "Mumbai Suburban", activeListings: "64,500+", tier: "Metro" },
  { city: "Delhi NCR", state: "Delhi", district: "New Delhi", activeListings: "72,100+", tier: "Metro" },
  { city: "Bengaluru", state: "Karnataka", district: "Bengaluru Urban", activeListings: "53,900+", tier: "Metro" },
  { city: "Jaipur", state: "Rajasthan", district: "Jaipur", activeListings: "21,400+", tier: "Tier-2 Hub" },
  { city: "Lucknow", state: "Uttar Pradesh", district: "Lucknow", activeListings: "19,700+", tier: "State Capital" },
]

export const platformRoles: LandingRoleCard[] = [
  {
    id: "customer",
    role: "Customers",
    title: "Find trusted local pros faster",
    description:
      "Search by category, locality, or PIN code with transparent organic rankings and moderated customer reviews.",
    highlights: [
      "Phone, WhatsApp & directions in one tap",
      "Verified badges separate from paid ads",
      "Save favorites & track submitted enquiries",
    ],
    ctaLabel: "Browse Listings",
    ctaHref: "#businesses",
  },
  {
    id: "business-owner",
    role: "Business Owners",
    title: "Turn local searches into leads",
    description:
      "Manage multi-branch profiles, opening hours, service catalogs, and enquiry follow-ups from one dashboard.",
    highlights: [
      "Free listing with services, photos & offers",
      "Track profile views, clicks & conversions",
      "Authorized team managers per business",
    ],
    ctaLabel: "List Free",
    ctaHref: "/sign-up",
  },
  {
    id: "advertiser",
    role: "Local Advertisers",
    title: "Targeted visibility across placements",
    description:
      "Promote campaigns on homepage, category, search, and city pages—clearly labelled as Sponsored.",
    highlights: [
      "Dedicated placements separate from organic SEO",
      "Real-time ad impressions & click tracking",
      "Verified Razorpay billing & GST invoices",
    ],
    ctaLabel: "Explore Plans",
    ctaHref: "#pricing",
  },
  {
    id: "sales-agent",
    role: "Sales Agents & Ops",
    title: "Onboard & verify with accountability",
    description:
      "Assigned territory workflows, document verification queues, moderation controls, and full audit trails.",
    highlights: [
      "Scoped access to assigned business accounts",
      "Document verification separate from OTP",
      "Role-based server-enforced permissions",
    ],
    ctaLabel: "Open Dashboard",
    ctaHref: "/dashboard",
  },
]

export const freemiumPlans: LandingPlan[] = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    billingCycle: "Forever free",
    description: "Essential verified presence for local shops and service professionals.",
    features: [
      "Verified business profile",
      "Up to 3 gallery photos",
      "Up to 3 listed services",
      "1 active local offer",
      "Basic enquiry & click metrics",
    ],
    ctaLabel: "Start Free Listing",
    ctaHref: "/sign-up",
  },
  {
    id: "starter",
    name: "Starter",
    price: "₹499",
    billingCycle: "per month",
    description: "Expanded catalog and media capacity for growing neighbourhood businesses.",
    features: [
      "Everything in Free",
      "Up to 10 gallery photos",
      "Up to 10 listed services",
      "3 active local offers",
      "Lead status tracking workflow",
    ],
    ctaLabel: "Choose Starter",
    ctaHref: "/sign-up",
  },
  {
    id: "growth",
    name: "Growth",
    price: "₹1,299",
    billingCycle: "per month",
    popular: true,
    description: "Advanced insights and multi-branch tools for high-intent local categories.",
    features: [
      "Everything in Starter",
      "Up to 25 gallery photos & services",
      "10 active offers & branch hours",
      "Advanced conversion analytics",
      "Limited featured placement eligibility",
    ],
    ctaLabel: "Get Growth",
    ctaHref: "/sign-up",
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹2,999",
    billingCycle: "per month",
    description: "Full-scale catalog, priority support, and multi-location operational reach.",
    features: [
      "Everything in Growth",
      "Up to 50 gallery photos",
      "Unlimited services & local offers",
      "Advanced analytics & GST invoicing",
      "Priority featured placement eligibility",
    ],
    ctaLabel: "Go Premium",
    ctaHref: "/sign-up",
  },
]

export const organicRankingWeights = [
  { factor: "Search Relevance", weight: 35, detail: "Title, category, and service match" },
  { factor: "Location Proximity", weight: 25, detail: "Locality, city & PIN code distance" },
  { factor: "Verification", weight: 15, detail: "Document-reviewed legitimacy" },
  { factor: "Rating & Reviews", weight: 15, detail: "Moderated customer feedback" },
  { factor: "Profile Completeness", weight: 10, detail: "Hours, photos, and contact info" },
] as const
