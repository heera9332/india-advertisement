# Implementation Plan — India Advertisement

## Milestone Status Overview

### Milestone 1 — Core App & Dashboard Streamlining (Completed)
- Clone base Next.js 16 + `shadcn/ui` workspace and configure India Advertisement metadata (`src/config/site.ts`), Lexend typography, and `next-intl` routing (`en`, `hi`).
- Retain `/dashboard`, `/dashboard/reviews`, `/dashboard/reports`, `/dashboard/notifications`, `/dashboard/help-center`, `/dashboard/settings/*`, `(auth)`, and `(errors)`.
- Remove unrelated demo modules (`notes`, `tasks`, `projects`, `users`, `chats`, `cms`, `apps`, standalone `media` page, `settings/display`, `settings/appearance`).

### Milestone 2 — Payload CMS 3 & PostgreSQL Setup (Completed)
- Configure `src/payload.config.ts` with `@payloadcms/db-postgres` (`DATABASE_URL || DATABASE_URI`), `@payloadcms/richtext-lexical`, and `sharp`.
- Mount Payload Admin (`/admin`) and REST/GraphQL API (`/api/[...slug]`) under `src/app/(payload)/` and bypass `next-intl` locale rewrites in `src/proxy.ts`.
- Create `Media` and `Users` collections (`role`: `admin | vendor | customer`, `displayName`, `avatar`, `phone`, `address`, WooCommerce-style `billing` & `shipping` groups).
- Implement idempotent `pnpm seed` CLI (`src/seed/index.ts`, `src/seed/users.ts`).

### Milestone 3 — India Geography, Global Theming & Brand Identity (Completed)
- Populate all 36 Indian States/UTs and 794 districts in `src/data/india-locations.ts`.
- Enforce `shadcn/ui` `Select` on frontend billing/shipping forms and custom `CitySelectField` in Payload Admin.
- Implement `ThemeSettingsGlobal` (`src/globals/ThemeSettings.ts`), `/api/theme-settings`, `getGlobalThemeSettings()`, and `/dashboard/settings/theme`.
- Generate app logo/icons (`public/logo.png`, `icon-*.png`, `icon.svg`), configure `next.config.ts` `localPatterns`, and customize `/admin` branding (`AdminLogo`, `AdminIcon`).

---

### Milestone 4 — Authentication & Access Wiring (Next)
- Wire `(auth)` sign-in, sign-up, forgot-password, and OTP screens to Payload Auth (`/api/users/login`, `/api/users`, `/api/users/forgot-password`).
- Hydrate current authenticated Payload user in `/dashboard` and `/dashboard/settings/*` instead of mock profile fallbacks.
- Protect `/dashboard` routes in server layouts/middleware based on authenticated session and role (`admin`, `vendor`, `customer`).

### Milestone 5 — Categories, Locations & Business Directory Collections
- Add Payload `categories`, `locations`, and `businesses` collections + access rules (`overrideAccess: false` for user calls).
- Seed default Indian business categories and sync `locations` records with `src/data/india-locations.ts`.
- Run `pnpm generate:types` and database migrations/schema push.

### Milestone 6 — Public Discovery, Search & Business Detail Pages
- Build `/search`, `/[state]/[district]`, and `/business/[slug]` App Router pages powered by PostgreSQL + PostGIS/text filtering.
- Connect the landing page `DiscoveryExperience` search bar to `/search` query parameters.
- Render structured `LocalBusiness` JSON-LD and dynamic metadata.

### Milestone 7 — Live Enquiries, Reviews & Notifications
- Add Payload `enquiries` and `reviews` collections with rating rollup hooks on `businesses`.
- Connect `/dashboard/reviews` and `/dashboard/notifications` to live Payload collections (retaining loading, empty, error states).
- Add enquiry/lead submission actions on public business detail pages.

### Milestone 8 — Vendor Ads, Plans & Razorpay Monetization
- Add `plans`, `subscriptions`, `advertisements`, and `payments` collections.
- Build Razorpay order creation and verified webhook handlers + GST invoice generation.
- Wire vendor `/dashboard/settings/billing` and `/dashboard/settings/payment` to real subscription data.

### Milestone 9 — PWA, Testing & Production Hardening
- Add `manifest.webmanifest`, service worker offline support, and S3 media adapter config.
- Add `Vitest` + Testing Library + `Playwright` test suites covering auth, directory search, enquiries, global theme persistence, and payment webhooks.
- Clean up remaining pre-existing lint items across untouched template components before final release.
