# System Architecture — India Advertisement

## Architectural Style
Modular Next.js App Router + Payload CMS 3 monolith backed by PostgreSQL:
- **Frontend & BFF**: Next.js `16.4.6` App Router (`src/app/[locale]/...`) with `next-intl` localization (`en`, `hi`), Server Components by default, and thin Client Components for interactive UI (`shadcn/ui` + Base UI, Tailwind CSS v4, Recharts, TanStack Table).
- **CMS, Auth & Data API**: Payload CMS `3.97.0` mounted inside Next.js at `/admin` (`src/app/(payload)/admin/[[...segments]]`) and `/api/[...slug]` (`src/app/(payload)/api/...`), using `@payloadcms/db-postgres` and Lexical rich text (`@payloadcms/richtext-lexical`).
- **Configuration vs. UI**: Navigation (`src/config/navigation.ts`, `src/components/layout/data/sidebar-data.ts`), landing copy (`src/config/landing.ts`), theme presets (`src/config/themes.ts`), and Indian geography (`src/data/india-locations.ts`) stay separated from page rendering.
- **Global Theme Persistence**: Admin-managed Payload Global `theme-settings` (`src/globals/ThemeSettings.ts`) is read server-side via `getGlobalThemeSettings()` (`src/lib/theme-settings.ts`), hydrated into `ThemeSettingsProvider`, and updated via `PATCH /api/theme-settings`.

```text
[Next.js App Router (src/app/[locale]/)]
  ├── (marketing)/page.tsx       Public landing & discovery preview
  ├── (dashboard)/dashboard/...  Portal (overview, reviews, reports, notifications, help-center, settings/*)
  ├── (auth)/...                 Sign-in, sign-up, forgot-password, OTP views
  └── (errors)/errors/...        401, 403, 404, 500, 503 views
        │
        ▼
[Feature Modules & Config (src/features/, src/config/, src/data/)]
  ├── india-locations.ts         36 States/UTs + 794 Districts (static)
  ├── theme-settings.ts          SSR global theme loader + fallback
  └── features/{dashboard,reviews,reports,notifications,settings}/
        │
        ▼
[Payload CMS 3 Engine (src/payload.config.ts, src/app/(payload)/)]
  ├── Collections: users, media
  ├── Globals: theme-settings
  ├── REST / GraphQL: /api/[...slug], /api/graphql
  └── Custom API: /api/theme-settings (admin-only PATCH with Zod validation)
        │
        ▼
[PostgreSQL via @payloadcms/db-postgres]
```

## Request & Middleware Flow
1. `src/proxy.ts` runs `next-intl` locale routing (`en` default, `hi` optional) while excluding `/api`, `/admin`, `/_next`, and `/_vercel`.
2. `src/app/[locale]/layout.tsx` loads Lexend (plus display/sans theme fonts), applies `next-intl` messages, and fetches `getGlobalThemeSettings()` to set SSR `data-color`, `data-radius`, `data-layout`, `data-sidebar-variant`, and theme attributes before paint.
3. Payload routes under `src/app/(payload)/` use Payload's `RootLayout` + generated `importMap.js` with custom branding components (`AdminLogo`, `AdminIcon`) and custom field components (`CitySelectField`).

## Data Model Summary (Implemented vs. Planned)

### Currently Implemented in Payload
- **`users`** (`src/collections/Users.ts`): Email/password auth (`auth: true`), `role` (`admin | vendor | customer`, `hasMany: false`, `saveToJWT: true`), `displayName`, `avatar` (upload -> `media`), `phone`, `address`, and WooCommerce-style `billing` and `shipping` groups (`addressLine1`, `addressLine2`, `country` fixed to `IN`, `state` from `INDIA_STATES`, `city` rendered by `CitySelectField` filtered by selected state/district, `postalCode`). First-user bootstrap or explicit `context.allowSeedRole` is required for initial admin creation; otherwise role updates are restricted to `admin`.
- **`media`** (`src/collections/Media.ts`): Local upload store with `alt` text and public read access.
- **`theme-settings`** (`src/globals/ThemeSettings.ts`): Stores `theme` (`light | dark | system`), `color`, `radius`, `layout`, `sidebarVariant`, `font`, and `displayFont`. Publicly readable; admin-only updates trigger `revalidatePath('/', 'layout')`.

### Planned Directory Domain (from `readme.md`)
- `businesses`, `categories`, `locations`, `enquiries`, persistent `reviews`, `plans`, `subscriptions`, `advertisements`, and `payments`.
- Local/in-memory feature datasets under `src/data/` (`reviews`, `reports`, `notifications`, `rbac` preview data) remain cleanly isolated behind feature components so they can be swapped to Payload Local API / REST queries incrementally.

## Security & Access Control
- Enforce Payload field/collection access (`update` on `Users.role` restricted to `admin`; `ThemeSettings` updates restricted to `admin`).
- Validate API mutations (`PATCH /api/theme-settings`) with `zod` and check `payload.auth({ headers })` before mutating globals.
- Keep `DATABASE_URL` / `DATABASE_URI`, `PAYLOAD_SECRET`, and future payment/S3 credentials in `.env` (never committed).
- Whenever invoking Payload Local API on behalf of a user, pass `user` with `overrideAccess: false` so collection access rules are respected.
