# OS-L55 · Reader: selection toolbar and Ask sheet, margin answers, collapsing chrome, and real Contents, Marks and Find

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): written by Control from the v9 plan's redesign candidate RC5 (lemma-control `plan/v9/09-roadmap-tasks.md` §4), `01-screen-review.md`, `10-v8-reference.md` and `reviews/reader.md`, under REDESIGN-1 (DECISIONS.md). Mayank asked for every v9 feature in one beta, built in parallel (BETA2).

**Targets.** The v8 images are on branch `assets-v9`: `plan/v9/v8-reference/screens/<family>-phone-day.png` and `-night.png` (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9/v8-reference/screens), and the area contact sheets in `areas/`. Families for this task: `reader`, `reader-reading`, `reader-explained`, `reader-original-pdf`, `reader-ask`, `reader-ask-reply`, `reader-topology-*`, `reader-contents`, `reader-marks`, `reader-tools`, `reader-library`, `reader-empty`, `reader-import`. (`source-manager` and `source-reader` moved to OS-L58 on 8 Dec 2026; see the answer below.) Precedence (`10` §1): where a v9 document specifies a screen, it wins; otherwise build the v8 image with that family's fixes from `reviews/reader.md` (its Improve lines and the area's Top 10). The frozen Today-core and Study layouts (the approved goldens in core's `docs/v7/golden/`) keep their layouts.

> **Control, 8 Dec 2026 22:10 UTC (answer to the spec question by codex-R-OS-L55-f669490-1 on PR #2062, head f669490):**
> 1. `source-manager` and `source-reader` are not OS-L55's. Their screens live in `src/features/project/` (`v7/SourcesV7.tsx`, `SourcesPanel.tsx`, `SourceTranscriptionView.tsx`), outside this Scope. They are removed from the Targets above and assigned to OS-L58, whose Scope covers them. OS-L55 needs no captures for them and must not edit those files.
> 2. The Ask sheet's wide layout is now in the Ask Done line: at 900 px and wider it is anchored to the bottom of the reading column at half height, never centred over the page. Reader-scoped styling under `src/features/reader/**` may override the legacy v6 `dialog:modal` centring (`src/ui/v6/mockup-bindings.css`) for the Reader's sheets only. Do not edit `src/ui/**`: a fix for every Sheet belongs to OS-L58. The tests assert the real bounds at both widths, not the detent attribute.
> 3. The loading-skeleton captures are a build fix (wait for the fixture's passage text before the capture), not a spec change.
>
> **Control, 8 Dec 2026 (Beta 2: stacked start):** this task needs OS-L50 (the v8 foundation) in the same repo, so the foreman starts it on OS-L50's branch as soon as OS-L50's PR opens. Use OS-L50's tokens and components (`AppBar`, `Sheet`, `Snackbar` with `useUndo`, `ListRow`, 48 px controls, `Skeleton`, `Banner`, `UniversalBarSlot`, `--dock-safe-area`) and do not restyle what OS-L50 owns. Everything here is behind `v8Look` (added by OS-L50; no new flag unless this spec names one): with it off, the screens are unchanged.

## Specification (Control, 8 Dec 2026)

Reading itself is good; the tools around it cost too much space and too many steps (`01` §3 Reader, `reviews/reader.md` Top 10 items 1, 2, 3, 6, 7, 8 and 10). Look up in the mini browser is OS-L48's; this task gives it a home in the selection toolbar.

Done =
- **Selection toolbar:** selecting text shows Ask · Explain · Look up · Highlight · Make a card, above the selection, keyboard reachable. Look up calls OS-L48's entry point when present, otherwise opens the link handler.
- **Ask sheet:** Ask and Explain open a half-height OS-L50 `Sheet` over the page, quoting the passage, with suggestion chips and a field. It replaces the separate Ask page (old routes redirect). Below 900 px it is a bottom sheet across the screen; at 900 px and wider it is anchored to the bottom of the reading column, at half the viewport height, and never centred over the page. At both widths the selected passage stays visible above the sheet: if it would sit under the sheet, the page scrolls just enough to show it, and closing the sheet returns the page to the reading position it had before.
- **Margin answers:** each answer is pinned to its passage as a margin note (a marker in the text on phones, a margin column at 900 px and wider) with source chips, "Written by Claude" and page citations, and Follow up, Save as note and Make a card.
- **Chrome:** the title, tabs and tool row collapse on scroll down and return on a small scroll up (about 300 px back to the text, `01` §3); the tools move to a bottom bar; display controls for size, font, spacing, margins and theme. Layers are a segmented control (Original · Explained · Crash), and a missing layer offers "Write with Claude" instead of a dead tab.
- **Contents:** the full tree with reading time per layer, a state glyph per section and chapter progress; a permanent left pane at 900 px and wider.
- **Marks:** highlights in four colours with the quoted passage, jump to it, swipe or ⋯ delete with Undo, and Make a card.
- **Find:** one slim find bar (Chrome style) with this book and the library as scopes, next and previous, and the count.
- **Library and import:** one primary action per screen, arXiv or URL entry, per-row time left and layer chips, and the dock safe area.
- All read and write paths stay the existing Reader APIs (`src/features/reader/**`, D25); nothing new is sent to Claude without the Owner's tap.

Tests: unit tests for the toolbar actions, the sheet keeping the scroll position (including a passage selected in the lower half of the page), margin anchoring after reflow, Marks Undo and Find scopes; e2e on a fixture book at 390x844 and 1180x820 (toolbar, Ask sheet, collapse and return, Contents pane). The Ask sheet e2e measures real bounding boxes at both widths, in day and night: the sheet's top edge sits at about half the viewport height and its bottom at the viewport's bottom, the selected passage's box lies wholly above the sheet, and the scroll position after closing equals the one before opening. Captures wait for the fixture's passage text, not just the heading. Every screen this task changes gets Playwright captures at 390x844 and 1180x820, day and night, with `v8Look` on, compared by the reviewer with the v8 image named in Current state (REVIEW.md design rules). Flag off: the existing tests and captures pass unchanged.
Scope: src/features/reader/**, src/app/v7/readingIntent.ts, src/app/v7/useRouteReadingFocus.ts, tests, docs/current/OS-L55.md
Dependencies: none (no new npm package).
Not: Look up's mini browser (OS-L48); circle or draw on figures (later, `reviews/reader.md` item 5); the crash plan's redesign (later, item 9); reader data or MCP changes.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: OS-L50 (stacked) · Wave: 8 (Beta 2).
- owner_after_merge: "Reader: select a sentence, Ask in the sheet, see the answer pinned in the margin; scroll and check the chrome folds away and comes back".
- Check first: what `src/features/reader/ask/PassageActions.tsx`, `AskPanel.tsx` and `tools/*` already do, and reuse them; OS-L48 also edits `reader/read` and `reader/ask` (rebase on it if it merges first).
- Reviewer focus: nothing sent without a tap; the page position is kept; every gesture has a non-gesture path; "Written by Claude" on every generated text.
