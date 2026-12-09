# Tinaye Wayne Entertainment

A single-owner entertainment platform centred around Tinaye Wayne's multi-arts career and personal brand. The catalogue spans comedy, acting, films, series, short-form productions, stories and hosted live experiences. Guest performers and event organisers are managed centrally by Tinaye's team; they do not receive platform dashboards or vendor accounts.

## Applications
- Web: Next.js App Router, React 19 and TypeScript (src/)
- Mobile: Expo + React Native + Expo Router (apps/mobile/)
- Hosting: Vercel for web
- Database/auth: Supabase PostgreSQL and Supabase Auth (shared integration planned)
- Payments: Paynow (planned)

The native application is a separate Expo project, not a React Native + Vite app. Video delivery and livestreaming will use a provider-neutral adapter; Supabase Storage is not a transcoding or livestream service.

## Local development
Web: Node.js 22+, npm install, configure .env.local, then npm run dev.
Mobile: cd apps/mobile && npm install && npx expo start.

## Native installers
The EAS configuration supports an Android preview APK and an iOS preview IPA. See apps/mobile/README.md. Initialise the Expo project, commit its EAS project ID, configure signing credentials and add the EXPO_TOKEN GitHub Actions secret. Then run Build mobile installers from GitHub Actions.

The Android APK is published to public/downloads/tinaye-wayne-latest.apk; /apps is the download information page. The iOS IPA is attached to the corresponding GitHub Release. A signed IPA is not universally installable: device provisioning and a valid signing/distribution method are required.

## Quality checks
- npm run lint
- npm run typecheck
- npm run build
- cd apps/mobile && npm install && npm run typecheck

## Project conventions
- The only working branch is main; do not create additional branches.
- Never commit credentials or service-role/payment secrets.
- Database changes must be versioned in supabase/migrations with RLS enabled.
- Enforce permissions and entitlements on the server.
- Demo fixtures and simulated actions are allowed during product review but must never be represented as real payments.
- This is a single-brand application. Guest performers and hosted event organisers are managed records, not platform users or vendors.