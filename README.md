# Tinaye Wayne Comedy

A comedian-led entertainment and monetisation platform centred around Tinaye Wayne, built for Zimbabwe and an international audience.

## Stack

- **Application:** Next.js App Router, React 19 and TypeScript
- **Hosting:** Vercel
- **Database:** Supabase PostgreSQL
- **Authentication:** Supabase Auth with cookie-based SSR sessions
- **File storage:** Supabase Storage for artwork and documents
- **Payments:** Paynow (planned integration)

Video delivery and livestreaming will use a provider-neutral adapter. Supabase Storage is not treated as a video transcoding or livestream service.

## Local development

Requirements: Node.js 22 or later and npm.

1. Clone the repository.
2. Copy `.env.example` to `.env.local`.
3. Create a Supabase project and fill in the project URL and publishable key.
4. Install dependencies: `npm install`.
5. Apply database migrations using the Supabase CLI: `npx supabase db push`.
6. Start the application: `npm run dev`.

## Quality checks

- `npm run lint`
- `npm run typecheck`
- `npm run build`

## Project conventions

- The only working branch is `main`.
- Do not create additional branches or force-push.
- Never commit credentials, `.env.local`, service-role keys or payment secrets.
- All database changes must be versioned in `supabase/migrations`.
- Enable Row Level Security on exposed tables.
- Enforce permissions and entitlements on the server; never trust browser-supplied payment status.
- Build complete, persistent features incrementally. Do not ship mock data as production functionality.

See `docs/architecture.md` and `docs/development.md`.
