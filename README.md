# Tinaye Wayne Comedy

A comedian-led entertainment and ticketing platform for Zimbabwe and an international audience.

## Technology

- Next.js App Router, React and TypeScript
- Vercel for application hosting and Git-based deployments
- Supabase PostgreSQL, Auth and Storage
- Paynow for Zimbabwe-first payments

## Development

1. Install Node.js 22 or later.
2. Copy `.env.example` to `.env.local` and configure Supabase credentials.
3. Install dependencies with `npm install`.
4. Start the development server with `npm run dev`.

See `docs/` for architecture, setup and implementation notes.

## Project rules

- Use `main` as the only development branch.
- Do not commit secrets or `.env.local`.
- Use versioned SQL migrations for database changes.
- Enforce authorization and entitlements on the server and with database Row Level Security.
- Never treat a payment redirect as proof of payment.
