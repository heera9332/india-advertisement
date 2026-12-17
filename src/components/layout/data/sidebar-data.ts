import {
  LayoutDashboard,
  Settings,
  HelpCircle,
  GalleryVerticalEnd,
  AudioWaveform,
  UserCog,
  Wrench,
  Bell,
  BookOpen,
  Receipt,
  Truck,
  CreditCard,
  Star,
  BarChart3,
  ShieldCheck,
  Palette,
} from "lucide-react";
import { BrandSidebarIcon } from "@/components/brand-logo";
import type { SidebarData } from "../types";

export const sidebarData: SidebarData = {
  user: {
    name: "Admin User",
    email: "admin@gmail.com",
    avatar: "/avatars/01.png",
    role: "admin",
  },
  teams: [
    {
      name: "India Advertisement",
      logo: BrandSidebarIcon,
      plan: "National Directory",
    },
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
  ],
  navGroups: [
    {
      title: "General",
      titleKey: "general",
      items: [
        {
          title: "Dashboard",
          titleKey: "dashboard",
          url: "/dashboard",
          icon: LayoutDashboard,
        },
        {
          title: "Reviews",
          titleKey: "reviews",
          url: "/dashboard/reviews",
          icon: Star,
        },
        {
          title: "Reports",
          titleKey: "reports",
          url: "/dashboard/reports",
          icon: BarChart3,
        },
        {
          title: "Notifications",
          titleKey: "notifications",
          url: "/dashboard/notifications",
          icon: Bell,
        },
      ],
    },
    {
      title: "Other",
      titleKey: "other",
      items: [
        {
          title: "Settings",
          titleKey: "settings",
          icon: Settings,
          permission: "settings:read",
          items: [
            {
              title: "Profile",
              titleKey: "profile",
              url: "/dashboard/settings/profile",
              icon: UserCog,
            },
            {
              title: "Account",
              titleKey: "account",
              url: "/dashboard/settings/account",
              icon: Wrench,
            },
            {
              title: "Security & 2FA",
              titleKey: "security",
              url: "/dashboard/settings/security",
              icon: ShieldCheck,
            },
            {
              title: "Overview",
              titleKey: "overview",
              url: "/dashboard/settings/overview",
              icon: BookOpen,
            },
            {
              title: "Billing",
              titleKey: "billing",
              url: "/dashboard/settings/billing",
              icon: Receipt,
            },
            {
              title: "Shipping",
              titleKey: "shipping",
              url: "/dashboard/settings/shipping",
              icon: Truck,
            },
            {
              title: "Payment",
              titleKey: "payment",
              url: "/dashboard/settings/payment",
              icon: CreditCard,
            },
            {
              title: "Notifications",
              titleKey: "notifications",
              url: "/dashboard/settings/notifications",
              icon: Bell,
            },
            {
              title: "Theme",
              titleKey: "appearance",
              url: "/dashboard/settings/theme",
              icon: Palette,
            },
          ],
        },
        {
          title: "Help Center",
          titleKey: "helpCenter",
          url: "/dashboard/help-center",
          icon: HelpCircle,
        },
      ],
    },
  ],
};
