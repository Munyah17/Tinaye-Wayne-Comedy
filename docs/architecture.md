# Architecture

## Application runtime

The product is a single React Native component tree shared across browser and native shells.

- React Native provides the application UI.
- React Native Web renders the same components in browsers.
- Vite is the sole web development and production build system.
- React Router handles client-side navigation.
- Capacitor packages the same built web application for Android and iOS.
- Vercel serves the Vite `dist/` output from the Git-connected production branch.

There is no separate Next.js runtime or second web UI. New screens and interactions belong in `src/native`; `src/main.tsx` is the browser entry point.

## Supabase

- PostgreSQL is the source of truth for profiles, catalogue, orders, subscriptions, events, ticket inventory, entitlements and financial records.
- Supabase Auth manages identity in the shared application.
- The browser uses the Supabase publishable key with Row Level Security enabled.
- Supabase Storage holds artwork and ordinary documents.
- Privileged operations must be enforced by database policies or trusted server-side functions, never by client-side UI checks alone.
- SQL migrations are append-only once applied to a shared or production database.

The current schema includes member profiles. Catalogue, commerce, ticketing, subscriptions, media processing and admin operations still require their own schemas, RLS policies and trusted workflows before they can be treated as production features.

## Payments

Paynow is the initial payment provider. The application should create an internal order and payment attempt before redirecting the customer. A verified provider callback and server-side status confirmation are required before fulfilment. Fulfilment must be idempotent.

## Video

Video processing, playback and livestreaming require a specialist provider behind a provider-neutral service boundary. Supabase Storage is suitable for artwork and ordinary files, not a complete transcoding/live-video pipeline.

## Security principles

- Never expose Supabase service-role credentials to the browser.
- Use the publishable key in browser clients with RLS enabled.
- Validate privileged mutations in trusted server-side functions.
- Verify identity and authorization for protected resources.
- Store money as integer minor units (USD cents).
- Store timestamps in UTC.
- Record audit events for privileged and financial actions.
