# Architecture

## Product shape

One Next.js application contains the public entertainment experience, customer account area, administrative dashboard and server-side application endpoints. Business domains are kept modular inside the application; independently deployed services are not introduced without a demonstrated need.

## Runtime and hosting

- Vercel hosts the Next.js application and provides Git-based deployments from `main`.
- Next.js App Router Server Components are the default for read-heavy pages.
- Route Handlers and Server Actions perform server-side mutations.
- Long-running work and provider webhooks must be designed around the execution limits of the selected Vercel plan.

## Supabase

- PostgreSQL is the source of truth for profiles, catalogue, orders, subscriptions, events, ticket inventory, entitlements and financial records.
- Supabase Auth manages identity.
- `@supabase/ssr` stores and refreshes sessions through secure cookies.
- Supabase Storage holds artwork and ordinary documents.
- Row Level Security protects exposed tables. Server-side authorization remains mandatory for privileged operations.
- SQL migrations are append-only once applied to a shared or production database.

## Payments

Paynow is the initial payment provider. The application creates an internal order and payment attempt before redirecting the customer. A verified provider callback and server-side status confirmation are required before fulfilment. Fulfilment must be idempotent.

## Video

Video processing, playback and livestreaming are behind a provider-neutral service boundary. Supabase Storage is suitable for artwork and ordinary files, not a complete transcoding/live-video pipeline. A specialist provider will be selected when video implementation begins and its costs can be evaluated.

## Security principles

- Never expose Supabase service-role credentials to the browser.
- Use the publishable key in browser clients with RLS enabled.
- Validate every mutation on the server.
- Verify identity and authorization for protected resources.
- Store money as integer minor units (USD cents).
- Store timestamps in UTC.
- Record audit events for privileged and financial actions.
