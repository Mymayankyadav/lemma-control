# OS-L58 · Every non-frozen screen: 48 px targets, the dock clear of content, no scaffolding, immediate toggles and consistent headers

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): written by Control from the v9 plan's redesign candidate RC8 (lemma-control `plan/v9/09-roadmap-tasks.md` §4), `01-screen-review.md`, `10-v8-reference.md` and `reviews/*.md (all areas)`, under REDESIGN-1 (DECISIONS.md). Mayank asked for every v9 feature in one beta, built in parallel (BETA2).

**Targets.** The v8 images are on branch `assets-v9`: `plan/v9/v8-reference/screens/<family>-phone-day.png` and `-night.png` (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9/v8-reference/screens), and the area contact sheets in `areas/`. Families for this task: every non-frozen family in `10-v8-reference.md` §3 that OS-L51 to OS-L57 did not already change. Precedence (`10` §1): where a v9 document specifies a screen, it wins; otherwise build the v8 image with that family's fixes from `reviews/*.md (all areas)` (its Improve lines and the area's Top 10). The frozen Today-core and Study layouts (the approved goldens in core's `docs/v7/golden/`) keep their layouts.

> **Control, 8 Dec 2026 22:10 UTC (from OS-L55's spec question, PR #2062):** the Sources screens are OS-L58's. Build `source-manager` and `source-reader` (`/p/:slug`; `src/features/project/v7/SourcesV7.tsx`, `src/features/project/SourcesPanel.tsx`, `src/features/project/SourceTranscriptionView.tsx`) to their v8 images, with the Improve lines in `plan/v9/reviews/reader.md` ("source-manager" and "source-reader") and item 10 of its Top 10, and give them captures like every screen here. Also check OS-L50's `Sheet` at 900 px and wider on every route: where the legacy v6 rule `dialog:modal { margin: auto }` (`src/ui/v6/mockup-bindings.css`) centres it, fix that once in `src/ui/**` so the Sheet keeps its v8 position, and record it in `docs/current/OS-L58.md`.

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
