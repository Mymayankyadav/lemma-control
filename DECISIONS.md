# Decisions

Recorded by Control on Mayank's word. Product decisions carried over from `lemma-private/DECISIONS.md` and the plan's `17-risks-and-decisions.md`.

## Operating decisions (4 December 2026)

| ID | Decision |
| --- | --- |
| OP1 | New coordination system per `RULES.md` v1.0; board #5 and the grant protocol retired |
| OP2 | Agents (Dot, Codex, chats) write as the crew account; only Mayank's account writes to `lemma-control` |
| OP3 | Owner gates are only: phone checks, secrets/signing/release, turning a feature on, product decisions, spending |
| OP4 | 🔒 tasks merge on two independent GPT-6.2 Astra Max reviews; no per-PR Owner code review |
| OP5 | OS-L6 (core #1943) hold released: additive migration, tables unused until flags are on |
| OP6 | Chat window 30 min; Codex caps 4 builders, 3 reviewers |
| OP7 | Core bugs get one of every three builder slots |

(Control: confirm OP5–OP7 with Mayank in step 0 of setup and edit if he changed them.)

## Product decisions that still apply

| ID | Decision |
| --- | --- |
| D1 | GeckoView is the engine |
| D3 | Keep Capacitor as the workspace host; native modules behind PlatformPort |
| D4 | Jetpack Compose for native screens |
| D5 | GeckoView, the selected Mozilla Android Components (plan §05.2), Room, Kotlin coroutines and Compose are approved dependencies |
| D10 | Sign production APKs in protected private GitHub Actions with the original release identity, from Owner-controlled tags only. Local signing (P7) not selected |
| D12 | Weekly encrypted backups; private release assets kept 90 days; quarterly copy with Mayank |
| D15 | MPL-2.0 for `lemma-browser` |
| P1-canary | The canary environment accepts the `main` branch only |
| B6-profiles | Personal browsing stays Standard; Strict AI lookup runs lazily in a separate Android process with separate Gecko storage (approved 2 Dec) |
| B6/B7-tabs | Required flows: an authorised AI session can open tabs in its own session; the user can attach an AI to a selected tab via explicit transfer into an isolated AI tab, with visible control state and Take back / Stop (2 Dec) |
| B7-marker | Kotlin Android Gradle plugin marker resolves from Maven Central, same version and pin (3 Dec) |

## Open product decisions (owner queue)

| ID | Question | Blocks |
| --- | --- | --- |
| D2 | Navigation Option A or B | OS-L13 |
| D6 | OAuth through Supabase Auth's OAuth server | OS-L15 → OS-L16, OS-L14, OS-L18, OS-L21 |
| D7 | IMSc mail route (Gmail API or IMAP on phone) | A12 |
| D8 | Which integrations `life-sync` covers | OS-L12 → OS-L24 |
| D13 | Health Connect and screen-time collection | A13, A14 |
| O4 | Swiggy/Zomato builder access | OS-L22 |
| BETA6 | Is Android #6 (beta integration build) still wanted? | Android #6 |
