# Tinaye Wayne mobile app

Expo + React Native audience application. It is intentionally separate from the Next.js web app and uses the same future Supabase services.

## Local development

```bash
cd apps/mobile
npm install
npx expo start
```

## EAS builds

1. Create/sign in to an Expo account and run `npx eas-cli@latest init` from this directory.
2. Add the generated Expo project ID to `app.json` under `expo.extra.eas.projectId`.
3. Configure Android signing credentials with EAS. For iOS, configure an Apple Developer signing team and provisioning profile.
4. Add the repository secret `EXPO_TOKEN` in GitHub Actions.
5. Run the **Build mobile installers** workflow. Android preview builds produce an installable APK; iOS preview builds produce a signed IPA when valid Apple signing credentials are configured.

The Android APK is published to `public/downloads/tinaye-wayne-latest.apk` by the workflow. The IPA is attached to the corresponding GitHub Release. iOS installation still requires a compatible signing/distribution method and a device provisioned for that build; a jailbreak alone does not make every IPA installable.

## Scope

Audience-facing discovery, viewing entry points, live experiences and account areas. Admin and operational management remain in the web application. Current catalogue entries are demo fixtures until the shared Supabase services are integrated.
