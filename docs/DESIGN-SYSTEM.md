# Design System — India Advertisement

## Brand Identity & Assets
- **Brand Name**: India Advertisement (`src/config/site.ts`)
- **Primary Mark & Icons**:
  - `public/logo.png`, `public/icon.svg`, `public/icon-192.png`, `public/icon-512.png`, `public/apple-icon.png`, `public/favicon.ico`
  - Shared components: `BrandLogoMark` and `BrandSidebarIcon` (`src/components/brand-logo.tsx`)
  - Payload Admin branding: `AdminLogo` and `AdminIcon` (`src/components/payload/AdminLogo.tsx`, `AdminIcon.tsx`), wired in `src/payload.config.ts` (`admin.meta`, `admin.components.graphics`)
- **Image Pattern Safety**: Local asset usage with `next/image` is configured via `images.localPatterns` in `next.config.ts`.

## Typography
- **Default Font**: `Lexend` (required per `AGENTS.md`).
- **Global Theme Fonts**: `font` and `displayFont` presets managed through `src/config/themes.ts` and persisted via Payload Global `theme-settings`.
- **Scale & Hierarchy**:
  - Display / Hero headings (`font-display`)
  - Page title (`h1`, `text-2xl` / `text-3xl`, `font-semibold`, tight tracking)
  - Section headers (`h2`, `h3`), card titles, muted subtitles, and tabular numeric KPIs (`tabular-nums`).

## Global Theme & Color Tokens
All styling uses CSS variables defined in `src/styles/globals.css` and `src/styles/theme.css` mapped into Tailwind CSS v4 tokens:
- **Core surfaces**: `background`, `foreground`, `card`, `popover`, `muted`, `accent`, `border`, `input`, `ring`
- **Brand & state accents**: `primary`, `secondary`, `destructive` (plus semantic status badges via `StatusBadge`)
- **Modes & Global Customization**:
  - Light / Dark / System mode switching (`next-themes` via `ThemeToggle` in `src/components/theme-toggle.tsx`).
  - Admin-controlled global presets persisted in PostgreSQL (`theme-settings` Global) for `theme`, `color`, `radius`, `layout`, `sidebarVariant`, `font`, and `displayFont`, managed from `/dashboard/settings/theme` and hydrated server-side in `src/app/[locale]/layout.tsx`.
  - No hardcoded hex values in UI components.

## Layout & Navigation Architecture
- **Marketing Landing (`src/app/[locale]/(marketing)/page.tsx`)**: Sticky `Navbar`, `AnnouncementBar`, `DiscoveryExperience`, `PlatformRoles`, `LocationsSection`, `PricingSection`, `TrustAndPwa`, and `Footer`.
- **Dashboard Shell (`src/app/[locale]/(dashboard)/layout.tsx`)**: Collapsible `AppSidebar`, `SiteHeader` with `AppBreadcrumbs`, `SearchButton` (`CommandMenu`), `LocaleSwitcher` (`en` / `hi`), `ThemeToggle`, `NotificationPanel`, and `ProfileDropdown`.
- **Settings Shell (`src/features/settings/`)**: Nested settings navigation (`src/features/settings/config/settings-nav.ts`) covering Overview, Profile, Account, Billing, Shipping, Payment, Authentication, Security, Notifications, and Global Theme.

## UI Components & Patterns
- **Primitives (`src/components/ui/`)**: `shadcn/ui` (Base UI), strictly accessible and keyboard navigable.
- **Address & Location Controls**:
  - Country fixed to India (`IN`) using `INDIA_STATES` (36 States/UTs) and `ALL_INDIA_DISTRICTS` (794 districts) from `src/data/india-locations.ts`.
  - All frontend state and district/city pickers use `shadcn/ui` `Select` (`src/components/ui/select.tsx`), not native `<select>`.
  - Payload CMS Admin uses `CitySelectField` (`src/components/payload/CitySelectField.tsx`) so `Town / City` filters districts dynamically for the chosen state.
- **Data Display**: Reusable `DataTable` (`src/components/shared/data-table/`) with sorting, filtering, pagination, and view options; Recharts in `src/features/dashboard/` and `src/features/reports/`.
- **Feedback States**: Every data-driven view handles loading (`Skeleton` / `Spinner`), empty (`Empty`), error (`Alert`), and success feedback.

## Accessibility & Responsiveness
- **Standard**: WCAG 2.2 AA contrast ratios, visible focus rings, ARIA labels, semantic landmarks, and keyboard-first dialog/sheet/select interaction.
- **Breakpoints**: Mobile-first from `320px` up to `1440px+` desktop viewports with no horizontal overflow.
