# 14 · Roadmap

Nine phases. Each ends with something you can use, and every feature ships behind a flag that is off until you turn it on. Item IDs refer to `work-items/` (`OS-L` = `lemma`, `B` = `lemma-browser`, `A` = `lemma-android`, `P` = `lemma-private`).

![Roadmap](diagrams/roadmap.svg)

The dates are indicative. Agents can work on several repos at once; the real limit is your review time and the days of living with each feature on canary.

## Phase 0 · Foundations (2 weeks)

**Goal:** keys out of public CI, decisions made, the four browser questions answered before anything depends on them.

| Track | Items |
|---|---|
| Private release with the same key, then signing removed from public CI | P1, P2, then OS-L5 (Owner `rules:` PR) |
| Weekly encrypted backup | P3 |
| Shared contracts, published artifacts, Kotlin tokens, `PlatformPort` | OS-L1, OS-L2 (Owner `rules:` PR), OS-L3, OS-L4 |
| Browser spikes | B5 (repo), B1 (off-screen lookups), B2 (size and versions), B3 (trusted input), B4 (request guard) |
| Discovery (30 minutes each) | Where IMSc mail is hosted (D7); Supabase OAuth server and CIMD (O3); apply for Swiggy builder access (O4); developer-verification registration status (D14) |

**Exit:** you installed the privately signed APK over today's app and kept your data; B3 and B4 say "works" (if either fails, see `17-risks-and-decisions.md` R1 before Phase 4); decisions D1–D10 are recorded.

## Phase 1 · Android canary and cutover (3 weeks + 2 weeks of living with it)

**Goal:** the Android app lives in `lemma-android`, builds in public CI, and your real app is released from there.

| Items | Notes |
|---|---|
| A1, A2, A3 | Import with history, port the shell tests, pin the web bundle |
| P4 | Nightly canary next to the real app |
| P6 | Cutover after 14 days of canary parity |
| OS-L25 | `scope` rule: no new features under `lemma/android` (Owner `rules:` PR) |

**Needs:** Money N296 merged (it changes `android/` heavily). Phases 0, 2 and 3 do not wait for it; if N296 slips, Phase 1 starts the day it merges.

**Exit:** the real app is built from `lemma-android`; `lemma/android` is frozen.

## Phase 2 · Life data, no AI (4 weeks, parallel with Phase 1)

**Goal:** the Life hub shows your real orders, mail and seminars. No AI can reach any of it yet.

| Items | Notes |
|---|---|
| OS-L6, OS-L7, OS-L8, OS-L9 | Migrations L1, L3, L4, L5 with SQL tests |
| OS-L10, OS-L11, OS-L13 | Life hub, Today's Life card (absorbing Money's row once both are on), navigation Option A/B |
| OS-L12 | `life-sync`: Gmail index, YouTube, arXiv, GitHub |
| A4, A10 | One notification listener (Money tests unchanged), activity outbox |
| A5 | Device keys, including the rules-signing key |

**Flags:** `life`, `osNav`. **Exit:** a week of real activity and mail in the hub; Money's tests pass unchanged.

## Phase 3 · Life MCP, read-only (3 weeks)

**Goal:** Claude and ChatGPT can read your life context through OAuth, and you can see every read.

| Items | Notes |
|---|---|
| OS-L15 | OAuth consent page (Money adopts it for D-MCP-1) |
| OS-L16 | `life_context`, `life_search`, `life_get`, `propose`, `access(status, stop)` |
| OS-L14 | Security centre, What it saw, Stop all |

**Flags:** `lifeMcp`. **Exit:** Claude answers "what's arriving today and which seminars are this week?" from Lemma; every call has a "What it saw" line; Stop works from the iPad.

## Phase 4 · Everyday browser (5 weeks)

**Goal:** Lemma Browser is good enough to be your daily browser.

| Items | Notes |
|---|---|
| B6, B7, B8, B9, B10 | Profiles, shell and tabs, history and bookmarks, downloads and prompts and media, password filling |
| A7, A15 | `BrowserActivity`, launcher alias, default-browser option; native theme and fonts |
| B18 (first half) | Ask bar without a chat: opens Claude with your question typed |

**Flags:** `browser`. **Exit:** two weeks of daily use on canary; the parity checklist passes (`15-testing-and-quality.md` §4); Google sign-in and staying signed in proven on the POCO.

## Phase 5 · Claude drives and watches (7 weeks)

**Goal:** the brief's "Done means": Claude compares a kettle across tabs, you approve one add-to-cart, it stops at checkout, and a hidden "Place order" trap fails.

| Track | Items |
|---|---|
| Rules and enforcement | B11 (rule engine), B12 (page maps), B13 (network guard), B16 (classifier and trap suite) |
| Driving | B14 (step runner, tabs, pause on touch), B15 (band, approval sheet, Your turn), A8 (session host), A6 (gateway), A9 (bridge) |
| Cloud | OS-L17 (migrations L2, L8), OS-L18 (`browser_read`, `browser_act`, Drive requests), OS-L19 (site rules editor) |
| Watch, Ask, collect | B17 (Watch), B18 (Ask bar with an attached chat), B19 (collect), OS-L20 (collections and memory categories) |

**Flags:** `browserDrive`, `browserWatch`, `askBar`. Rule engine, guard and classifier PRs need a second review (yours) even when CI is green.

**Exit:** the acceptance run in `15-testing-and-quality.md` §6 passes on the POCO and is recorded.

## Phase 6 · Unattended: lookups, mail, health, screen time (4 weeks)

| Items | Notes |
|---|---|
| OS-L21, B20, A11, P8 | `lookup`, recipes, lookup profiles, `LookupService` |
| OS-L22 | Swiggy and Zomato read-only proxy, only if access is granted (O4) |
| A12 | IMSc mail over IMAP, only if D7 says IMAP |
| A13, A14 | Health Connect and screen-time aggregates |

**Flags:** `lifeLookups`, `lifeImap`, `lifeHealth`, `lifeUsage`.

## Phase 7 · Memory and intelligence (4 weeks)

| Items | Notes |
|---|---|
| B21 | Memories from browsing, proposed by category on the phone |
| OS-L23 | `gte-small` embeddings and blended memory search (migration L7) |
| OS-L24 | Morning brief and weekly review that combine study, calendar and life |

**Flags:** `memorySignals`, `lifeBriefing`.

## Phase 8 · Harden (3 weeks, can overlap Phase 6)

- Independent review of the rule engine, guard, classifier and gateway against `04-security-model.md` (a fresh agent that did not write them, then you).
- Drills: kill switch, revoke this phone, key rotation, restore from backup, a GeckoView security update shipped within 48 hours.
- Budgets measured on the POCO: size, cold start, step latency, battery.
- Owner PRs turn on the flags you want by default.
- OS-L26 deletes `lemma/android` (Owner `rules:` PR).

## Flags

| Flag | Where | Turns on |
|---|---|---|
| `life` | web `src/flags.ts` | Life hub, Today's Life card |
| `osNav` | web | Today · Study · Calendar · Life · Progress (Option B selectable in Settings › Beta while testing) |
| `lifeMcp` | server capability + web | Life MCP profile, Security centre |
| `browser` | Android `BuildConfig` + web | Lemma Browser, launcher icon |
| `browserDrive`, `browserWatch`, `askBar` | Android + server capability | Drive, Watch, Ask with an attached chat |
| `lifeLookups`, `lifeImap`, `lifeHealth`, `lifeUsage`, `memorySignals`, `lifeBriefing` | Android + web | As named |

Web flags follow Lemma's existing `FLAG_DEFAULTS`; native flags are Gradle `BuildConfig` fields with the same names. Server-side capabilities use Lemma's existing release-capability pattern, so a flag on an old app cannot reach a server feature that is still off.

## What to do first (this week)

1. Decide D1–D3 and D10 (`17-risks-and-decisions.md`).
2. Create `lemma-private` and run P2 (same key, private release); install over the current app.
3. Run the 30-minute discoveries.
4. Hand B5 and B3 to an agent: trusted input is the one technical question that decides how good Drive can be.
