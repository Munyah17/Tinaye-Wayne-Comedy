# Development

## Current product-development phase: demo mode

Until the complete product experience and user journeys are reviewed, use realistic mock data and demo content throughout the customer-facing and admin interfaces.

- Populate discovery pages and dashboards with coherent sample films, specials, series, sitcoms, episodes, shorts, skits, creators, live streams, replays, events, orders and transactions.
- Implement simulated interactions for workflows such as content creation, editing, scheduling, publishing, purchases, rentals, ticket bookings and live-stream access.
- Where practical, simulated actions should update the visible interface and preserve state during the demo session so the experience is interactive rather than a collection of static screens.
- Keep demo fixtures and simulation logic clearly separated from production service integrations so they can be replaced cleanly later.
- Do not represent mock records, simulated payments, simulated access entitlements or simulated streaming as real production activity.
- Do not make premature changes to Supabase schemas, production data, payment gateways, storage or video/live-stream infrastructure solely to support the demo phase.
- Continue refining complete customer, admin and managed-content workflows before beginning production integration.

This is a temporary development approach, not a change to the intended production architecture. Production functionality must later use persistent data, server-enforced permissions and real provider integrations.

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
