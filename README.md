# Tinaye Wayne Entertainment

Single-brand entertainment platform centred on Tinaye Wayne's multi-arts career: comedy, acting, films, series, short-form productions, stories and hosted live experiences. Guest performers and external event organisers are managed centrally by Tinaye's team; they are not vendors and do not receive platform dashboards.

## One shared application

- **UI:** React Native components with React Native Web
- **Web tooling:** Vite + TypeScript
- **Native packaging:** Capacitor for Android and iOS
- **Backend:** Supabase PostgreSQL, Auth and Storage (shared integration)
- **Web hosting:** Vercel, serving the Vite `dist/` directory

The application is intentionally a single React Native component tree. Vite bundles it for browsers; Capacitor packages that same bundle inside native Android and iOS shells. This avoids maintaining a separate Expo UI and a separate web UI.

## Development

```bash
npm install
npm run dev
```

Production web build:

```bash
npm run typecheck
npm run build
```

## Native projects

Android and iOS native projects are generated from the shared web bundle:

```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

For iOS on macOS:

```bash
npm run build
npx cap add ios
npx cap sync ios
npx cap open ios
```

GitHub Actions workflow **Build Android APK** creates an installable debug APK and publishes it to `public/downloads/tinaye-wayne-latest.apk`. Trigger it manually from Actions. The public download page is `/apps`.

The iOS build requires macOS/Xcode. An unsigned IPA can be generated for specialist sideloading workflows, but ordinary iPhone installation requires valid Apple signing and provisioning. A jailbroken device may support additional installation methods; this is device- and iOS-version-dependent.

## Product conventions

- Only use the `main` branch.
- Never commit secrets or signing credentials.
- Guest performers are centrally managed collaborators, not platform users or vendors.
- Demo catalogue data and simulated actions remain clearly labelled until real Supabase services and payment providers are connected.
- Enforce access control and entitlements on the backend; never trust client-side role flags.
