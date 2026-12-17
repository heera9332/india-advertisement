# Product Overview — India Advertisement

## Vision
**India Advertisement** is a production-oriented **All-India Business Directory, Classifieds & Advertisement Platform** designed to help consumers discover verified local businesses across all 36 Indian states and union territories (794 districts) while giving business owners (vendors) and administrators full lead, review, billing, and campaign tools.

## Target Users & Roles
- **Visitor / Consumer (`customer`)**: Searches and filters businesses by category, state, and district; inspects listings, ratings, and contacts; submits direct enquiries and reviews; tracks personal enquiries/reviews.
- **Business Owner (`vendor`)**: Claims and manages business profiles, service details, locations, enquiries, reviews, billing/shipping details, and promotional campaigns.
- **Platform Administrator (`admin`)**: Manages global theme configuration, users and roles, moderation, analytics reports, billing/subscriptions, and Payload CMS content via `/admin`.

*(Planned role from architecture spec: `moderator` for dedicated KYC, listing, and review moderation queues.)*

## Core Modules & Status

### Implemented Foundation
- **Public Marketplace Landing (`/`)**: Localized landing page (`en`, `hi`) featuring search/discovery preview across Indian categories and locations, vendor CTAs, pricing tiers, and trust highlights.
- **Dashboard Shell (`/dashboard`)**: Overview KPIs and charts, plus active modules:
  - `/dashboard/reviews` — Customer reviews & ratings management view
  - `/dashboard/reports` — Analytics and moderation reports view
  - `/dashboard/notifications` — Platform alerts & activity feed
  - `/dashboard/help-center` — Support and platform guidance
  - `/dashboard/settings/*` — Account, authentication, billing, notifications, overview, payment, profile, security, shipping, and global **Theme** customization (`/dashboard/settings/theme`)
- **Authentication & Error Pages**: `(auth)` (`sign-in`, `sign-up`, `forgot-password`, `otp`) and `(errors)` (`unauthorized`, `forbidden`, `not-found`, `internal-server-error`, `maintenance-error`).
- **Payload CMS 3 (`/admin`) & PostgreSQL**:
  - `users` collection with `admin | vendor | customer` roles, `displayName`, `avatar`, `phone`, `address`, WooCommerce-style `billing` and `shipping` address groups, and state-dependent district selection (`CitySelectField`).
  - `media` upload collection for logos, avatars, and assets.
  - `theme-settings` Payload Global synchronized with `/api/theme-settings` and SSR root hydration.
  - Branded `/admin` portal (`AdminLogo`, `AdminIcon`, custom metadata).
- **Static All-India Geography (`src/data/india-locations.ts`)**: All 36 Indian States/UTs and 794 districts.
- **Idempotent Seeder (`pnpm seed`)**: Provisions `admin@gmail.com`, `vendor@gmail.com`, and `customer@gmail.com`, and promotes `heera9331@gmail.com` to `admin`.

### Planned Directory & Monetization Scope (see `readme.md`)
- Core directory collections: `businesses`, `categories`, `locations`, `enquiries`, `reviews` (persisted), `plans`, `subscriptions`, `advertisements`, and `payments`.
- Public SEO search/directory routes (`/search`, `/[state]/[district]`, `/business/[slug]`, `/pricing`, `/advertise`).
- Geolocation radius search (PostgreSQL + PostGIS), Razorpay subscriptions & GST invoicing, S3 media storage, PWA manifest/service worker, and automated Vitest + Playwright test coverage.
