"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import {
  DEFAULT_THEME_SETTINGS,
  THEME_COLORS,
  THEME_RADII,
  THEME_LAYOUTS,
  SIDEBAR_VARIANTS,
  THEME_FONTS,
  type ThemeColor,
  type ThemeLayout,
  type ThemeRadius,
  type SidebarVariant,
  type ThemeFont,
  type ThemeSettings,
  type ThemeMode,
} from "@/config/themes"

interface ThemeSettingsContextType {
  theme: string | undefined
  setTheme: (theme: string) => void
  themeColor: ThemeColor
  setThemeColor: (color: ThemeColor) => void
  radius: ThemeRadius
  setRadius: (radius: ThemeRadius) => void
  layout: ThemeLayout
  setLayout: (layout: ThemeLayout) => void
  sidebarVariant: SidebarVariant
  setSidebarVariant: (variant: SidebarVariant) => void
  font: ThemeFont
  setFont: (font: ThemeFont) => void
  displayFont: ThemeFont
  setDisplayFont: (font: ThemeFont) => void
  globalTheme: ThemeSettings
  applyThemeSettings: (settings: ThemeSettings) => void
  syncSavedGlobalTheme: (settings: ThemeSettings) => void
  resetThemeSettings: () => void
  isMounted: boolean
}

const THEME_SETTINGS_STORAGE_KEY = "theme_settings"
const GLOBAL_THEME_BASELINE_KEY = "global_theme_baseline"

type Listener = () => void

function serializeThemeSettings(settings: ThemeSettings): string {
  return `${settings.theme ?? "system"}:${settings.color}:${settings.radius}:${settings.layout}:${settings.sidebarVariant}:${settings.font}:${settings.displayFont}`
}

class ThemeStore {
  theme: ThemeMode = DEFAULT_THEME_SETTINGS.theme ?? "system"
  color: ThemeColor = DEFAULT_THEME_SETTINGS.color
  radius: ThemeRadius = DEFAULT_THEME_SETTINGS.radius
  layout: ThemeLayout = DEFAULT_THEME_SETTINGS.layout
  sidebarVariant: SidebarVariant = DEFAULT_THEME_SETTINGS.sidebarVariant
  font: ThemeFont = DEFAULT_THEME_SETTINGS.font
  displayFont: ThemeFont = DEFAULT_THEME_SETTINGS.displayFont
  globalDefaults: ThemeSettings = DEFAULT_THEME_SETTINGS

  private listeners: Set<Listener> = new Set()
  private initialized = false
  private observer: MutationObserver | null = null
  private isApplying = false
  private mediaQueryList: MediaQueryList | null = null

  private save() {
    try {
      const settings: ThemeSettings = {
        theme: this.theme,
        color: this.color,
        radius: this.radius,
        layout: this.layout,
        sidebarVariant: this.sidebarVariant,
        font: this.font,
        displayFont: this.displayFont,
      }
      localStorage.setItem(THEME_SETTINGS_STORAGE_KEY, JSON.stringify(settings))
      try {
        localStorage.setItem("theme", this.theme)
      } catch {
        // Ignore
      }
    } catch {
      // Ignore
    }
  }

  private applyValues(settings: ThemeSettings) {
    this.theme = settings.theme ?? "system"
    this.color = settings.color
    this.radius = settings.radius
    this.layout = settings.layout
    this.sidebarVariant = settings.sidebarVariant
    this.font = settings.font
    this.displayFont = settings.displayFont
  }

  private loadFromStorage(globalDefaults: ThemeSettings) {
    this.globalDefaults = globalDefaults
    const incomingBaseline = serializeThemeSettings(globalDefaults)

    try {
      const previousBaseline = localStorage.getItem(GLOBAL_THEME_BASELINE_KEY)
      if (previousBaseline !== incomingBaseline) {
        // Server global settings changed (or first load): adopt global defaults
        this.applyValues(globalDefaults)
        localStorage.setItem(GLOBAL_THEME_BASELINE_KEY, incomingBaseline)
        this.save()
        return
      }

      let settings: Partial<ThemeSettings> | null = null
      const raw = localStorage.getItem(THEME_SETTINGS_STORAGE_KEY)
      if (raw) {
        settings = JSON.parse(raw) as Partial<ThemeSettings>
      }

      this.applyValues(globalDefaults)

      if (
        settings?.theme &&
        (settings.theme === "light" || settings.theme === "dark" || settings.theme === "system")
      ) {
        this.theme = settings.theme
      } else {
        const legacyTheme = localStorage.getItem("theme")
        if (legacyTheme === "light" || legacyTheme === "dark" || legacyTheme === "system") {
          this.theme = legacyTheme
        }
      }

      if (settings?.color && THEME_COLORS.some((c) => c.name === settings.color)) {
        this.color = settings.color
      }

      if (
        settings?.radius !== undefined &&
        THEME_RADII.some((r) => r.value === settings.radius)
      ) {
        this.radius = settings.radius
      }

      if (settings?.layout && THEME_LAYOUTS.some((l) => l.value === settings.layout)) {
        this.layout = settings.layout
      }

      if (
        settings?.sidebarVariant &&
        SIDEBAR_VARIANTS.some((s) => s.value === settings.sidebarVariant)
      ) {
        this.sidebarVariant = settings.sidebarVariant
      }

      if (settings?.font && THEME_FONTS.some((f) => f.value === settings.font)) {
        this.font = settings.font
      }

      if (
        settings?.displayFont &&
        THEME_FONTS.some((f) => f.value === settings.displayFont)
      ) {
        this.displayFont = settings.displayFont
      }

      this.save()
    } catch {
      this.applyValues(globalDefaults)
    }
  }

  private setupObserver() {
    if (typeof window === "undefined" || this.observer) return

    this.observer = new MutationObserver(() => {
      if (this.isApplying) return
      this.ensureAttributes()
    })

    this.observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [
        "data-theme",
        "data-layout",
        "data-sidebar-variant",
        "data-font",
        "data-display-font",
        "style",
        "class",
      ],
    })
  }

  private setupMediaQuery() {
    if (typeof window === "undefined" || this.mediaQueryList) return

    try {
      this.mediaQueryList = window.matchMedia("(prefers-color-scheme: dark)")
      this.mediaQueryList.addEventListener("change", () => {
        if (this.theme === "system") {
          this.ensureAttributes()
        }
      })
    } catch {
      // Ignore
    }
  }

  ensureAttributes() {
    if (typeof document === "undefined" || this.isApplying) return

    const root = document.documentElement
    const expectedRadius = `${this.radius}rem`
    const isDark =
      this.theme === "dark" ||
      (this.theme === "system" &&
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-color-scheme: dark)").matches)

    const needsTheme = root.getAttribute("data-theme") !== this.color
    const needsLayout = root.getAttribute("data-layout") !== this.layout
    const needsSidebar = root.getAttribute("data-sidebar-variant") !== this.sidebarVariant
    const needsFont = root.getAttribute("data-font") !== this.font
    const needsDisplayFont = root.getAttribute("data-display-font") !== this.displayFont
    const needsRadius = root.style.getPropertyValue("--radius") !== expectedRadius
    const hasDark = root.classList.contains("dark")
    const needsDark = isDark ? !hasDark : hasDark

    if (
      !needsTheme &&
      !needsLayout &&
      !needsSidebar &&
      !needsFont &&
      !needsDisplayFont &&
      !needsRadius &&
      !needsDark
    ) {
      return
    }

    this.isApplying = true
    try {
      if (needsTheme) root.setAttribute("data-theme", this.color)
      if (needsLayout) root.setAttribute("data-layout", this.layout)
      if (needsSidebar) root.setAttribute("data-sidebar-variant", this.sidebarVariant)
      if (needsFont) root.setAttribute("data-font", this.font)
      if (needsDisplayFont) root.setAttribute("data-display-font", this.displayFont)
      if (needsRadius) root.style.setProperty("--radius", expectedRadius)
      if (needsDark) {
        if (isDark) {
          root.classList.add("dark")
        } else {
          root.classList.remove("dark")
        }
      }
    } finally {
      queueMicrotask(() => {
        this.isApplying = false
      })
    }
  }

  init(globalDefaults: ThemeSettings) {
    if (typeof window === "undefined") return

    if (!this.initialized) {
      this.initialized = true
      this.loadFromStorage(globalDefaults)
      this.setupObserver()
      this.setupMediaQuery()
    } else if (serializeThemeSettings(this.globalDefaults) !== serializeThemeSettings(globalDefaults)) {
      this.loadFromStorage(globalDefaults)
    }

    this.ensureAttributes()
    this.emitChange()
  }

  subscribe = (listener: Listener) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  getSnapshot = () => {
    return `${this.theme}:${this.color}:${this.radius}:${this.layout}:${this.sidebarVariant}:${this.font}:${this.displayFont}|${serializeThemeSettings(this.globalDefaults)}`
  }

  setTheme(newTheme: ThemeMode) {
    if (this.theme === newTheme) return
    this.theme = newTheme
    this.save()
    this.ensureAttributes()
    this.emitChange()
  }

  setColor(newColor: ThemeColor) {
    if (this.color === newColor) return
    this.color = newColor
    this.save()
    this.ensureAttributes()
    this.emitChange()
  }

  setRadius(newRadius: ThemeRadius) {
    if (this.radius === newRadius) return
    this.radius = newRadius
    this.save()
    this.ensureAttributes()
    this.emitChange()
  }

  setLayout(newLayout: ThemeLayout) {
    if (this.layout === newLayout) return
    this.layout = newLayout
    this.save()
    this.ensureAttributes()
    this.emitChange()
  }

  setSidebarVariant(newVariant: SidebarVariant) {
    if (this.sidebarVariant === newVariant) return
    this.sidebarVariant = newVariant
    this.save()
    this.ensureAttributes()
    this.emitChange()
  }

  setFont(newFont: ThemeFont) {
    if (this.font === newFont) return
    this.font = newFont
    this.save()
    this.ensureAttributes()
    this.emitChange()
  }

  setDisplayFont(newDisplayFont: ThemeFont) {
    if (this.displayFont === newDisplayFont) return
    this.displayFont = newDisplayFont
    this.save()
    this.ensureAttributes()
    this.emitChange()
  }

  applyAll(settings: ThemeSettings, setThemeFn: (t: string) => void) {
    this.applyValues(settings)
    this.save()
    setThemeFn(this.theme)
    this.ensureAttributes()
    this.emitChange()
  }

  syncSavedGlobal(settings: ThemeSettings, setThemeFn: (t: string) => void) {
    this.globalDefaults = settings
    try {
      localStorage.setItem(GLOBAL_THEME_BASELINE_KEY, serializeThemeSettings(settings))
    } catch {
      // Ignore
    }
    this.applyAll(settings, setThemeFn)
  }

  reset(setThemeFn: (t: string) => void) {
    this.applyAll(this.globalDefaults, setThemeFn)
  }

  private emitChange() {
    for (const listener of this.listeners) {
      listener()
    }
  }
}

const themeStore = new ThemeStore()

const ThemeSettingsContext = React.createContext<ThemeSettingsContextType | null>(null)

const emptySubscribe = () => () => {}

export function ThemeSettingsProvider({
  children,
  globalTheme = DEFAULT_THEME_SETTINGS,
}: {
  children: React.ReactNode
  globalTheme?: ThemeSettings
}) {
  const { theme, setTheme } = useTheme()
  const pathname = usePathname()

  const isMounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  React.useEffect(() => {
    themeStore.init(globalTheme)
  }, [globalTheme])

  // Re-ensure attributes whenever the route / locale changes
  React.useEffect(() => {
    themeStore.ensureAttributes()
  }, [pathname])

  // Sync theme changes from next-themes into themeStore
  React.useEffect(() => {
    if (theme && (theme === "light" || theme === "dark" || theme === "system")) {
      if (themeStore.theme !== theme) {
        themeStore.setTheme(theme as ThemeMode)
      }
    }
  }, [theme])

  // On mount, if themeStore has a stored theme that differs from next-themes, sync next-themes
  React.useEffect(() => {
    if (isMounted && themeStore.theme && theme && themeStore.theme !== theme) {
      setTheme(themeStore.theme)
    }
  }, [isMounted, theme, setTheme])

  const serverSnapshot = React.useMemo(
    () => `${serializeThemeSettings(globalTheme)}|${serializeThemeSettings(globalTheme)}`,
    [globalTheme]
  )

  const snapshot = React.useSyncExternalStore(
    themeStore.subscribe,
    themeStore.getSnapshot,
    () => serverSnapshot
  )

  const handleSetTheme = React.useCallback(
    (newTheme: string) => {
      if (newTheme === "light" || newTheme === "dark" || newTheme === "system") {
        themeStore.setTheme(newTheme as ThemeMode)
      }
      setTheme(newTheme)
    },
    [setTheme]
  )

  const setThemeColor = React.useCallback((color: ThemeColor) => {
    themeStore.setColor(color)
  }, [])

  const setRadius = React.useCallback((r: ThemeRadius) => {
    themeStore.setRadius(r)
  }, [])

  const setLayout = React.useCallback((l: ThemeLayout) => {
    themeStore.setLayout(l)
  }, [])

  const setSidebarVariant = React.useCallback((s: SidebarVariant) => {
    themeStore.setSidebarVariant(s)
  }, [])

  const setFont = React.useCallback((f: ThemeFont) => {
    themeStore.setFont(f)
  }, [])

  const setDisplayFont = React.useCallback((f: ThemeFont) => {
    themeStore.setDisplayFont(f)
  }, [])

  const applyThemeSettings = React.useCallback(
    (settings: ThemeSettings) => {
      themeStore.applyAll(settings, setTheme)
    },
    [setTheme]
  )

  const syncSavedGlobalTheme = React.useCallback(
    (settings: ThemeSettings) => {
      themeStore.syncSavedGlobal(settings, setTheme)
    },
    [setTheme]
  )

  const resetThemeSettings = React.useCallback(() => {
    themeStore.reset(setTheme)
  }, [setTheme])

  const contextValue = React.useMemo<ThemeSettingsContextType>(() => {
    void snapshot
    const currentGlobal = isMounted ? themeStore.globalDefaults : globalTheme
    return {
      theme: isMounted ? themeStore.theme : currentGlobal.theme,
      setTheme: handleSetTheme,
      themeColor: isMounted ? themeStore.color : currentGlobal.color,
      setThemeColor,
      radius: isMounted ? themeStore.radius : currentGlobal.radius,
      setRadius,
      layout: isMounted ? themeStore.layout : currentGlobal.layout,
      setLayout,
      sidebarVariant: isMounted ? themeStore.sidebarVariant : currentGlobal.sidebarVariant,
      setSidebarVariant,
      font: isMounted ? themeStore.font : currentGlobal.font,
      setFont,
      displayFont: isMounted ? themeStore.displayFont : currentGlobal.displayFont,
      setDisplayFont,
      globalTheme: currentGlobal,
      applyThemeSettings,
      syncSavedGlobalTheme,
      resetThemeSettings,
      isMounted,
    }
  }, [
    handleSetTheme,
    setThemeColor,
    setRadius,
    setLayout,
    setSidebarVariant,
    setFont,
    setDisplayFont,
    globalTheme,
    applyThemeSettings,
    syncSavedGlobalTheme,
    resetThemeSettings,
    isMounted,
    snapshot,
  ])

  return (
    <ThemeSettingsContext.Provider value={contextValue}>
      {children}
    </ThemeSettingsContext.Provider>
  )
}

export function useThemeSettings() {
  const context = React.useContext(ThemeSettingsContext)
  if (!context) {
    throw new Error("useThemeSettings must be used within ThemeSettingsProvider")
  }
  return context
}
