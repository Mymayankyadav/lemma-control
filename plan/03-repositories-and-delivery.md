# 03 · Repositories, interfaces and delivery

Four repositories, one APK. The split follows one rule: **mechanism is public, personal configuration and keys are private.** Almost nothing needs to be private *code*: the generic browser kit, the gateway, the parsers and the MCP server are all public. What is private is which sites you connect, how you parse your institute's pages, the policies tuned to your life, the signing key and the backups.

![Repositories and artifacts](diagrams/repos-artifacts.svg)

## 1. Responsibilities

| Repo | Visibility | Owns | Never contains |
|---|---|---|---|
| `lemma` | public (existing) | The React app (web, iPad, Android workspace), Supabase migrations and Edge Functions (including all MCP profiles), the TypeScript `PlatformPort`, **contracts** (JSON Schemas for device commands, results, site recipes and policies), **design tokens** and their generators, docs | Android project (after cutover), signing keys, personal recipes |
| `lemma-browser` | public (new) | "Lemma Browser Kit": a Kotlin Android library on GeckoView and selected Android Components. The everyday browser (tabs, history, bookmarks, downloads, prompts, media), profiles, the agent runtime for Watch and Drive (page maps, trusted input, tabs), the rule engine, approval and hand-over UI, the guard extension, the recipe runtime for lookups, the sanitiser, test fixtures and a sample app | Supabase code, Lemma data access, anything personal |
| `lemma-android` | public (new, history imported from `lemma/android`) | The Android app: Capacitor host, existing Java plugin and services, new Kotlin modules (gateway, intake, health, usage, mail, session), integration of the browser kit, the `community` flavour | Personal recipes or policies, signing keys |
| `lemma-private` | private (new) | The `personal` Gradle module (recipes, policies, IMSc configuration, private parsers), release assembly and signing, canary builds, encrypted backups, runbooks | Credentials committed to git (secrets live in GitHub environment secrets or on your PC) |

### Why not fewer repos?

Two repos (everything Android in one) would be simpler to wire, and is a reasonable fallback. Four repos keep three properties you asked for: the browser kit can be tested and bumped on its own (GeckoView ships every four weeks), the Android app's CI never needs the web app's 900-test suite, and the private repo stays tiny, which keeps private CI minutes low (private runners are also smaller: 2 vCPU and 8 GB against 4 vCPU and 16 GB for public repositories).

## 2. Module map

### `lemma` (additions only)

```
contracts/                      ← new top-level folder
  schemas/device-command.schema.json
  schemas/device-result.schema.json
  schemas/site-recipe.schema.json
  schemas/life-tools.schema.json      ← inputs of the eight life tools, including browser steps (shared by gateway and kit)
  schemas/site-rules.schema.json      ← action classes, decisions, site groups, presets
  fixtures/…                          ← valid and invalid examples used by all three repos' tests
  generate.mjs                        ← emits TS types (src/contracts) and Kotlin data classes (artifact)
src/platform/port.ts            ← PlatformPort interface + capability discovery
src/features/life/**            ← Life hub (Activity, Mail, Web, Memory; Money stays in src/features/money)
src/features/security/**        ← Security centre, approvals, What it saw
src/features/oauth-consent/**   ← /oauth/consent page for Supabase's OAuth server
src/data/life/**                ← live and demo adapters
supabase/migrations/*_life_*.sql
supabase/functions/mcp/life-profile.ts
supabase/functions/life-sync/**
supabase/functions/capture/**
scripts/tokens/kotlin.mjs       ← design-tokens.json → LemmaTokens.kt
```

### `lemma-browser`

```
browser-core/      GeckoRuntime owner, ProfileManager (personal · private · ai:*), session settings, updates check
browser-shell/     everyday browser: toolbar and Ask bar, tabs tray, history and bookmarks (Room), downloads,
                   prompts, media and picture-in-picture, find in page, share, app links, settings
agent/             AgentRuntime for Watch and Drive: PageMapper (from the extension), StepRunner (trusted touch
                   and key input), TabsController, Collector, ViewChanges, session state machine
rules/             RuleEngine (pure Kotlin): classes, decisions, site groups, presets, merge order, signed rules
approvals-ui/      driving band, approval sheet, Your-turn prompt, take-over handling, stop
lookups/           RecipeRuntime (open · wait · extract · follow), readability fallback, ResultBuilder
guard-extension/   built-in WebExtension (blocking webRequest, native messaging "lemma_guard", page maps,
                   view changes) + Kotlin host side
sanitiser/         field allowlists, caps, URL scrub, sensitive-field redaction, untrusted envelope, injection markers
memory-signals/    on-device history analysis that proposes categorised memories
testing/           fixture web server, recorded pages, checkout and payment fixtures, injection corpus,
                   hidden "Place order" traps, state-changing-GET traps
sample/            tiny host app for development
```

Public interfaces the app implements: `CommandSource` (steps and lookups from the gateway), `ResultSink`, `AuditSink`, `RuleStore` (signed rules), `ApprovalStore`, `MemorySink`, `ThemeProvider`. The kit never talks to Supabase.

### `lemma-android`

```
app/          Application, MainActivity (Capacitor BridgeActivity), BrowserActivity (own task, launcher alias,
              hosts Watch and Drive), LookupService (unattended lookups, foreground), receivers;
              existing Java code moves here unchanged
bridge/       LemmaNativePlugin (existing Java) + Kotlin extensions for life methods
gateway/      device identity and keys, local approvals, command intake (Realtime/FCM), verification, routing, upload, audit
intake/       LemmaNotificationListener (absorbs MoneyNotificationListener), activity parsers, OTP filter, outbox
health/       Health Connect daily aggregates
usage/        UsageStats daily aggregates
mail/         IMAP index and on-demand bodies (only if decision D7 says IMAP)
external/lemma-browser   ← git submodule at a tag, Gradle included build
artifacts.lock           ← pinned versions and SHA-256 of lemma's web bundle, contracts and tokens
```

Flavours: `community` (public CI; no private module; `applicationIdSuffix ".canary"` for side-by-side installs) and `personal` (only compiled in `lemma-private`).

### `lemma-private`

```
personal/            Gradle module: recipes/*.yaml, rules/default-groups.yaml and presets, imsc/config.json, private parsers
release/assemble.sh  checkout lemma-android@tag + submodules, inject personal module, build, sign, verify
.github/workflows/   canary.yml (nightly from lemma-android main), release.yml (on tag), backup.yml (weekly)
ops/                 runbooks: kill-switch drill, key rotation, token revocation, restore drill, incident log
```

## 3. Interfaces between repos

| From → to | What | How it is pinned | How it is checked |
|---|---|---|---|
| `lemma` → `lemma-android` | Web bundle (`dist-android/lemma`, built with `vite build --mode android`) | `artifacts.lock`: version + SHA-256 | Gradle task downloads the release asset, verifies the hash and the build-provenance attestation (`gh attestation verify`), unpacks into assets |
| `lemma` → `lemma-android` | Contracts (schemas, fixtures, generated Kotlin) | same lock file | Kotlin contract tests run every fixture through the generated parsers |
| `lemma` → `lemma-android`, `lemma-browser` | `LemmaTokens.kt` generated from `design-tokens.json` | same lock file | Snapshot test of generated values; contrast test of key pairs |
| `lemma-browser` → `lemma-android` | The kit source | git submodule at a release tag; Gradle `includeBuild` | CI builds both; bumping the submodule is a reviewed PR |
| `lemma-android` → `lemma-private` | Source at a tag | tag name in `release.yml` input | Reproducible build check: the `community` part of a personal build must match the public tag's source |
| web bundle ↔ native bridge | Plugin methods | `bridgeVersion` integer in both | Startup check: if the bundle needs a newer bridge than the APK provides, the dependent features hide and Settings says "Update the app" (never a crash) |

## 4. CI per repo

| Repo | On pull request | On main / tag | Runner |
|---|---|---|---|
| `lemma` | existing `fast-gate` and `scope`, plus contract schema tests and the life MCP size budget | existing deploys; new **`publish-artifacts`** (nightly and on dispatch): web bundle, contracts, tokens → release `web-YYYY.MM.DD` with `SHA256SUMS` and `actions/attest-build-provenance` | public (free) |
| `lemma-browser` | JVM unit tests (rule engine tables), lint, instrumentation tests on an emulator against the fixture server (checkout and payment traps, injection corpus, guard, trusted input, profiles) | tag → GitHub Release notes; daily Renovate check for GeckoView/AC versions (security releases as priority PRs, shipped within 48 hours), auto-merged when the full suite passes | public (free) |
| `lemma-android` | Java/Kotlin unit tests, lint, contract tests, `assembleCommunityDebug`, emulator smoke (app boots, bridge methods, session start/stop with a fake gateway), APK size budget, Gradle dependency verification | tag → source release (no APK) | public (free) |
| `lemma-private` | — | nightly canary (signed with the canary key), release on tag (release key), weekly encrypted backup | private (about 500–700 minutes a month) |

`lemma`'s CI changes are Owner `rules:` PRs (`.github/**` is protected). New repos get a slim `AGENTS.md` (template in `templates/AGENTS-template.md`) with the same habits: PR as the claim, CI merges on green plus Ready, protected paths, no new dependency without your decision, and **required review for security-sensitive paths** (guard extension, rule engine, approvals UI, gateway verification, recipes).

## 5. Signing and release

Today `lemma`'s public `android.yml` signs with `ANDROID_KEYSTORE_BASE64` and publishes `Lemma.apk` on public GitHub Releases. The plan moves this in two steps without changing the app you install.

1. **Phase 0 (no app change).** `lemma-private/release.yml` checks out `lemma` at a tag, builds `android/` exactly as `android.yml` does, signs with the **same key** in a GitHub *environment* restricted to tags (environments and their secrets are available to private repositories on GitHub Pro; required reviewers are not, so the tag restriction is the gate). It publishes to a *private* release. You install once over the current app to prove it upgrades in place. Then an Owner `rules:` PR in `lemma` removes the release job and the two secrets.
2. **End of Phase 1 (cutover), after 14 days of canary parity.** `release.yml` switches its source from `lemma/android` to `lemma-android` at a tag. Same application id, same key, `versionCode` continues above the last public build. Cutting over early keeps the period with two Android copies short; new features stay behind flags.

**Safer option (decision D10):** sign on your PC instead. Private CI produces an unsigned, attested APK; `release/sign-local.sh` verifies the attestation and hash, signs with the key that never leaves your PC, and verifies with `apksigner`. Slower, but no key in any cloud.

**Canary:** nightly from `lemma-android` main, `io.github.mymayankyadav.lemma.canary`, a separate canary key, installed next to the real app and signed in to the same account. All risky work (browser, gateway) is lived with on canary first.

**Developer verification:** Google's verification applies in four countries from 30 Sep 2026 and is planned to reach other countries from 2027; ADB installs are exempt and a free limited-distribution account (up to 20 devices) exists for students and hobbyists. Register the package name and both signing certificates under that free account before it reaches India, so updates keep installing normally.

## 6. Moving `android/` out of `lemma`

| Step | Repo | What happens | Guard |
|---|---|---|---|
| 1 | — | Wait for N296 (Money) to merge; it changes `android/` heavily | Avoids a three-way move |
| 2 | `lemma-android` | Import `android/` and its build scripts with history (`git filter-repo --path android/ --path scripts/android-*.mjs … `), restore the Capacitor config, build `community` against the pinned web bundle | Builds the same app as `lemma` does |
| 3 | `lemma-android` | Port `tests/unit/android/*` (shell invariants: package id, start path, forbidden permissions) to Gradle/JUnit tests | Same invariants, new home |
| 4 | `lemma-private` | Canary pipeline from `lemma-android` main | Side-by-side install, no risk to the real app |
| 5 | both | Native changes now go only to `lemma-android`; `lemma/android` accepts only bug fixes, each forward-ported by the same PR author | A `scope` rule in `lemma` (Owner `rules:` PR) blocks new features under `android/` |
| 6 | `lemma-private` | Release source switches to `lemma-android` (cutover) | You install over the current app; data is kept because the package, key and WebView origin (`https://localhost/lemma/`) are unchanged |
| 7 | `lemma` | Owner `rules:` PR deletes `android/`, `android.yml` and the Android-only tests; `build:android` stays (it produces the web bundle) | Pages and Supabase pipelines unaffected |

**Keep the WebView origin identical** (`androidScheme: https`, host `localhost`, start path `/lemma/`). Pad drafts, the offline cache and other device-local data live under that origin; changing it would silently empty them.

## 7. Versions

| Thing | Scheme |
|---|---|
| Web bundle | `web-YYYY.MM.DD[.n]`, immutable release assets |
| Contracts | `contracts-<major>.<minor>`; additive changes bump minor; a breaking change needs a new major and both versions accepted for one release |
| Browser kit | semver tags `v0.x` until the first AI-session release, then `v1.x` |
| Android app | `versionName 3.<minor>.<patch>`; `versionCode` continues above the last public build |
| Bridge | integer `bridgeVersion`, incremented by any new native method |

## 8. Licences

GeckoView and Android Components are MPL-2.0: you may ship them in a closed or open app; if you modify an MPL file you must publish that file's source. The plan modifies none. Add an "Open-source licences" screen in Settings (generated from Gradle metadata). `lemma` has no licence file today; choose one for `lemma-browser` (MPL-2.0 matches its dependencies) or keep all rights reserved.
