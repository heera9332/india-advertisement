import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import config from "@payload-config"
import { getPayload } from "payload"
import { themeSettingsSchema } from "@/configs/theme-form"
import { getGlobalThemeSettings, normalizeThemeSettings } from "@/lib/theme-settings"

export async function GET() {
  const settings = await getGlobalThemeSettings()
  return NextResponse.json({ settings })
}

export async function PATCH(request: Request) {
  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 })
  }

  const parsed = themeSettingsSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid theme settings.", details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  try {
    const payload = await getPayload({ config })
    const { user } = await payload.auth({ headers: request.headers })

    if (!user) {
      return NextResponse.json(
        {
          error:
            "Authentication with Payload Admin (/admin) is required to save global theme settings.",
        },
        { status: 401 }
      )
    }

    if (user.role !== "admin") {
      return NextResponse.json(
        { error: "Admin role is required to save global theme settings." },
        { status: 403 }
      )
    }

    const updated = await payload.updateGlobal({
      slug: "theme-settings",
      data: {
        theme: parsed.data.theme,
        color: parsed.data.color,
        radius: String(parsed.data.radius) as "0" | "0.3" | "0.5" | "0.75" | "1",
        layout: parsed.data.layout,
        sidebarVariant: parsed.data.sidebarVariant,
        font: parsed.data.font,
        displayFont: parsed.data.displayFont,
      },
      user,
      overrideAccess: false,
    })

    revalidatePath("/", "layout")

    return NextResponse.json({
      settings: normalizeThemeSettings(updated),
      savedTo: "payload",
    })
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to persist global theme settings to PostgreSQL.",
      },
      { status: 503 }
    )
  }
}
