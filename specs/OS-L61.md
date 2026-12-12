# OS-L61 · Phone data in More

Repo: `lemma` · Lane: roadmap · one approval · builder: Control (`owner-setup-control`)

## Current state

After lemma-android AB47 the Canary has one launcher icon, and Phone data (Health Connect, Screen time and IMSc mail settings) opens only from its long-press menu. Owner, 12 Dec 2026: "Yes add Phone data in More". The native side is lemma-android task A29 (`phoneDataOpen`; `lifeCapabilities` unchanged).

## Specification

Done:
- Flag `phoneDataEntry` in `src/flags.ts`, default off and on with Beta testing (betaDefaults).
- With the flag on, More lists **Phone data**, subtitle "Health Connect, screen time and mail on this phone", a phone icon and a chevron, directly under Life, in the older look and in v12. It appears only when the Android host advertises `phoneDataOpen` and its `lifeCapabilities` reply reports a phone data source (`health`, `usage` or `imap`) with `available: true`, which only the Canary does; on the web, iOS, the community app or an older Canary it is absent (no dead row).
- Tapping it calls `phoneDataOpen` once (a second tap while one is pending does nothing). `{ok: true}` stays on More; any failure shows the toast "Could not open Phone data. Try again."
- Unit tests: the row is absent with the flag off, on the web, and when the capability is missing or false; present under Life when both hold; a tap calls the method once; a failure shows the toast.
- Record in `docs/current/OS-L61.md`.
- PR title `OS-L61 Phone data in More`, body line 1 `Task: OS-L61 · Agent: owner-setup-control`.
Tests: typecheck, lint and the affected unit tests; the PR gate runs its e2e shard.
Scope: `src/flags.ts`, `src/features/browser-hub/**`, `src/platform/**`, `tests/unit/**`, `tests/e2e/**`, `docs/current/OS-L61.md`
Not: other More rows, Settings › Integrations, the native screen. No skipping, retrying or loosening tests; no new dependencies.
