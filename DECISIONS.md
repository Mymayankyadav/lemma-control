# Decisions

Recorded by Control on Mayank's word. Product decisions carried over from `lemma-private/DECISIONS.md` and the plan's `17-risks-and-decisions.md`.

## Operating decisions (4 December 2026)

| ID | Decision |
| --- | --- |
| OP1 | New coordination system per `RULES.md` v1.0; board #5 and the grant protocol retired |
| OP2 | Agents (Dot, Codex, chats) write as the crew account; only Mayank's account writes to `lemma-control` |
| OP3 | Owner gates are only: phone checks, secrets/signing/release, turning a feature on, product decisions, spending |
| OP4 | 🔒 tasks merge on two independent reviews; no per-PR Owner code review. Reviewer model GPT-6.2 Sol Max (Mayank, 5 Dec 2026, to save usage; was GPT-6.2 Astra Max) |
| OP5 | OS-L6 (core #1943) hold released: additive migration, tables unused until flags are on |
| OP6 | Chat window 30 min; Codex caps 4 builders, 3 reviewers |
| OP7 | Core bugs get one of every three builder slots |
| OP8 | The crew account is `mayankyadav1999`: Write on `lemma`, `lemma-android`, `lemma-browser`; no access to `lemma-control` or `lemma-private` |

Mayank confirmed OP1–OP7 as written on 4 December 2026.

## Product decisions that still apply

| ID | Decision |
| --- | --- |
| D1 | GeckoView is the engine |
| D3 | Keep Capacitor as the workspace host; native modules behind PlatformPort |
| D4 | Jetpack Compose for native screens |
| D5 | GeckoView, the selected Mozilla Android Components (plan §05.2), Room, Kotlin coroutines and Compose are approved dependencies |
| D6 | OAuth for Life MCP clients runs through Supabase Auth's OAuth 2.1 server, with Lemma's own consent page (Mayank, 5 Dec 2026). Owner step: turn the OAuth server on in the Supabase dashboard and set the consent page URL |
| D10 | Sign production APKs in protected private GitHub Actions with the original release identity, from Owner-controlled tags only. Local signing (P7) not selected |
| D12 | Weekly encrypted backups; private release assets kept 90 days; quarterly copy with Mayank |
| D15 | MPL-2.0 for `lemma-browser` |
| P1-canary | The canary environment accepts the `main` branch only |
| B6-profiles | Personal browsing stays Standard; Strict AI lookup runs lazily in a separate Android process with separate Gecko storage (approved 2 Dec) |
| B6/B7-tabs | Required flows: an authorised AI session can open tabs in its own session; the user can attach an AI to a selected tab via explicit transfer into an isolated AI tab, with visible control state and Take back / Stop (2 Dec) |
| B7-marker | Kotlin Android Gradle plugin marker resolves from Maven Central, same version and pin (3 Dec) |
| BETA-FLAGS | Beta testing shows every feature (Mayank, 5 Dec 2026). Each new feature flag in core `src/flags.ts` defaults off in `FLAG_DEFAULTS` and is `true` in `betaDefaults`, which a device uses when Settings › Beta testing is on. Normal installs keep the defaults until the feature's Harden. Browser and Android features have no flags: they reach testers in the beta app |
| D2 | Navigation Option A is the default when `osNav` is on; Option B stays selectable in Settings › Beta while testing (Mayank, 5 Dec 2026). OS-L13 unparked, built in OS-F2 |
| D7 | IMSc mail comes in through the phone route: A12, read-only IMAP on the phone, with Eclipse Angus Mail approved for it (Mayank, 5 Dec 2026). Built in AF2; the Owner checks the real account on the phone after merge |
| D8 | `life-sync` covers all four sources: Gmail index (read-only), YouTube search cache, arXiv saved queries, GitHub activity (Mayank, 5 Dec 2026). OS-L12 and the morning brief OS-L24 built in OS-F2. Owner step after merge: the Google, YouTube and GitHub keys as Supabase secrets |
| D13 | Health Connect (sleep, steps, exercise) and screen-time aggregates, each off until the user turns it on, one row per day (Mayank, 5 Dec 2026). The Health Connect client library is approved for A13. A13 and A14 built in AF2 |
| O4 | Swiggy and Zomato are skipped for the beta; revisit after it (Mayank, 5 Dec 2026). OS-L22 parked. Deliveries reach Lemma from order notifications and order mail |
| BETA-APP | The beta is a separate app beside the current one: the canary (`io.github.mymayankyadav.lemma.canary`, P4), built from `lemma-android` main and signed with its own canary key, not the production key (Mayank, 5 Dec 2026) |
| GH-PRO | GitHub Pro not now (Mayank, 5 Dec 2026): CI stays at 20 concurrent jobs |
| BETA6 | Retired: Android #6 (beta integration build) is closed and the beta upstream watcher is removed from `lemma-private` (4 Dec) |
| Deps-4dec | Approved dependencies: B4 GeckoView and `kotlin-stdlib` at the spike's pins; B7 `junit:junit` for tests; A15 the Android Gradle plugin, Kotlin, Compose UI and foundation, and `activity-compose` for its fixture (4 Dec) |
| Scope-4dec | Scope widened: B1 `sample/**`; B3 `sample/**` and `testing/**`; B6 `sample/**`; B7 `browser-core/**`, `sample/**` and `settings.gradle`; B11 `settings.gradle` (4 Dec) |

## Open product decisions (owner queue)

None open (5 Dec 2026).
