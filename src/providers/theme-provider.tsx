"use client"

import * as React from "react"
import { useServerInsertedHTML } from "next/navigation"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { ThemeSettingsProvider } from "@/context/theme-settings-provider"
import { DEFAULT_THEME_SETTINGS, type ThemeSettings } from "@/config/themes"

if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  const originalError = console.error
  console.error = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("Encountered a script tag")) {
      return
    }
    originalError.apply(console, args)
  }
}

function buildThemeInitScript(globalTheme: ThemeSettings): string {
  const baseline = `${globalTheme.theme ?? "system"}:${globalTheme.color}:${globalTheme.radius}:${globalTheme.layout}:${globalTheme.sidebarVariant}:${globalTheme.font}:${globalTheme.displayFont}`
  return `try {
  var globalDefaults = ${JSON.stringify(globalTheme)};
  var incomingBaseline = ${JSON.stringify(baseline)};
  var previousBaseline = null;
  var settings = null;
  try {
    previousBaseline = localStorage.getItem('global_theme_baseline');
    if (previousBaseline === incomingBaseline) {
      var raw = localStorage.getItem('theme_settings');
      if (raw) settings = JSON.parse(raw);
    }
  } catch (e) {}
  var active = settings || globalDefaults;
  var mode = (active && active.theme) || localStorage.getItem('theme') || globalDefaults.theme || 'system';
  var isDark = mode === 'dark' || (mode === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  if (isDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  var color = (active && active.color) || globalDefaults.color;
  var radius = (active && active.radius !== undefined) ? active.radius : globalDefaults.radius;
  var layout = (active && active.layout) || globalDefaults.layout;
  var sidebarVariant = (active && active.sidebarVariant) || globalDefaults.sidebarVariant;
  var font = (active && active.font) || globalDefaults.font;
  var displayFont = (active && active.displayFont) || globalDefaults.displayFont;
  document.documentElement.setAttribute('data-theme', color);
  document.documentElement.setAttribute('data-layout', layout);
  document.documentElement.setAttribute('data-sidebar-variant', sidebarVariant);
  document.documentElement.setAttribute('data-font', font);
  document.documentElement.setAttribute('data-display-font', displayFont);
  document.documentElement.style.setProperty('--radius', radius + 'rem');
} catch (e) {}`
}

export function ThemeProvider({
  children,
  globalTheme = DEFAULT_THEME_SETTINGS,
  ...props
}: React.ComponentProps<typeof NextThemesProvider> & {
  globalTheme?: ThemeSettings
}) {
  useServerInsertedHTML(() => {
    return (
      <script
        key="theme-settings-init"
        dangerouslySetInnerHTML={{ __html: buildThemeInitScript(globalTheme) }}
      />
    )
  })

  return (
    <NextThemesProvider {...props}>
      <ThemeSettingsProvider globalTheme={globalTheme}>{children}</ThemeSettingsProvider>
    </NextThemesProvider>
  )
}
