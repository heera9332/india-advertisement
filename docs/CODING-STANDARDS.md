# Coding Standards — India Advertisement

## Module System & TypeScript
- **ESM Package**: `package.json` uses `"type": "module"`. Ensure scripts, configs, and CLI tooling work cleanly under ESM (`tsx` scripts use Payload's CLI conventions).
- **Strict TypeScript**: Avoid `any`; derive types from Zod schemas (`z.infer<...>`) and generated Payload types (`src/payload-types.ts`).
- **Explicit Imports**: Use `@/*` for `src/*` and `@payload-config` for `./src/payload.config.ts`.

## Next.js 16 & React Conventions
- Follow `AGENTS.md`: Server Components are the default; add `'use client'` only when browser hooks, forms, dialogs, or interactive state are required.
- Route handlers (`src/app/api/**/route.ts`) must validate payloads with Zod and authenticate requests explicitly (`payload.auth({ headers })`).
- Keep `src/proxy.ts` clean so `/api`, `/admin`, `/_next`, and `/_vercel` bypass `next-intl` locale rewrites.

## Payload CMS 3 & Database Rules
- Register new collections (`src/collections/`) and globals (`src/globals/`) in `src/payload.config.ts`.
- Whenever invoking Payload Local API (`payload.find`, `payload.create`, `payload.update`, `payload.delete`) on behalf of an authenticated request, always pass `user` and `overrideAccess: false` so access rules are never accidentally bypassed.
- Restrict privileged mutations explicitly (e.g., `Users.role` `hasMany: false`, `saveToJWT: true`, admin-only updates except first-user bootstrap or guarded seed context `context.allowSeedRole`; `ThemeSettings` updates restricted to `role === 'admin'`).
- After modifying collections, globals, or Payload custom UI components (`src/components/payload/`), run:
  - `pnpm generate:types`
  - `pnpm generate:importmap`
- Keep seed scripts (`src/seed/`) idempotent so running `pnpm seed` repeatedly never creates duplicates or errors.

## Styling & Component Rules
- Use `shadcn/ui` primitives and Tailwind CSS v4 semantic CSS tokens (`bg-background`, `text-foreground`, `border-border`, etc.).
- Use `shadcn/ui` `Select` (never raw `<select>`) for country, state, and district/city forms.
- Source Indian states and districts exclusively from `src/data/india-locations.ts` (`INDIA_STATES`, `getDistrictsForIndiaState`).
- Support Dark/Light/System mode on every page and component without hardcoded hex colors.
- Do not put business logic or mock datasets directly inside `src/app/` page files; keep feature code under `src/features/<feature>/`.

## Validation, States & Dependencies
- Use React Hook Form + Zod (`src/schemas/`, `src/features/*/schemas/`) for form validation.
- Every view must cleanly render loading, empty, error, and success states.
- Do not install new npm dependencies without a clear product requirement and justification.
