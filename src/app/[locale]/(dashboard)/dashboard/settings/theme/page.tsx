import type { Metadata } from "next"
import { GlobalThemeSettings } from "@/features/settings/components/global-theme-settings"

export const metadata: Metadata = {
  title: "Theme Settings",
  description: "Configure and save global theme, color palette, typography, and layout settings.",
}

export default function ThemeSettingsPage() {
  return <GlobalThemeSettings />
}
