# Android client (skeleton)

Native Android client planned with Kotlin + Jetpack Compose.

Security requirements:
- Store the API key encrypted with Android Keystore-backed encryption.
- Never log request headers or API key values.
- Use Android Storage Access Framework for APK selection and export destinations.
- Compute SHA-256 with streaming input, not by loading large files entirely into memory.
- Use OkHttp/Retrofit in the native layer; never expose the key through a WebView JavaScript bridge.
- Ask for explicit confirmation before any standard VirusTotal upload.

This folder is an architecture placeholder, not yet a compilable Gradle project.
