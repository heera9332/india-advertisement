import config from "@payload-config"
import { getPayload } from "payload"
import {
  DEFAULT_THEME_SETTINGS,
  SIDEBAR_VARIANTS,
  THEME_COLORS,
  THEME_FONTS,
  THEME_LAYOUTS,
  THEME_RADII,
  type SidebarVariant,
  type ThemeColor,
  type ThemeFont,
  type ThemeLayout,
  type ThemeMode,
  type ThemeRadius,
  type ThemeSettings,
} from "@/config/themes"

const VALID_MODES: readonly ThemeMode[] = ["light", "dark", "system"]

export function normalizeThemeSettings(raw: unknown): ThemeSettings {
  if (!raw || typeof raw !== "object") {
    return DEFAULT_THEME_SETTINGS
  }

  const data = raw as Record<string, unknown>
  const parsedRadius =
    typeof data.radius === "number"
      ? data.radius
      : typeof data.radius === "string"
        ? Number.parseFloat(data.radius)
        : NaN

  const theme = VALID_MODES.includes(data.theme as ThemeMode)
    ? (data.theme as ThemeMode)
    : DEFAULT_THEME_SETTINGS.theme

  const color = THEME_COLORS.some((c) => c.name === data.color)
    ? (data.color as ThemeColor)
    : DEFAULT_THEME_SETTINGS.color

  const radius = THEME_RADII.some((r) => r.value === parsedRadius)
    ? (parsedRadius as ThemeRadius)
    : DEFAULT_THEME_SETTINGS.radius

  const layout = THEME_LAYOUTS.some((l) => l.value === data.layout)
    ? (data.layout as ThemeLayout)
    : DEFAULT_THEME_SETTINGS.layout

  const sidebarVariant = SIDEBAR_VARIANTS.some((s) => s.value === data.sidebarVariant)
    ? (data.sidebarVariant as SidebarVariant)
    : DEFAULT_THEME_SETTINGS.sidebarVariant

  const font = THEME_FONTS.some((f) => f.value === data.font)
    ? (data.font as ThemeFont)
    : DEFAULT_THEME_SETTINGS.font

  const displayFont = THEME_FONTS.some((f) => f.value === data.displayFont)
    ? (data.displayFont as ThemeFont)
    : DEFAULT_THEME_SETTINGS.displayFont

  return {
    theme,
    color,
    radius,
    layout,
    sidebarVariant,
    font,
    displayFont,
  }
}

export async function getGlobalThemeSettings(): Promise<ThemeSettings> {
  if (!process.env.DATABASE_URL && !process.env.DATABASE_URI) {
    return DEFAULT_THEME_SETTINGS
  }

  try {
    const payload = await getPayload({ config })
    const doc = await payload.findGlobal({
      slug: "theme-settings",
    })
    return normalizeThemeSettings(doc)
  } catch {
    return DEFAULT_THEME_SETTINGS
  }
}
