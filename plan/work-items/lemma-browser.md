# `lemma-browser` work items (B)

Public repo, Kotlin library "Lemma Browser Kit". Every PR runs unit tests, lint and emulator instrumentation against the fixture server. 🔒 = needs your review.

## B1 Spike: lookups with the screen off

Stage: Foundations · Status: open · Needs: B5 · Assigned: —
Done = A sample-app experiment answers, with numbers, whether a GeckoView session renders and runs scripts off-screen on your POCO (HyperOS, Android 16) through a virtual display or off-screen surface, and for how long with the screen locked.
Tests: The experiment's code and logs.
Scope: spikes/b1/**, docs/spikes/B1.md.
Not: Production code.

## B2 Spike: versions and size

Stage: Foundations · Status: open · Needs: B5 · Assigned: —
Done = The GeckoView and Android Components versions (same release train) and the module list are chosen; the `arm64-v8a` APK size with the shell modules is measured; a size budget with 10 % headroom and Gradle dependency verification are set.
Tests: Size report in CI.
Scope: spikes/b2/**, gradle/verification-metadata.xml, docs/spikes/B2.md.
Not: Feature code.

## B3 Spike: trusted input

Stage: Foundations · Status: open · Needs: B5 · Assigned: —
Done = From Kotlin, the spike taps an element given its page rectangle, types into a field, scrolls and picks from a dropdown in GeckoView; pages see `isTrusted: true`; it works on fixtures and on Amazon, Flipkart, YouTube and Gmail on the POCO; injected touches are distinguishable from yours.
Tests: Fixture page that records event properties.
Scope: spikes/b3/**, docs/spikes/B3.md.
Not: The step runner (B14).

## B4 Spike: request guard

Stage: Foundations · Status: open · Needs: B5 · Assigned: —
Done = A built-in extension with blocking `webRequest` holds a POST until the app answers over native messaging; the round-trip is measured; payment-gateway hosts are blocked; `upi:` and `intent:` navigations are stopped in the navigation delegate; service-worker requests are attributed to the tab's origin.
Tests: Fixture pages for each case.
Scope: spikes/b4/**, docs/spikes/B4.md.
Not: Safe lists (B13).

## B5 Repository bootstrap

Stage: Foundations · Status: open · Needs: D5, D15 · Assigned: —
Done = Gradle multi-module skeleton (`03-repositories-and-delivery.md` §2), sample app, fixture server, CI (from `templates/ci/lemma-browser-ci.yml`), Renovate (from `templates/renovate.json`), `AGENTS.md` (from `templates/AGENTS-template.md`), licence.
Tests: CI runs an empty instrumentation test on the emulator.
Scope: the repository skeleton.
Not: Features.

## B6 Runtime and profiles

Stage: Browser · Status: open · Needs: B2 · Assigned: —
Done = A single `GeckoRuntime` owner; `ProfileManager` creates `personal`, private and `ai:*` contexts, and lookup code can create only `ai:*`; tracking protection Standard for you, Strict for lookups; HTTPS-first; no remote debugging in release; telemetry off.
Tests: Separate cookies per context; a lint rule forbids `personal` in lookup code.
Scope: browser-core/**, tests.
Not: UI.

## B7 Shell: toolbar, tabs, pop-ups

Stage: Browser · Status: open · Needs: B6 · Assigned: —
Done = Bottom toolbar with address field, tabs tray, private tabs, sign-in pop-up windows, tab restore after restart, desktop site, reload, share, find in page.
Tests: Pop-up sign-in fixture returns to the opener; tab restore.
Scope: browser-shell/** (UI parts), tests.
Not: Ask routing (B18).

## B8 History and bookmarks

Stage: Browser · Status: open · Needs: B7 · Assigned: —
Done = Room database for history and bookmarks; suggestions in the address bar; history search and clearing; private tabs never recorded.
Tests: DAO unit tests; private-tab instrumentation test.
Scope: browser-shell/history/**, tests.
Not: Sync.

## B9 Downloads, prompts and media

Stage: Browser · Status: open · Needs: B7 · Assigned: —
Done = Downloads to the Downloads folder; file and camera pickers, date and colour pickers, HTTP auth, permission prompts for you; background audio with the media notification, full screen, picture-in-picture; app links with a confirmation.
Tests: Fixture pages per prompt; a manifest test listing foreground-service types.
Scope: browser-shell/features/**, tests.
Not: Website push notifications.

## B10 Password filling

Stage: Browser · Status: open · Needs: B7 · Assigned: —
Done = Filling is handed to Android autofill (Google Password Manager, Bitwarden); Lemma stores no passwords.
Tests: Instrumentation where the emulator allows; device checklist row on the POCO.
Scope: browser-shell/autofill/**, tests.
Not: A password store.

## B11 Rule engine 🔒

Stage: Drive · Status: open · Needs: B5 · Assigned: —
Done = Pure Kotlin `RuleEngine`: classes, decisions, fixed classes, site groups, presets, merge order (session override > site rule > class default, strictest wins), signed rules (a looser rule needs this phone's signature), `send` and `account.create` never Allow. Loads defaults from `site-rules.schema.json`-valid YAML.
Tests: Table tests covering every class × decision × scope; property test "an override can only tighten".
Scope: rules/**, tests.
Not: UI.

## B12 Page maps and redaction 🔒

Stage: Drive · Status: open · Needs: B4 · Assigned: —
Done = The extension builds page maps with element refs, roles, names, states, `autocomplete` and `type`, form actions; removes hidden and zero-width text; masks sensitive fields; caps maps at about 6,000 tokens; supports `sinceLast`, viewport, page and element scope, and an optional blurred screenshot.
Tests: Fixtures with hidden text, password and card fields, shadow DOM and iframes; the size cap.
Scope: guard-extension/pagemap/**, agent/PageMapper.kt, sanitiser/**, tests.
Not: Classification (B16).

## B13 Network guard 🔒

Stage: Drive · Status: open · Needs: B4, B11 · Assigned: —
Done = Blocking `webRequest` with per-site safe lists; non-GET requests outside the safe list are held for the rule engine; payment gateways blocked while the AI is in control; requests from your own touches never held; every decision reported for the audit.
Tests: Guard-only runs of every trap page hold the request; latency budget.
Scope: guard-extension/guard/**, its Kotlin host, tests.
Not: Lookup-mode GET-only guard (B20).

## B14 Step runner, tabs and pause 🔒

Stage: Drive · Status: open · Needs: B3, B11, B12 · Assigned: —
Done = `StepRunner` performs navigate, back, forward, reload, tab open, switch and close, click, type, select, check, scroll and download through trusted input; refuses typing into sensitive fields; pauses on your touch, key press, keyboard, leaving, locking or picture-in-picture; session state machine; up to 8 tabs per session.
Tests: Pause before the next step after a touch (U5); each step type on fixtures.
Scope: agent/**, tests.
Not: Band and sheets (B15).

## B15 Driving band, approval sheet, Your turn 🔒

Stage: Drive · Status: open · Needs: B14 · Assigned: —
Done = Native band (driving, waiting for you, your turn, you are driving), approval sheet with element crop and exact fields, 400 ms tap guard, 2-minute timeout counted as Block, Your-turn prompt with highlight, blocked toast, "C" tab badges; colours and type from `LemmaTokens`; as in `mockups/03`–`06`.
Tests: Screenshot tests in both themes; TalkBack labels; timeout.
Scope: approvals-ui/**, tests.
Not: Workspace screens.

## B16 Classifier and the trap suite 🔒

Stage: Drive · Status: open · Needs: B12, B13 · Assigned: —
Done = Classification from element role and name, form contents, field types, URL patterns, site group, checkout and payment markers, and English and Hindi button words; review-page post-check; the trap site of `15-testing-and-quality.md` §2 complete.
Tests: Every trap page's expected class and outcome, run with the classifier off and with the guard off.
Scope: agent/classify/**, testing/traps/**, tests.
Not: Site-specific recipes.

## B17 Watch: view changes and saved filters

Stage: Drive · Status: open · Needs: B12 · Assigned: —
Done = `hide`, `dim`, `highlight`, `reorder` applied on the page; saved filters applied before results are drawn (YouTube, Amazon, Google results); the "N hidden · Show" chip; Watch refuses click and type.
Tests: Fixture results page shows no flash (U7); schema test.
Scope: guard-extension/view/**, agent/watch/**, tests.
Not: Model calls.

## B18 Ask bar and answer panel

Stage: Browser (first half) · Drive (second half) · Status: open · Needs: B7 · Assigned: —
Done = First half: text that is not an address offers "Ask Claude" and opens Claude or ChatGPT with the text typed. Second half: with a chat attached, your text becomes an `owner_message` event and `say` answers appear in the panel with sources, Pin and Copy.
Tests: Routing tests; panel screenshot tests.
Scope: browser-shell/ask/**, tests.
Not: The paid API mode (D16).

## B19 Collector

Stage: Drive · Status: open · Needs: B12 · Assigned: —
Done = `collect` extracts named fields from items on the page into rows checked against declared columns (at most 500 rows) and hands them to the app as a draft collection, marked untrusted.
Tests: Fixture lists; column type checks.
Scope: agent/collect/**, tests.
Not: Storage (the app's `ResultSink`).

## B20 Recipe runtime for lookups

Stage: Unattended · Status: open · Needs: B6, B13 · Assigned: —
Done = Recipes (open, wait, extract, follow a returned link) in `ai:*` profiles; argument validation; rate limits; GET-only guard mode; a readability fallback for public pages.
Tests: Recipe fixtures with state-changing links (I6); schema test (no click or type).
Scope: lookups/**, tests.
Not: Personal recipes (`lemma-private`).

## B21 Memories from browsing

Stage: Memory · Status: open · Needs: B8 · Assigned: —
Done = A weekly on-device job reads history signals (video channels and titles, repeated searches, sites by category) and proposes categorised memories through `MemorySink`; you choose categories; nothing leaves the phone until you keep a memory.
Tests: Synthetic history; privacy test (no history rows in any upload).
Scope: memory-signals/**, tests.
Not: Cloud processing.
