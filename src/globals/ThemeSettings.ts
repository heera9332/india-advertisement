import type { GlobalConfig } from 'payload'
import { revalidatePath } from 'next/cache'
import {
  DEFAULT_THEME_SETTINGS,
  SIDEBAR_VARIANTS,
  THEME_COLORS,
  THEME_FONTS,
  THEME_LAYOUTS,
  THEME_RADII,
} from '@/config/themes'

export const ThemeSettingsGlobal: GlobalConfig = {
  slug: 'theme-settings',
  label: 'Theme Settings',
  admin: {
    group: 'Platform Settings',
    description: 'Global theme, colors, typography, radius, and layout defaults across the application.',
  },
  access: {
    read: () => true,
    update: ({ req }) => req.user?.role === 'admin',
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        try {
          revalidatePath('/', 'layout')
        } catch {
          // Ignore outside Next.js server request context (e.g. CLI)
        }
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'theme',
      label: 'Default Color Mode',
      type: 'select',
      required: true,
      defaultValue: DEFAULT_THEME_SETTINGS.theme ?? 'system',
      options: [
        { label: 'System (Follow OS)', value: 'system' },
        { label: 'Light', value: 'light' },
        { label: 'Dark', value: 'dark' },
      ],
    },
    {
      name: 'color',
      label: 'Primary Theme Color',
      type: 'select',
      required: true,
      defaultValue: DEFAULT_THEME_SETTINGS.color,
      options: THEME_COLORS.map((color) => ({
        label: color.label,
        value: color.name,
      })),
    },
    {
      name: 'radius',
      label: 'Border Radius (rem)',
      type: 'select',
      required: true,
      defaultValue: String(DEFAULT_THEME_SETTINGS.radius),
      options: THEME_RADII.map((radius) => ({
        label: `${radius.label} rem — ${radius.description}`,
        value: String(radius.value),
      })),
    },
    {
      name: 'layout',
      label: 'Container Layout',
      type: 'select',
      required: true,
      defaultValue: DEFAULT_THEME_SETTINGS.layout,
      options: THEME_LAYOUTS.map((layout) => ({
        label: layout.label,
        value: layout.value,
      })),
    },
    {
      name: 'sidebarVariant',
      label: 'Dashboard Sidebar Variant',
      type: 'select',
      required: true,
      defaultValue: DEFAULT_THEME_SETTINGS.sidebarVariant,
      options: SIDEBAR_VARIANTS.map((variant) => ({
        label: variant.label,
        value: variant.value,
      })),
    },
    {
      name: 'font',
      label: 'Interface Font',
      type: 'select',
      required: true,
      defaultValue: DEFAULT_THEME_SETTINGS.font,
      options: THEME_FONTS.map((font) => ({
        label: font.label,
        value: font.value,
      })),
    },
    {
      name: 'displayFont',
      label: 'Display / Heading Font',
      type: 'select',
      required: true,
      defaultValue: DEFAULT_THEME_SETTINGS.displayFont,
      options: THEME_FONTS.map((font) => ({
        label: font.label,
        value: font.value,
      })),
    },
  ],
}
