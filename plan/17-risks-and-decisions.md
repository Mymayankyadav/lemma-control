# 17 · Decisions, open questions and risks

Decision numbers here (D1–D20) are this package's own. Lemma's earlier decisions are cited with their source, for example "release-plan D11" for the rule that new Android dependencies need your approval.

## 1. Your decisions

| ID | Decision | Recommendation | Needed by | Status |
|---|---|---|---|---|
| D1 | Browser engine | GeckoView with selected Android Components in the one Lemma APK; Fenix fork as fallback | Phase 0 | **Decided 1 Dec 2026** |
| D2 | Navigation | Option A: Today · Study · Calendar · Life · Progress; your Option B kept behind `osNav` to try | Phase 2 | Open |
| D3 | Workspace host | Keep Capacitor; add native modules; `PlatformPort` in front | Phase 1 | Open (recommended yes) |
| D4 | Toolkit for native browser screens | Jetpack Compose (Mozilla's newer components and Fenix use it; tokens map cleanly) | Phase 4 | Open |
| D5 | New Android dependencies (release-plan D11 rule) | Approve as a set: GeckoView, the Android Components listed in `05-lemma-browser.md` §2, Room, Kotlin coroutines, Compose if D4 | Phase 0 | Open |
| D6 | Life MCP sign-in | Supabase Auth's OAuth 2.1 server (beta, free) with Lemma grants; hashed grant links as fallback | Phase 3 | Open |
| D7 | IMSc mail | Gmail API if Google-hosted; otherwise IMAP on the phone with Angus Mail | Phase 6 (discover in Phase 0) | Waiting for O1 |
| D8 | Gmail OAuth app | Publish to production without verification (one warning screen, no 7-day token expiry); `gmail.readonly` only | Phase 2 | Open |
| D9 | Swiggy and Zomato | Apply for builder access; until then notifications, lookups and Drive; never connect their MCPs directly to a chat | Phase 0 (apply) | Open |
| D10 | Release signing | Private CI environment restricted to tags (simplest); or sign on your PC so the key never touches a cloud | Phase 0 | Open |
| D11 | One Supabase project for everything | Yes: one auth, one Inbox, RLS joins; revisit at 350 MB | Phase 2 | Open (recommended yes) |
| D12 | Backup destination | Encrypted private release assets kept 90 days, plus a quarterly copy you keep | Phase 0 | Open |
| D13 | Health and screen time | Opt-in, daily aggregates only, off by default | Phase 6 | Open (recommended yes) |
| D14 | Android developer verification | Register the package and both certificates under the free limited-distribution account when it opens in India | 2027 | Watch |
| D15 | Licence for `lemma-browser` | MPL-2.0, matching GeckoView and Android Components | Phase 0 | Open |
| D16 | Ask bar paid mode | Off; use "open Claude with the question typed" first; turn on later with a monthly cap if you want answers inside the browser | Phase 5 | Open |
| D17 | Default Drive preset | Research (read, navigate, tabs, search typing, collect); a chat's request may suggest another preset that you confirm | Phase 5 | Open |
| D18 | `cart` on Commerce sites | Ask me (reversible, but it signals intent and some sites act on it) | Phase 5 | Open |
| D19 | Profile Drive uses | Your own browsing profile (you are watching), with banking, payment and government sites blocked for the AI | Phase 5 | Open (recommended, as agreed 1 Dec) |
| D20 | Save Drive collections | Ask in the Inbox first; switch to "save without asking" later if it gets tedious | Phase 5 | Open |

## 2. Open questions

| ID | Question | How to answer | Affects |
|---|---|---|---|
| O1 | Where is IMSc mail hosted? | MX lookup, the webmail page, how the Gmail app added it (30 min) | D7, Phase 6 |
| O2 | Can lookups render off-screen on HyperOS? | Spike B1 | Lookups with the phone locked |
| O3 | Does Supabase's OAuth server accept Client ID Metadata Documents, and when will Claude and ChatGPT require them? | Docs and a test client | D6 |
| O4 | Will Swiggy grant builder access for personal use? | Apply | OS-L22 |
| O5 | How large is the APK with GeckoView? | Spike B2 | Size budget |
| O6 | Would Google add Lemma to the passkey privileged-apps list? | Optional: submit the form | Passkeys |
| O7 | How long does a Claude chat stay usable in a long Drive or Watch session? | Measure in Phase 5 | Page-map size, re-attach design |
| O8 | Do Claude's and ChatGPT's apps keep 25-second tool calls alive reliably? | Test tool in Phase 3 | `next` wait length |

## 3. Risks

| ID | Risk | Likelihood · impact | Mitigation | Fallback |
|---|---|---|---|---|
| R1 | Trusted input or the request guard does not work as planned in GeckoView (spikes B3, B4) | Low · high | Spikes before Phase 4; GeckoView's own touch path is how real touches arrive; rules can be pushed into the extension so blocking decisions are synchronous | Fenix fork (more control), or Drive limited to navigation, reading and typing |
| R2 | GeckoView API changes every four weeks | Medium · medium | Public API with deprecations; Renovate; full instrumentation suite | Pin a version for a cycle (never past a security release) |
| R3 | The classifier misses a state-changing button | Medium · medium | The guard holds unknown requests; review-page post-check; trap suite grows with each miss | You see it on the sheet or in What it saw |
| R4 | Changes sent over an already-open WebSocket or WebRTC channel are invisible to the guard | Low · medium | Element classification, review-page detection, payment gateways blocked, orders always your turn | Mark such sites "Ask for everything" |
| R5 | A page's hidden instructions steer Claude (prompt injection) | High · limited by design | Rules cap what a steered model can do; outside sites and other typing are Ask with the exact URL or data shown; hidden text is removed | Stop; review What it saw |
| R6 | Approval fatigue | Medium · medium | Defaults keep sheets rare; per-session "allow on this site"; concrete data on every sheet | Presets per task |
| R7 | The chat's other connectors act on injected text | Medium · medium | A "Lemma Drive" project with only Lemma connectors | Set other connectors' write tools to ask |
| R8 | Sites challenge or flag automated use | Medium · low | Real input at human pace, in your own browser, while you watch; lookups rate-limited; no CAPTCHA solving | Do that step yourself |
| R9 | Free-plan limits (database, egress, pausing) | Low · medium | Budgets and reports (`16-costs-and-operations.md`) | Supabase Pro |
| R10 | Supabase's OAuth server changes while in beta | Medium · low | Thin consent page; hashed grant links remain | Grant links until it settles |
| R11 | Developer verification blocks installs from 2027 | Medium · high | Register early (D14); ADB installs are exempt | Install with ADB |
| R12 | HyperOS stops FCM or background work | High · low | Autostart and battery settings; Drive and Watch run in the foreground anyway | Open Lemma to continue |
| R13 | A GeckoView zero-day | Medium · high | 48-hour update rule; fewer features; content sandbox; no saved cards in AI-reachable sites | Stop all AI access; use another browser until patched |
| R14 | A stolen, unlocked phone | Low · high | Screen lock, app lock for rule changes, revoke from the iPad | `lost-phone.md` |
| R15 | Long sessions fill the chat's context | High · low | Capped page maps, `sinceLast`, collections stored in Lemma | Attach a new chat |
| R16 | Agent-written code in security paths has subtle bugs | Medium · high | Invariant tests, two-layer tests, a reviewer that did not write the code, your review, monthly red-team runs | Flags off |
| R17 | No passkeys in the Lemma browser | Certain · low | Password plus 2-step on those sites | O6 |
| R18 | Money N296 lands late and delays the Android move | Medium · medium | Phases 0, 2 and 3 do not depend on it | Start Phase 4 work in `lemma-browser`'s sample app |

## 4. Choices made in this plan that you might want to revisit

- **No accessibility service.** Drive controls only Lemma's browser. Driving other apps would need Android's accessibility service, which is far more powerful and harder to limit.
- **Your own profile for Drive.** Convenient and matches "handing my phone to someone"; the Blocked-for-AI group carries the risk. A separate AI profile is easy to add later.
- **No in-app AI model.** Saved filters run instantly on the phone; anything smarter comes from your chat. An on-device model can be added later without changing the rules.
