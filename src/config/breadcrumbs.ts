import {
  LayoutDashboard,
  Settings,
  Bell,
  HelpCircle,
  ShieldCheck,
  Bug,
  UserCog,
  BookOpen,
  Receipt,
  Truck,
  CreditCard,
  Star,
  BarChart3,
  Palette,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

export interface RouteConfig {
  titleKey?: string
  defaultTitle: string
  href?: string
  icon?: LucideIcon
  disabled?: boolean
}

/**
 * Route segment mapping for auto breadcrumb generation.
 */
export const routeConfigMap: Record<string, RouteConfig> = {
  dashboard: {
    titleKey: "dashboard",
    defaultTitle: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  reviews: {
    titleKey: "reviews",
    defaultTitle: "Reviews",
    href: "/dashboard/reviews",
    icon: Star,
  },
  reports: {
    titleKey: "reports",
    defaultTitle: "Reports",
    href: "/dashboard/reports",
    icon: BarChart3,
  },
  settings: {
    titleKey: "settings",
    defaultTitle: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  profile: {
    titleKey: "profile",
    defaultTitle: "Profile",
    href: "/dashboard/settings/profile",
    icon: UserCog,
  },
  billing: {
    titleKey: "billing",
    defaultTitle: "Billing",
    href: "/dashboard/settings/billing",
    icon: Receipt,
  },
  shipping: {
    titleKey: "shipping",
    defaultTitle: "Shipping",
    href: "/dashboard/settings/shipping",
    icon: Truck,
  },
  payment: {
    titleKey: "payment",
    defaultTitle: "Payment",
    href: "/dashboard/settings/payment",
    icon: CreditCard,
  },
  overview: {
    titleKey: "overview",
    defaultTitle: "Overview",
    href: "/dashboard/settings/overview",
    icon: BookOpen,
  },
  account: {
    titleKey: "account",
    defaultTitle: "Account",
    href: "/dashboard/settings/account",
  },
  notifications: {
    titleKey: "notifications",
    defaultTitle: "Notifications",
    href: "/dashboard/notifications",
    icon: Bell,
  },
  theme: {
    titleKey: "appearance",
    defaultTitle: "Theme",
    href: "/dashboard/settings/theme",
    icon: Palette,
  },
  "help-center": {
    titleKey: "helpCenter",
    defaultTitle: "Help Center",
    href: "/dashboard/help-center",
    icon: HelpCircle,
  },
  auth: {
    titleKey: "auth",
    defaultTitle: "Auth",
    icon: ShieldCheck,
    disabled: true,
  },
  errors: {
    titleKey: "errors",
    defaultTitle: "Errors",
    icon: Bug,
    disabled: true,
  },
}
