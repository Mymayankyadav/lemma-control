# BF1 · Browser shell: history, downloads, passwords, Ask bar, memories from browsing

Repo: `lemma-browser` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. A bundle (Control, 5 Dec 2026, for the beta): it replaces one PR per member. Control, 5 Dec 2026 (for the 8 Dec beta): B18b, the Ask bar's attached-chat half, is folded in.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `BF1 Browser shell: history, downloads, passwords, Ask bar, memories from browsing` and its body starts with `Task: BF1 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through BF1.

1. B8 · History and bookmarks: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B8.md
2. B9 · Downloads, prompts and media: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B9.md
3. B10 · Password filling: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B10.md
4. B18a · Ask bar and answer panel (without a chat): https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B18a.md
5. B21 · Memories from browsing: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B21.md
6. B18b · Ask bar and answer panel (with an attached chat): https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B18b.md

Needs (from outside the bundle, all merged before this starts): B7.

B18b without waiting for core and the phone (Control, 5 Dec 2026): an attached chat reaches the panel through the phone (A8) and core's MCP tools (OS-L18), which are built in parallel. Build against what is fixed already: the `say` step in core `contracts/v1/browser-step.schema.json` and its fixtures, and `owner_message` events as `life_browser_events` rows (`plan/09-data-model.md`). Put the hand-off behind one small interface in `browser-shell/ask/**` with a fake in tests; the phone side implements it in AF1.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/BF1.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Order: B8 (history and bookmarks), B9 (downloads, prompts, media), B10 (password filling), B18a (Ask bar without a chat), then B21 (memories from browsing, on B8's history).

Scope: browser-core/src/main/java/org/lemma/browser/core/BrowserPage.kt, browser-shell/build.gradle, browser-shell/src/main/AndroidManifest.xml, browser-shell/src/main/java/org/lemma/browser/shell/ManualTabView.kt, gradle/verification-metadata.xml, sample/src/main/AndroidManifest.xml, sample/src/main/java/org/lemma/browser/sample/MainActivity.kt.
Dependencies: androidx.room:room-runtime:2.7.2, androidx.room:room-compiler:2.7.2, org.mozilla.geckoview:geckoview:145.0.20251124145406.

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `B8: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- No feature flags in this repo unless a member spec names one: these features reach testers in the beta app (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### B8 · History and bookmarks

Done = Room database for history and bookmarks; suggestions in the address bar; history search and clearing; private tabs never recorded.

Tests: DAO unit tests; private-tab instrumentation test.

Paths (member Scope): browser-shell/history/**, tests.

Not: Sync.

### B9 · Downloads, prompts and media

Done = Downloads to the Downloads folder; file and camera pickers, date and colour pickers, HTTP auth, permission prompts for you; background audio with the media notification, full screen, picture-in-picture; app links with a confirmation.

Tests: Fixture pages per prompt; a manifest test listing foreground-service types.

Paths (member Scope): browser-shell/features/**, tests.

Not: Website push notifications.

### B10 · Password filling

Done = Filling is handed to Android autofill (Google Password Manager, Bitwarden); Lemma stores no passwords.

Tests: Instrumentation where the emulator allows; device checklist row on the POCO.

Paths (member Scope): browser-shell/autofill/**, tests.

Not: A password store.

### B18a · Ask bar and answer panel (without a chat)

Done = First half: text that is not an address offers "Ask Claude" and opens Claude or ChatGPT with the text typed. Second half: with a chat attached, your text becomes an `owner_message` event and `say` answers appear in the panel with sources, Pin and Copy.

Tests: Routing tests; panel screenshot tests.

Paths (member Scope): browser-shell/ask/**, tests.

Not: The paid API mode (D16).

### B21 · Memories from browsing

Done = A weekly on-device job reads history signals (video channels and titles, repeated searches, sites by category) and proposes categorised memories through `MemorySink`; you choose categories; nothing leaves the phone until you keep a memory.

Tests: Synthetic history; privacy test (no history rows in any upload).

Paths (member Scope): memory-signals/**, tests.

Not: Cloud processing.

### B18b · Ask bar and answer panel (with an attached chat)

B18a builds the first half; B18b the second: with a chat attached, typed text becomes an `owner_message` event and `say` answers appear in the panel with sources, Pin and Copy.

Done = First half: text that is not an address offers "Ask Claude" and opens Claude or ChatGPT with the text typed. Second half: with a chat attached, your text becomes an `owner_message` event and `say` answers appear in the panel with sources, Pin and Copy.
Tests: Routing tests; panel screenshot tests.
Paths (member Scope): browser-shell/ask/**, tests, docs/current/B18b.md.
Not: The paid API mode (D16).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
- Control, 6 Dec 2026, 06:25 UTC: published the Scope and Dependencies lines that `C-BF1-9` asked for in its Notes for Control (the integration files; Room for B8's history database; GeckoView compile-only in browser-shell, the version browser-core already uses). Apply the saved integration patch and finish. The `say` field: keep the plan's field for now; Control publishes the canonical contract with OS-F3 and records the gap there.
- Control, 6 Dec 2026, 08:10 UTC (head `3ec4eab`, `pr-gate` and `unit-lint` red): the root cause is not in the code. `:browser-shell:javaPreCompileDebug` stops with "Dependency verification failed for configuration ':browser-shell:debugAnnotationProcessorClasspath'": the Room annotation processor (`androidx.room:room-compiler:2.7.2`) and its transitive artifacts have no entries in `gradle/verification-metadata.xml`. Regenerate the checksums for exactly the dependencies this spec allows (`./gradlew --write-verification-metadata sha256 help :browser-shell:javaPreCompileDebug` or the build task CI runs). Review the diff and keep only entries that those three dependencies pull in, add no other dependency, then run the gate's unit and lint tasks locally the way CI does. Push and post Ready.
- Control triage, 6 Dec 2026, 09:55 UTC (after 3 rounds, head `1691ae0`; cap now 5): rounds 2 and 3 were fixed in review with regressions. Round 2 covered internationalized hostnames in app links, history and bookmarks. Round 3, under the hard stop, covered H3: toolbar routing of an internationalized address to the chat, and `FLAG_SECURE` on owner dialogs in Strict private browsing. Round 3's other points are in its Notes for Harden. One more review of `1691ae0` in full, under the hard stop: block only on H1 to H4. API 35 instrumentation and the POCO checklist stay with `full-e2e` and the Owner.
- Control, 6 Dec 2026, 10:20 UTC (head `1691ae0`, approved under the hard stop): `full-e2e` fails four B18 device tests on API 35 (run on `1691ae0`, job `instrumentation`). `testB18AnswerArrivingInFullscreenAppearsAfterExit`, `testB18AskRetriesTheAnswerSubscription` and `testB18AttachedAnswerScreenshotPinCopyAndDetach` fail with "Required value was null". `testB18AskProvidersScreenshot` fails with "The provider did not receive the draft". These are H4 (B18a/B18b Done on its own fixtures). Check first whether round 3's toolbar routing change (IDNA conversion before routing) sends the fixture's draft or question down the wrong path. Fix the root cause without weakening a test. A push voids the approval.
