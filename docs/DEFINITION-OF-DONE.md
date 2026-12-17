# Definition of Done — India Advertisement

Every feature, Payload schema update, or UI change is complete only when the following checks pass:

## 1. Functionality & Data Integrity
- Primary user flows work end-to-end across Web, Tablet, and Mobile viewports (`320px` to `1440px+`).
- Empty, loading, error, and success states are implemented and verified.
- Forms validate inputs with Zod (`React Hook Form` on client; `zod` in route handlers / Payload hooks).
- State/district selectors correctly source India states (36) and districts (794) from `src/data/india-locations.ts` and filter districts when state changes.
- Payload access control enforces role boundaries (`admin`, `vendor`, `customer`), using `overrideAccess: false` on user-scoped Local API calls.

## 2. Schema, Seeding & Code Generation
- If Payload collections, fields, or globals changed:
  - `pnpm generate:types` updated `src/payload-types.ts` cleanly.
  - Database schema pushes/migrations apply cleanly against PostgreSQL (`DATABASE_URL` / `DATABASE_URI`).
  - `pnpm seed` runs idempotently without errors.
- If Payload Admin components or custom field components changed:
  - `pnpm generate:importmap` updated `src/app/(payload)/admin/importMap.js`.

## 3. UI, Accessibility & Theming
- Renders cleanly in both Light and Dark themes and respects global `theme-settings` presets.
- Keyboard navigation works for dialogs, drawers, dropdowns, tables, and `shadcn/ui` Select fields.
- Meets WCAG 2.2 AA contrast and interactive label/ARIA standards.
- Branding (`BrandLogoMark`, `AdminLogo`, `AdminIcon`) and `next/image` asset paths (`next.config.ts` `localPatterns`) work without console warnings or runtime image errors.

## 4. Verification Commands
- `pnpm exec tsc --noEmit` exits cleanly with zero TypeScript errors.
- `pnpm build` completes cleanly (SSR, App Router routes, Payload Admin bundle).
- Touched source files pass ESLint checks cleanly (`pnpm exec eslint <modified-files>`).

## 5. Documentation
- Relevant docs under `docs/` stay synchronized with implemented routes, collections, globals, and workflows.
