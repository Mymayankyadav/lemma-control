# `lemma-android` work items (A)

Public repo: the Android app, moved from `lemma/android` with history. Builds the `community` flavour in public CI; only `lemma-private` builds and signs the `personal` flavour. 🔒 = needs your review.

## A1 Import `android/` with history

Stage: Android · Status: open · Needs: N296 merged, D3 · Assigned: —
Done = The repo contains `android/` and its build scripts with history (git filter-repo), builds the `community` flavour against the pinned web bundle, keeps the package id and the WebView origin `https://localhost/lemma/`.
Tests: `assembleCommunityDebug`; the app boots on the emulator; an origin test.
Scope: the import, settings.gradle, docs/current/A1.md.
Not: Behaviour changes.

## A2 Shell invariant tests and CI

Stage: Android · Status: open · Needs: A1 · Assigned: —
Done = `lemma/tests/unit/android/*` ported to Gradle and JUnit (package id, start path, forbidden permissions); CI runs unit tests, lint, an emulator smoke test, the APK size budget and dependency verification.
Tests: The ported invariants fail when broken on purpose.
Scope: app/src/test/**, .github/workflows/ci.yml (from `templates/ci/lemma-android-ci.yml`), docs/current/A2.md.
Not: New features.

## A3 `artifacts.lock` and bridge version

Stage: Android · Status: open · Needs: A1, OS-L2 · Assigned: —
Done = A Gradle task downloads the pinned web bundle, contracts and tokens, checks SHA-256 and the provenance attestation, and unpacks them; at start-up a `bridgeVersion` check hides features that need a newer bridge and Settings says "Update the app".
Tests: Wrong hash fails the build; bridge mismatch hides a test feature without a crash.
Scope: buildSrc or gradle/artifacts.gradle.kts, artifacts.lock, bridge version check, docs/current/A3.md.
Not: Web code.

## A4 One notification listener

Stage: Life data · Status: open · Needs: A1 · Assigned: —
Done = `LemmaNotificationListener` replaces `MoneyNotificationListener` with a router. Money's parser, fixtures and its 105 synthetic cases pass byte-for-byte. Activity parsers for Zepto, Blinkit, Swiggy, Zomato, Amazon and Flipkart run behind `life`. OTP and sign-in patterns are dropped.
Tests: Money's suite unchanged; activity parser fixtures; OTP drop test.
Scope: intake/**, the manifest entry, docs/current/A4.md.
Not: SMS (stays Money-only).

## A5 Device keys 🔒

Stage: Life data · Status: open · Needs: A1 · Assigned: —
Done = An EC P-256 device key in Android Keystore (StrongBox when available) registered with `app_devices`; results are signed; a separate rules-signing key needs biometric or device-credential authentication for every use.
Tests: Key creation; per-use authentication requirement; signatures verify against the server's test vectors.
Scope: gateway/keys/**, docs/current/A5.md.
Not: Command handling.

## A6 Gateway 🔒

Stage: Drive · Status: open · Needs: A5, OS-L17 · Assigned: —
Done = Commands arrive over Realtime (only while a session or lookup window is active) and FCM (`access_request`, `drive_request`, `command_pending`, `stop`); each is checked for expiry, nonce, session, grant and policy epoch, routed to the kit, and its result signed and uploaded.
Tests: A fake server exercises every rejection path; the Stop drill.
Scope: gateway/**, the messaging service, docs/current/A6.md.
Not: Rule decisions (the kit).

## A7 Browser activity and launcher icon

Stage: Browser · Status: open · Needs: B7 · Assigned: —
Done = `BrowserActivity` in its own task with picture-in-picture, the **Lemma Browser** launcher alias, default-browser intent filters for http and https, links from the workspace, and Search "Go to…".
Tests: Intent tests; manifest test.
Scope: app/browser/**, the manifest, docs/current/A7.md.
Not: Browser features (the kit).

## A8 Watch and Drive host 🔒

Stage: Drive · Status: open · Needs: A6, B14, B15 · Assigned: —
Done = The session setup sheet; the Realtime connection tied to the browser being visible; screen kept on while Claude drives; pause on leaving or locking; `RuleStore` and `ApprovalStore` implementations; the attach line with Open Claude and Copy.
Tests: Background → paused; attach flow against a fake gateway.
Scope: app/browser/session/**, docs/current/A8.md.
Not: Server code.

## A9 Bridge methods for Life

Stage: Drive · Status: open · Needs: A1, OS-L4 · Assigned: —
Done = The methods in `08-android-native.md` §2, typed on the web side through `PlatformPort`; `bridgeVersion` +1. `rulesSet` opens the app lock and signs on the phone.
Tests: Contract tests on both sides of the bridge.
Scope: bridge/**, docs/current/A9.md.
Not: Screens.

## A10 Activity outbox

Stage: Life data · Status: open · Needs: A4 · Assigned: —
Done = An encrypted, owner-bound outbox for activity records (Money's pattern), uploaded with a network constraint, structured fields and a hash only.
Tests: Outbox schema test (no raw text; U9).
Scope: intake/outbox/**, docs/current/A10.md.
Not: Money's outbox.

## A11 Lookup service

Stage: Unattended · Status: open · Needs: A6, B20, B1 · Assigned: —
Done = A `specialUse` foreground service for lookup windows with an ongoing notification and Stop; off-screen rendering if B1 succeeded, otherwise a small visible sheet or "Unlock to let Claude read".
Tests: Window start from the notification; Stop; expiry.
Scope: app/lookup/**, docs/current/A11.md.
Not: Recipes.

## A12 IMSc mail over IMAP (only if D7 says IMAP)

Stage: Unattended · Status: blocked · Needs: D7, D5 (Angus Mail) · Assigned: —
Done = Read-only IMAP with `BODY.PEEK`, no SMTP code; index sync to the same rows as Gmail; bodies on demand in an encrypted 7-day cache; the password typed into a native dialog and kept in Keystore-encrypted storage.
Tests: Against a local IMAP test server; a CI search proving no credential leaves the module (I9).
Scope: mail/**, docs/current/A12.md.
Not: Sending mail.

## A13 Health Connect aggregates

Stage: Unattended · Status: open · Needs: A1, D13 · Assigned: —
Done = Sleep, steps and exercise read only after you turn Health on; optional background and history permissions; the privacy activity; one row per day uploaded.
Tests: Health Connect test data; permission-denied paths.
Scope: health/**, docs/current/A13.md.
Not: Heart rate unless you add it.

## A14 Screen-time aggregates

Stage: Unattended · Status: open · Needs: A1, D13 · Assigned: —
Done = Usage access requested only when you turn it on; a daily job totals minutes by app category and for apps you list; one row per day per category and listed app.
Tests: Usage fixtures; permission-denied paths.
Scope: usage/**, docs/current/A14.md.
Not: Anything about what happens inside apps.

## A15 Native theme and fonts

Stage: Browser · Status: open · Needs: OS-L3, D4 · Assigned: —
Done = `LemmaTokens` drive the native theme in every family and mode; Compose (or Views) building blocks for the browser's screens; TTF fonts subset to Latin; the native screens follow the app's theme choice and the system Day/Night.
Tests: Screenshot tests in Warm Paper and Warm Graphite; contrast check on key pairs.
Scope: app/theme/**, res/font/**, docs/current/A15.md.
Not: New colours.
