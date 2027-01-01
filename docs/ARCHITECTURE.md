# Architecture and contracts

## Modules
- `web`: React PWA presentation and browser adapter.
- `android`: native Kotlin presentation, secure key store, SAF and network adapter.
- `contracts`: shared API/report field specification (to be extracted as the project grows).

## Data rules
1. Preserve the complete VirusTotal JSON response.
2. Keep normalized fields separate from raw response.
3. Distinguish `NOT_FOUND` (HTTP 404) from `UNAUTHORIZED` (401), `QUOTA_EXCEEDED` (429), `NETWORK_ERROR`, and other failures.
4. A hash lookup never triggers an upload automatically.
5. A rescan is a separate explicit user action.
6. Report timestamps must preserve UTC and original Unix values where supplied.
7. Missing attributes are `not_available`, never guessed.

## Report envelope (planned)
```json
{
  "schema_version": "1.0",
  "tool": {"name": "HARDAX VT Intelligence", "version": "0.1.0"},
  "query": {"sha256": "...", "queried_at": "...", "source": "VirusTotal API v3"},
  "status": "found",
  "normalized": {},
  "raw_virustotal": {},
  "errors": []
}
```

## Security boundary
A browser-only application cannot make a user-entered API key truly secret from the browser runtime. This starter keeps it in memory and avoids persistent storage, but production web hosting should use a secured backend-for-frontend proxy. Android will use native encrypted storage.
