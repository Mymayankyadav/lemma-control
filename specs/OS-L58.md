# OS-L58 · Every non-frozen screen: 48 px targets, the dock clear of content, no scaffolding, immediate toggles and consistent headers

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): written by Control from the v9 plan's redesign candidate RC8 (lemma-control `plan/v9/09-roadmap-tasks.md` §4), `01-screen-review.md`, `10-v8-reference.md` and `reviews/*.md (all areas)`, under REDESIGN-1 (DECISIONS.md). Mayank asked for every v9 feature in one beta, built in parallel (BETA2).

**Targets.** The v8 images are on branch `assets-v9`: `plan/v9/v8-reference/screens/<family>-phone-day.png` and `-night.png` (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9/v8-reference/screens), and the area contact sheets in `areas/`. Families for this task: every non-frozen family in `10-v8-reference.md` §3 that OS-L51 to OS-L57 did not already change. Precedence (`10` §1): where a v9 document specifies a screen, it wins; otherwise build the v8 image with that family's fixes from `reviews/*.md (all areas)` (its Improve lines and the area's Top 10). The frozen Today-core and Study layouts (the approved goldens in core's `docs/v7/golden/`) keep their layouts.

> **Control, 8 Dec 2026 22:10 UTC (from OS-L55's spec question, PR #2062):** the Sources screens are OS-L58's. Build `source-manager` and `source-reader` (`/p/:slug`; `src/features/project/v7/SourcesV7.tsx`, `src/features/project/SourcesPanel.tsx`, `src/features/project/SourceTranscriptionView.tsx`) to their v8 images, with the Improve lines in `plan/v9/reviews/reader.md` ("source-manager" and "source-reader") and item 10 of its Top 10, and give them captures like every screen here. Also check OS-L50's `Sheet` at 900 px and wider on every route: where the legacy v6 rule `dialog:modal { margin: auto }` (`src/ui/v6/mockup-bindings.css`) centres it, fix that once in `src/ui/**` so the Sheet keeps its v8 position, and record it in `docs/current/OS-L58.md`.

> **Control, 9 Dec 2026 08:23 UTC (triage after three review rounds on PR #2065):** OS-L58 is a sweep, so its merge bar is bounded here. Fix these, each with a test, and nothing else:
> 1. **Queued uploads (H2).** Deleting an existing source must not discard other queued uploads (R-OS-L58-d017ba8-1, `src/features/project/SourcesPanel.tsx:128`): keep the queue mounted while the deletion's Undo shows, as the stack base did.
> 2. **Transcribe the remaining pages: remove it.** The new hand-off that asks Claude to transcribe and save later pages fails on the ordinary fixture (the connector refuses pages beyond `page_count`), and its save path is `supabase/functions/**`, outside Scope. Take the action out of OS-L58; Control files it as a later task.
> 3. **Money captures (test).** The UPI hand-off and Kite basket audit scenes must show their populated review screens: serve the status as JSON `null`, seed a chosen purchase proof for UPI, and wait for the payment form and basket controls. No Money command is sent.
> 4. **Changed states captured, task headers (H4).** Capture the states the reviews named (Source Reader checked and editing; the onboarding path-creation step of `RoomWelcome` and `WelcomeV7`) at both sizes in day and night, and give those task screens the 56 px app bar.
> 5. **Long income list (H4).** The income list in `BillsOverview` gets scoped search (Done: "search where they are long").
>
> Not merge blockers: screens only reachable with `v6Shell` on and `v7Shell` off (beta devices run the v7 shell with `v8Look`; the audit covers that combination), and the OS-F6 Money journal account-deletion e2e failure, which reproduces on the stack parent (Control files it as a bug). OS-L51 (#2061) and OS-F6 (#2059) have merged: merge main, and the `Waiting for base` line lists only #2063 (OS-L56). Reviewers of the next head: check 1 to 5; a new merge-blocking finding must be H1 to H3, or H4 on a screen this PR changes, with a failing test. Everything else goes under Notes for Harden.

## Specification (Control, 8 Dec 2026)

The cross-cutting findings of `01` §2 recur on screens that no single task owns. This task sweeps them after the screen tasks merge, so it does not fight their changes.

Done =
- With `v8Look` on, on every non-frozen screen of core:
  - every interactive element has a 48 px hit area (row pencils and × become the ⋯ row menu);
  - the dock never covers the last row or a primary button (`--dock-safe-area`), and primary actions sit above the dock or in sheets;
  - no preview, sample, fixture or alias page or wording remains in the product (fixtures stay in tests and on the kit page);
  - Undo snackbars replace confirmation pages, except for destructive, irreversible actions;
  - task pages use the 56 px app bar; serif titles only on overview pages and inside content;
  - toggles apply immediately (no Save for toggles);
  - long lists have loading skeletons, honest empty states with one action, an offline banner, and search where they are long.
- An automated audit in `tests/e2e/` walks every route in the route table with `v8Look` on at 390x844, day and night, and fails on a hit area under 48 px, a dock overlap of the last focusable element, any of the words "sample", "preview", "example" or "fixture" in visible text, and any serious or critical axe-core issue. Frozen screens (the golden six) are listed as exempt by name.
- `docs/current/OS-L58.md` lists every screen changed and every exemption with its reason.

Tests: the route audit above (it must fail on a deliberately broken fixture page in its own unit test); the existing suites pass. Every screen this task changes gets Playwright captures at 390x844 and 1180x820, day and night, with `v8Look` on, compared by the reviewer with the v8 image named in Current state (REVIEW.md design rules). Flag off: the existing tests and captures pass unchanged.
Scope: src/features/**, src/app/**, src/ui/**, src/styles/**, tests, docs/current/OS-L58.md
Dependencies: none (no new npm package; axe-core is already a dependency).
Not: the frozen Today-core and Study layouts; new features; the browser and Android apps (B40 and the native tasks).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: OS-L51, OS-L52, OS-F6, OS-L55, OS-L56, OS-L57 · Wave: 8 (Beta 2). It starts when they have merged (several unmerged bases cannot be stacked).
- owner_after_merge: "Walk the app in the beta on the POCO in day and night: nothing hidden under the dock, no sample or preview screens".
- Reviewer focus: no behaviour change hidden in a style sweep; the audit really fails on violations; exemptions are only the golden six.
