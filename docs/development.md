# Development

## Requirements

- Node.js 22+
- npm
- A Supabase project for authenticated/database-backed development

## Environment

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

The Supabase publishable key is intended for application clients. Never put a service-role key in a `NEXT_PUBLIC_*` variable or commit secrets.

## Commands

- `npm install` — install dependencies
- `npm run dev` — local development
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript validation
- `npm run build` — production build

## Database migrations

Migrations live in `supabase/migrations`. Use the Supabase CLI to link a project and apply migrations. Review every migration before applying it to production. Do not edit migrations that have already been applied to a shared database; add a new migration instead.

## Deployment

Connect this GitHub repository to Vercel and select `main` as the production branch. Add the three environment variables above to the appropriate Vercel environments. Preview deployments must use a non-production Supabase project or isolated data.

No Vercel project or Supabase project is provisioned by committing this source code. Those account-level connections require the project owner's authorization.

