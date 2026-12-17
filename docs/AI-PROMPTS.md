# AI Engineering Prompts — India Advertisement

Use these prompts when delegating implementation tasks so new features match the codebase, Payload CMS 3 architecture, and `AGENTS.md` standards.

## 1. Add a Payload Collection & Seed Data
```text
Read AGENTS.md, docs/ARCHITECTURE.md, docs/CODING-STANDARDS.md, and src/payload.config.ts.
Implement the `<collection>` collection in src/collections/<Collection>.ts:
- Follow role access rules (admin | vendor | customer) and never use overrideAccess: true for user-facing mutations.
- Reuse INDIA_STATES and getDistrictsForIndiaState from src/data/india-locations.ts (with CitySelectField if state/district fields exist).
- Register the collection in src/payload.config.ts.
- Add an idempotent seeder helper in src/seed/.
- Run `pnpm generate:types`, `pnpm generate:importmap`, `pnpm exec tsc --noEmit`, and `pnpm build`.
```

## 2. Build a Dashboard or Public Directory Feature
```text
Read docs/PRODUCT.md, docs/PROJECT-STRUCTURE.md, docs/DESIGN-SYSTEM.md, and docs/DEFINITION-OF-DONE.md.
Implement <feature> inside src/features/<feature>/ with a thin route in src/app/[locale]/...
Requirements:
- Keep Server Components as the default; isolate interactive UI in Client Components.
- Use shadcn/ui primitives (Select instead of native select) and semantic CSS tokens (no hardcoded hex values).
- Pass `user` + `overrideAccess: false` when calling Payload Local API on behalf of a signed-in user.
- Support loading, empty, error, and success states in both light and dark themes.
- Verify with `pnpm exec tsc --noEmit` and `pnpm build`.
```

## 3. Wire an Auth or Settings Form to Payload
```text
Inspect src/collections/Users.ts, src/schemas/user.schema.ts, and src/features/settings/.
Connect <form> using React Hook Form + Zod to Payload endpoints while:
- Keeping country fixed to India (IN) and state/district options synced via src/data/india-locations.ts.
- Preserving dark/light theme compatibility and accessible field errors.
- Verifying with `pnpm exec tsc --noEmit` and `pnpm exec eslint <changed files>`.
```

## 4. Pre-Commit Review Checklist
```text
Review changed files against docs/DEFINITION-OF-DONE.md:
1. Confirm Server/Client boundaries, Zod validation, and Payload access checks (`overrideAccess: false`).
2. Confirm no native <select> or duplicate UI helpers were introduced.
3. Run `pnpm generate:types` (if schema changed), `pnpm exec tsc --noEmit`, and `pnpm build`.
```
