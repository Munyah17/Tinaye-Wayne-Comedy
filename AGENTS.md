# Tinaye Wayne TV

## Positioning
This is a **creative art platform** — Tinaye Wayne's original films, comedy, series and live work.
It is NOT an events-promotion site, blog, or record label. Write copy about the art and its
audience; avoid framing features (including paid banner placements) as event/tour/campaign promotion.

## Workflow
- Vite + react-native-web in `src/native/`; `npm run build`, deploys via push to `main` on Vercel.
- Header logo renders `/logo.png` from `public/` with a text fallback — file still pending from user.
- Payments: `/checkout?item=X&amount=N` screen talks to Vercel functions in `api/`
  (`paynow-initiate`, `stripe-checkout`, `paynow-result`). Needs env vars
  `PAYNOW_INTEGRATION_ID`, `PAYNOW_INTEGRATION_KEY`, `STRIPE_SECRET_KEY` (see `.env.example`);
  endpoints return "not configured" until set. Mobile-chrome breakpoint is 1024px
  (hamburger + bottom nav below it, desktop nav + footer above).

## Android build (local)

Toolchain on this machine: JDK 21 at `C:\Program Files\Android\openjdk\jdk-21.0.13.1`,
Android SDK at `C:\Users\3D\android-sdk` (platform android-35, build-tools 34-37),
Gradle 8.11.1 unpacked at `C:\Users\3D\Tools\gradle-dist\gradle-8.11.1`.

```bash
npm run build && npx cap sync android
cd android
JAVA_HOME="C:\Program Files\Android\openjdk\jdk-21.0.13.1" \
ANDROID_HOME="C:/Users/3D/android-sdk" \
/c/Users/3D/Tools/gradle-dist/gradle-8.11.1/bin/gradle.bat assembleDebug
# APK -> android/app/build/outputs/apk/debug/app-debug.apk
# Publish: copy to public/downloads/tinaye-wayne-latest.apk and push to main
```

Note: `android/local.properties` (sdk.dir) is gitignored — recreate it locally
as `sdk.dir=C:/Users/3D/android-sdk` if missing.
