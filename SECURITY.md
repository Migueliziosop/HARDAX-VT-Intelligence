# Security Policy

## API keys

- Never commit a VirusTotal API key, access token, password, or private configuration.
- The web client keeps the key in React memory only. This reduces persistence but does not make a browser-entered key secret from extensions, injected scripts, developer tools, or a compromised device.
- Do not deploy this client as a public multi-user service with personal API keys. A public deployment requires a separately secured backend, authentication, rate limiting, and secret management.
- Do not paste API keys into GitHub Issues, pull requests, screenshots, or logs.

## APK uploads

VirusTotal submissions may be shared with VirusTotal and its community according to the account and service terms. The app must never upload a selected file without an explicit confirmation.

## Reporting a vulnerability

Do not publish API keys, private APKs, personal data, or exploit details in a public issue. Contact the repository owner privately through GitHub's security reporting feature if it is enabled.