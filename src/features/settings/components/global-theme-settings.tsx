"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useWatch } from "react-hook-form"
import { useTranslations } from "next-intl"
import {
  CheckCircle2,
  ExternalLink,
  Palette,
  RotateCcw,
  AlertCircle,
} from "lucide-react"

import { useThemeSettings } from "@/context/theme-settings-provider"
import { DynamicForm } from "@/components/forms"
import {
  getThemeFormFields,
  themeSettingsSchema,
  type ThemeFormValues,
} from "@/configs/theme-form"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { ThemeSettings } from "@/config/themes"

type SaveFeedback =
  | { type: "success"; message: string }
  | { type: "warning"; message: string; showAdminLink?: boolean }
  | { type: "error"; message: string }
  | null

export function GlobalThemeSettings() {
  const router = useRouter()
  const tAppearance = useTranslations("settings.appearance")
  const {
    theme,
    themeColor,
    radius,
    layout,
    sidebarVariant,
    font,
    displayFont,
    globalTheme,
    applyThemeSettings,
    syncSavedGlobalTheme,
    resetThemeSettings,
  } = useThemeSettings()

  const [isSaving, setIsSaving] = React.useState(false)
  const [feedback, setFeedback] = React.useState<SaveFeedback>(null)

  const form = useForm<ThemeFormValues>({
    resolver: zodResolver(themeSettingsSchema),
    defaultValues: {
      theme: (theme === "light" || theme === "dark" || theme === "system"
        ? theme
        : "system") as ThemeFormValues["theme"],
      color: themeColor,
      radius,
      layout,
      sidebarVariant,
      font,
      displayFont,
    },
  })

  const watchedValues = useWatch({ control: form.control })

  // Apply live preview as the user changes any field
  React.useEffect(() => {
    const parsed = themeSettingsSchema.safeParse(watchedValues)
    if (!parsed.success) return
    applyThemeSettings(parsed.data)
  }, [watchedValues, applyThemeSettings])

  const fields = React.useMemo(
    () =>
      getThemeFormFields({
        currentTheme: theme,
        tAppearance: (key) => {
          type Key = Parameters<typeof tAppearance>[0]
          return tAppearance.has(key as Key) ? tAppearance(key as Key) : key
        },
      }),
    [theme, tAppearance]
  )

  const handleResetToSaved = () => {
    resetThemeSettings()
    form.reset({
      theme: (globalTheme.theme ?? "system") as ThemeFormValues["theme"],
      color: globalTheme.color,
      radius: globalTheme.radius,
      layout: globalTheme.layout,
      sidebarVariant: globalTheme.sidebarVariant,
      font: globalTheme.font,
      displayFont: globalTheme.displayFont,
    })
    setFeedback({
      type: "success",
      message: "Reverted preview to the saved global theme settings.",
    })
  }

  const handleSaveGlobal = async (values: ThemeFormValues) => {
    setIsSaving(true)
    setFeedback(null)

    const nextSettings: ThemeSettings = {
      theme: values.theme,
      color: values.color,
      radius: values.radius,
      layout: values.layout,
      sidebarVariant: values.sidebarVariant,
      font: values.font,
      displayFont: values.displayFont,
    }

    try {
      const response = await fetch("/api/theme-settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextSettings),
      })

      const data = (await response.json()) as {
        settings?: ThemeSettings
        error?: string
      }

      if (response.ok && data.settings) {
        syncSavedGlobalTheme(data.settings)
        router.refresh()
        setFeedback({
          type: "success",
          message:
            "Global theme settings saved to PostgreSQL and applied across the app.",
        })
        return
      }

      // Live preview remains active in this browser even if not signed in to Payload Admin
      applyThemeSettings(nextSettings)
      setFeedback({
        type: response.status === 401 ? "warning" : "error",
        message:
          data.error ||
          "Could not save globally to Payload CMS. Preview is applied locally in this browser.",
        showAdminLink: response.status === 401,
      })
    } catch {
      applyThemeSettings(nextSettings)
      setFeedback({
        type: "error",
        message:
          "Network error while saving global theme settings. Preview is applied locally in this browser.",
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="border-b pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Palette className="size-4 text-primary" />
                <CardTitle className="text-base font-semibold">
                  Global Theme Settings
                </CardTitle>
                <Badge variant="secondary" className="text-[10px]">
                  Payload Global
                </Badge>
              </div>
              <CardDescription className="text-xs text-muted-foreground">
                Customize default mode, brand palette, border radius, layout, sidebar style, and
                typography. Saving applies globally across the site and dashboard.
              </CardDescription>
            </div>

            <Link
              href="/admin/globals/theme-settings"
              className={buttonVariants({
                variant: "outline",
                size: "sm",
                className: "gap-1.5 text-xs self-start sm:self-auto shrink-0",
              })}
            >
              <span>Payload Global</span>
              <ExternalLink className="size-3.5" />
            </Link>
          </div>
        </CardHeader>

        <CardContent className="space-y-5 pt-6">
          {feedback && (
            <Alert
              variant={feedback.type === "error" ? "destructive" : "default"}
              className="border-border/80"
            >
              {feedback.type === "success" ? (
                <CheckCircle2 className="size-4 text-emerald-500" />
              ) : (
                <AlertCircle className="size-4" />
              )}
              <AlertTitle className="text-xs font-semibold">
                {feedback.type === "success"
                  ? "Saved"
                  : feedback.type === "warning"
                    ? "Payload Admin Sign-In Required for Global Save"
                    : "Save Failed"}
              </AlertTitle>
              <AlertDescription className="flex flex-col gap-2 text-xs sm:flex-row sm:items-center sm:justify-between">
                <span>{feedback.message}</span>
                {feedback.type === "warning" && feedback.showAdminLink && (
                  <Link
                    href="/admin/globals/theme-settings"
                    className={buttonVariants({
                      variant: "outline",
                      size: "xs",
                      className: "self-start sm:self-auto shrink-0 gap-1",
                    })}
                  >
                    <span>Sign in at /admin</span>
                    <ExternalLink className="size-3" />
                  </Link>
                )}
              </AlertDescription>
            </Alert>
          )}

          <DynamicForm<ThemeFormValues>
            form={form}
            fields={fields}
            onSubmit={handleSaveGlobal}
            columns={2}
            isSubmitting={isSaving}
            submitLabel="Save Global Theme"
            secondaryAction={
              <Button
                type="button"
                variant="outline"
                onClick={handleResetToSaved}
                className="gap-1.5 text-xs"
              >
                <RotateCcw className="size-3.5" />
                <span>Reset to Saved</span>
              </Button>
            }
          />
        </CardContent>
      </Card>
    </div>
  )
}
