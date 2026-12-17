# Project Structure — India Advertisement

```text
india-advertisement/
├── .env.example                     Environment variable template (DATABASE_URL/DATABASE_URI, PAYLOAD_SECRET)
├── AGENTS.md                        Next.js 16 & repository engineering rules
├── components.json                  shadcn/ui configuration
├── docs/                            Architecture, roadmap, standards, and AI planning docs
├── eslint.config.mjs                ESLint flat configuration
├── messages/                        next-intl locale message bundles (en, hi)
├── next.config.ts                   Next.js + Payload (withPayload) + localPatterns image config
├── package.json                     ESM package config ("type": "module"), scripts, dependencies
├── postcss.config.mjs               PostCSS + Tailwind v4 configuration
├── public/                          Static assets & generated brand icons (logo.png, icon-*.png, icon.svg)
├── readme.md                        Full India Advertisement product & schema blueprint
├── tsconfig.json                    Strict TypeScript paths (@/* -> ./src/*, @payload-config)
└── src/
    ├── payload.config.ts            Payload CMS 3 configuration (PostgreSQL, Lexical, collections, globals)
    ├── payload-types.ts             Auto-generated Payload TypeScript interfaces
    ├── proxy.ts                     next-intl routing proxy (skips /api, /admin, _next, _vercel)
    ├── app/
    │   ├── (payload)/               Payload CMS Admin UI & REST/GraphQL API
    │   │   ├── admin/[[...segments]]/ & importMap.js
    │   │   ├── api/[...slug]/, graphql/, graphql-playground/
    │   │   ├── custom.css & layout.tsx
    │   ├── api/
    │   │   └── theme-settings/route.ts   GET & admin-only PATCH for global theme-settings
    │   └── [locale]/                Localized Next.js application routes
    │       ├── layout.tsx           Root locale layout, Lexend font, SSR ThemeSettings hydration
    │       ├── (marketing)/         Public India Advertisement landing page (/)
    │       ├── (dashboard)/dashboard/
    │       │   ├── page.tsx         Dashboard overview (KPIs, analytics, recent activity)
    │       │   ├── reviews/         Reviews management module
    │       │   ├── reports/         Reports & moderation analytics module
    │       │   ├── notifications/   Notifications table & detail sheet
    │       │   ├── help-center/     Help Center & FAQs
    │       │   └── settings/        Account, authentication, billing, notifications,
    │       │                        overview, payment, profile, security, shipping, theme
    │       ├── (auth)/              sign-in, sign-up, forgot-password, otp
    │       └── (errors)/errors/     unauthorized, forbidden, not-found,
    │                                internal-server-error, maintenance-error
    ├── collections/
    │   ├── Media.ts                 Upload collection (avatars, logos, assets)
    │   └── Users.ts                 Auth collection (roles, displayName, avatar, billing/shipping)
    ├── globals/
    │   └── ThemeSettings.ts         Global theme configuration persisted in PostgreSQL
    ├── seed/
    │   ├── index.ts                 CLI seeder entrypoint (`pnpm seed`)
    │   └── users.ts                 Default admin, vendor, customer + heera9331@gmail.com admin
    ├── components/
    │   ├── brand-logo.tsx           Shared BrandLogoMark & BrandSidebarIcon
    │   ├── landing/                 Landing navbar, announcement bar, discovery, roles, pricing, footer
    │   ├── layout/                  AppSidebar, CommandMenu, ProfileDropdown, sidebar-data
    │   ├── payload/                 AdminLogo, AdminIcon, CitySelectField (district selector)
    │   ├── shared/                  DataTable, GridPagination, QrCodeSvg
    │   ├── ui/                      shadcn/ui + Base UI primitives
    │   └── ...                      Dialogs, sheets, breadcrumbs, forms, media picker, theme-toggle
    ├── config/ & configs/           Site metadata, navigation, landing copy, theme presets, user forms
    ├── context/                     ThemeSettingsProvider, SearchProvider, NotificationsProvider, RbacProvider
    ├── data/
    │   ├── india-locations.ts       Static India country, 36 States/UTs & 794 districts dataset
    │   └── ...                      Local feature preview data (ecommerce reviews/reports, notifications, users)
    ├── features/
    │   ├── dashboard/               Overview charts, KPI cards, analytics tab
    │   ├── notifications/           Notifications data table & columns
    │   ├── reports/                 Reports feature module
    │   ├── reviews/                 Reviews feature module
    │   └── settings/                Profile, billing/shipping (shadcn Select), payment, security, global theme
    ├── i18n/                        next-intl request & routing setup
    ├── lib/
    │   ├── theme-settings.ts        SSR getGlobalThemeSettings() + normalizeThemeSettings()
    │   ├── rbac/                    RBAC helpers & types
    │   └── utils.ts                 Shared utilities (`cn`, etc.)
    ├── providers/                   next-themes ThemeProvider
    ├── schemas/                     Shared Zod schemas (e.g., user.schema.ts)
    └── styles/                      globals.css & theme.css (Tailwind v4 + CSS variables)
```

## Placement Rules
- **Routes only in `src/app/`**: Keep route files thin; delegate feature UI to `src/features/`.
- **Payload CMS schemas in `src/collections/` and `src/globals/`**: Register every collection/global in `src/payload.config.ts` and regenerate `src/payload-types.ts` via `pnpm generate:types`.
- **Custom Payload UI components in `src/components/payload/`**: Export cleanly and regenerate `src/app/(payload)/admin/importMap.js` via `pnpm generate:importmap`.
- **Business features in `src/features/<domain>/`**: Keep components, hooks, schemas, types, and feature configs grouped inside their feature module.
- **Reusable primitives in `src/components/`**: Avoid embedding business domain logic in `src/components/ui/`.
- **Configuration in `src/config/` & `src/data/`**: Separate static datasets (`india-locations.ts`), presets (`themes.ts`), and navigation (`navigation.ts`) from UI components.
