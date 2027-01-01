# Android builds

HARDAX VT Intelligence uses Capacitor 9 to package the existing React/Vite client for Android.

## Automated APK releases

A Git tag matching `vMAJOR.MINOR.PATCH` starts `.github/workflows/release-android.yml`.

The workflow:
- verifies that the tag matches `package.json` version;
- installs the exact npm dependency tree and runs the security audit;
- builds the Vite web assets with the correct root-relative paths for the Android WebView;
- generates and syncs the Android project with Capacitor;
- compiles an installable debug APK;
- publishes the APK, SHA-256 checksum and installation notes as a GitHub prerelease.

## Versioning

Always bump `package.json` and the visible version in `src/App.tsx` together. Only tag a commit after the `main` validation workflow is green.

## Signing status

The prerelease APK uses Gradle's standard debug signing key. It is suitable for installation and device testing, not for a production Play Store release. A production signing keystore must never be committed. It should be stored as protected GitHub Actions secrets and used only after the release process and key custody are finalized.

## Security

- API keys must never be committed or logged.
- Android network requests currently use the web client transport; validate VirusTotal connectivity and CORS behavior on a physical device.
- APK uploads to VirusTotal require explicit confirmation.
