# Roadmap — India Advertisement

Aligned with the full platform architecture in `readme.md` and tracked against current codebase progress.

## Phase 1 — Foundation, CMS & Brand Shell (Completed)
- Initialize Next.js 16 + TypeScript + Tailwind CSS v4 + `shadcn/ui` + `next-intl` (`en`, `hi`) workspace.
- Streamline dashboard routes to `/dashboard`, `/dashboard/reviews`, `/dashboard/reports`, `/dashboard/notifications`, `/dashboard/help-center`, and `/dashboard/settings/*`.
- Integrate Payload CMS `3.97.0` with PostgreSQL (`@payloadcms/db-postgres`) at `/admin` and `/api/[...slug]`.
- Build public landing page (`src/app/[locale]/(marketing)/page.tsx`) with India Advertisement sections (`Navbar`, `DiscoveryExperience`, `PlatformRoles`, `LocationsSection`, `PricingSection`, `TrustAndPwa`, `Footer`).
- Implement `Users` (`admin | vendor | customer`, `displayName`, `avatar`, WooCommerce-like `billing`/`shipping` groups) and `Media` collections.
- Implement `ThemeSettingsGlobal` (`theme-settings`), `/api/theme-settings`, SSR theme hydration, and `/dashboard/settings/theme`.
- Populate static All-India geography (`36` States/UTs + `794` districts in `src/data/india-locations.ts`) with `shadcn/ui` `Select` & Payload `CitySelectField`.
- Build idempotent `pnpm seed` script and replace Payload branding with India Advertisement logos (`BrandLogoMark`, `AdminLogo`, `AdminIcon`).

## Phase 2 — Auth Integration & Directory Taxonomy
- Connect `(auth)` pages (`sign-in`, `sign-up`, `forgot-password`, `otp`) directly to Payload Auth endpoints and HTTP-only session cookies.
- Add Payload `categories` (hierarchical tree + icons/SEO metadata) and `locations` (synced with `india-locations.ts` slugs, PIN codes, coordinates).
- Add category & location seeders under `src/seed/`.

## Phase 3 — Business Listings & Media Pipeline
- Implement Payload `businesses` collection (contact, GST/KYC status, hours, services, gallery, verification flags, organic rank score, SEO slug).
- Configure S3-compatible media storage for `Media` uploads in production.
- Add role/ownership Payload access predicates (`admin`, `vendor`, `customer`, plus optional `moderator`).

## Phase 4 — Public Discovery & Geolocation Search
- Build public search & directory routes (`/search`, `/[state]/[district]`, `/business/[slug]`).
- Implement PostgreSQL / PostGIS geo-radius filtering, category/verified/open-now filters, and organic ranking.
- Add Schema.org `LocalBusiness` JSON-LD, OpenGraph tags, and dynamic sitemaps.

## Phase 5 — Enquiries, Persistent Reviews & Notifications
- Create Payload `enquiries` and persistent `reviews` collections with transactional rating recalculation hooks.
- Replace static preview datasets in `/dashboard/reviews` and `/dashboard/notifications` with live Payload API queries.
- Connect interactive customer enquiry & review submission forms on public listing pages.

## Phase 6 — Vendor Portal & Analytics
- Expand `/dashboard` and `/dashboard/reports` with vendor-scoped impression, click, call, WhatsApp, and enquiry analytics.
- Provide vendor listing submission, multi-step onboarding, and photo gallery management in the portal.

## Phase 7 — Monetization, Plans & Sponsored Ads
- Implement `plans`, `subscriptions`, `advertisements`, and `payments` Payload collections.
- Integrate Razorpay checkout/webhooks, subscription renewals, sponsored ad slot rotation, and GST invoice generation.
- Sync vendor `/dashboard/settings/billing` and `/dashboard/settings/payment` with live subscription/payment records.

## Phase 8 — Admin Moderation & Operations
- Build admin KYC/verification review queues, reported-review moderation workflows, and platform-wide `/dashboard/reports` exports.

## Phase 9 — PWA & Performance Optimization
- Add `manifest.webmanifest`, service worker caching/offline fallback, and mobile install prompts referencing `public/icon-192.png` and `public/icon-512.png`.
- Tune PostgreSQL/PostGIS indexes and Next.js ISR/tag revalidation (`revalidateTag`).

## Phase 10 — QA, Automated Testing & Launch Readiness
- Add `Vitest` + Testing Library unit/component suites and `Playwright` end-to-end specs (search, enquiry, vendor onboarding, Razorpay webhook, admin theme).
- Run final accessibility (WCAG 2.2 AA), ESLint cleanup, security audit, and deployment smoke tests.
