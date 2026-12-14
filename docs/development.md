# Development

## Stack

- React Native + React Native Web
- Vite + TypeScript
- React Router
- Supabase Auth and PostgreSQL
- Capacitor for Android and iOS packaging
- Vercel for the web build

## Requirements

- Node.js 22+
- npm
- A Supabase project for authenticated/database-backed development

## Environment

Copy `.env.example` to `.env.local` and set:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

The application also recognises the previous `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` names during migration. New deployments should use the Vite-prefixed names.

The publishable key is intended for application clients. Never expose a service-role key through a Vite variable or commit secrets.

## Commands

- `npm install` — install dependencies
- `npm run dev` — local Vite development server
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript validation
- `npm run build` — production web build
- `npx cap sync` — sync the built web application into native projects

## Application structure

- `src/main.tsx` — Vite browser entry point
- `src/native` — shared React Native application, screens, routing and auth
- `src/native/catalog.ts` — discovery catalogue content
- `supabase/migrations` — database migrations
- `android` / `ios` — native Capacitor projects when generated

Add new application screens under `src/native`. Do not introduce Next.js pages or a separate browser-only application.

## Database migrations

Migrations live in `supabase/migrations`. Use the Supabase CLI to link a project and apply migrations. Review every migration before applying it to production. Do not edit migrations that have already been applied to a shared database; add a new migration instead.

## Deployment

Connect this GitHub repository to the intended Vercel project and use `main` as the production branch. Configure the two Vite-prefixed Supabase environment variables in the relevant Vercel environments. Preview deployments should use a non-production Supabase project or isolated data.

A successful GitHub build confirms the source compiles; it does not prove a Vercel project is linked or deployed. Confirm the deployment commit in Vercel after each production push.
