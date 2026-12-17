import type { Metadata, Viewport } from "next"
import { notFound } from "next/navigation"
import {
  Lexend,
  Inter,
  Geist,
  Plus_Jakarta_Sans,
  Manrope,
  Outfit,
  DM_Sans,
} from "next/font/google"
import "@/styles/globals.css"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/toast"
import { ThemeProvider } from "@/providers/theme-provider"
import { getGlobalThemeSettings } from "@/lib/theme-settings"
import { siteConfig } from "@/config/site"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, setRequestLocale } from "next-intl/server"
import { routing, LOCALES_CONFIG, type Locale } from "@/i18n/routing"
import { Analytics } from "@vercel/analytics/next"

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
})

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
})

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
})

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
})

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
})

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  archives: ["/llms.txt"],
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  width: "device-width",
  initialScale: 1,
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params

  if (!routing.locales.includes(locale as Locale)) {
    notFound()
  }

  // Enable static rendering
  setRequestLocale(locale)

  const messages = await getMessages()
  const globalTheme = await getGlobalThemeSettings()
  const isRtl = LOCALES_CONFIG[locale]?.dir === "rtl"

  return (
    <html
      lang={locale}
      dir={isRtl ? "rtl" : "ltr"}
      data-theme={globalTheme.color}
      data-layout={globalTheme.layout}
      data-sidebar-variant={globalTheme.sidebarVariant}
      data-font={globalTheme.font}
      data-display-font={globalTheme.displayFont}
      style={{ "--radius": `${globalTheme.radius}rem` } as React.CSSProperties}
      className={`${lexend.variable} ${inter.variable} ${geist.variable} ${plusJakartaSans.variable} ${manrope.variable} ${outfit.variable} ${dmSans.variable} font-sans h-full antialiased overflow-x-hidden`}
      suppressHydrationWarning
    >
      <head>
        <link rel="describedby" href="/llms.txt" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased selection:bg-primary/10 selection:text-primary max-w-full overflow-x-hidden">
        <Analytics />
        <ThemeProvider
          attribute="class"
          defaultTheme={globalTheme.theme ?? "system"}
          enableSystem
          disableTransitionOnChange
          globalTheme={globalTheme}
        >
          <NextIntlClientProvider messages={messages} locale={locale}>
            <TooltipProvider>
              {children}
              <Toaster />
            </TooltipProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
