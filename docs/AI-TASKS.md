# AI Task Queue — India Advertisement

## Completed Foundation
- [x] Initialize `india-advertisement` Next.js 16 + Tailwind v4 + `shadcn/ui` workspace with Lexend font
- [x] Prune dashboard modules to overview, reviews, reports, notifications, help-center, settings, auth, and errors
- [x] Integrate Payload CMS `3.97.0` with `@payloadcms/db-postgres` and Lexical editor
- [x] Build India Advertisement marketing landing page (`src/app/[locale]/(marketing)/page.tsx`)
- [x] Implement `Users` collection (`admin | vendor | customer`, `displayName`, `avatar`, billing/shipping) & `Media` collection
- [x] Add static all-India geography (`36` States/UTs + `794` districts in `src/data/india-locations.ts`)
- [x] Replace native selects with `shadcn/ui` `Select` on frontend and add Payload `CitySelectField`
- [x] Implement `ThemeSettings` Payload Global, `/api/theme-settings`, `/dashboard/settings/theme`, and SSR hydration
- [x] Create idempotent user seeder (`pnpm seed`) for `admin`, `vendor`, `customer`, and `heera9331@gmail.com`
- [x] Generate logo/icons and replace Payload Admin branding (`AdminLogo`, `AdminIcon`)

## Up Next — Auth & Directory Core
- [ ] Wire `(auth)` pages (`sign-in`, `sign-up`, `forgot-password`, `otp`) to Payload Auth API and protect `/dashboard` layouts
- [ ] Hydrate `/dashboard/settings/profile`, `billing`, and `shipping` forms from the logged-in Payload `users` document
- [ ] Create Payload `categories` collection and category seeder
- [ ] Create Payload `locations` collection synced with `src/data/india-locations.ts`
- [ ] Create Payload `businesses` collection (status, KYC verification, hours, gallery, state/district, ranking score)

## Directory Search, Leads & Reviews
- [ ] Implement `/search` and `/[state]/[district]` public discovery pages with category, verified, and state/district filters
- [ ] Connect landing `DiscoveryExperience` form to `/search`
- [ ] Implement `/business/[slug]` public profile with gallery, contact actions, reviews, and SEO JSON-LD
- [ ] Create Payload `enquiries` and `reviews` collections with transactional business rating hooks
- [ ] Migrate `/dashboard/reviews`, `/dashboard/reports`, and `/dashboard/notifications` from static `src/data/` fixtures to Payload queries

## Monetization, Storage, PWA & Testing
- [ ] Create `plans`, `subscriptions`, `advertisements`, and `payments` collections
- [ ] Integrate Razorpay checkout + verified webhook route handler + GST invoice data
- [ ] Configure S3-compatible media storage plugin for `Media` uploads
- [ ] Add `manifest.webmanifest` + service worker offline cache
- [ ] Set up `Vitest` + Testing Library and `Playwright` end-to-end test suites
- [ ] Resolve pre-existing lint issues in legacy template files and run full `pnpm lint`, `tsc --noEmit`, and `pnpm build`
