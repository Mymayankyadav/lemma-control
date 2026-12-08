# OS-L54 · Money: dense Entries with natural-language search, Bills first, and decision verdicts

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): written by Control from the v9 plan's redesign candidate RC4 (lemma-control `plan/v9/09-roadmap-tasks.md` §4), `01-screen-review.md`, `10-v8-reference.md` and `reviews/money.md`, under REDESIGN-1 (DECISIONS.md). Mayank asked for every v9 feature in one beta, built in parallel (BETA2).

**Targets.** The v8 images are on branch `assets-v9`: `plan/v9/v8-reference/screens/<family>-phone-day.png` and `-night.png` (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9/v8-reference/screens), and the area contact sheets in `areas/`. Families for this task: `money-spend`, `money-entry*`, `money-bills`, `money-budgets`, `money-decision`, `money-wishlist`, `money-shopping-list`, `money-kite-basket`. Precedence (`10` §1): where a v9 document specifies a screen, it wins; otherwise build the v8 image with that family's fixes from `reviews/money.md` (its Improve lines and the area's Top 10). The frozen Today-core and Study layouts (the approved goldens in core's `docs/v7/golden/`) keep their layouts.

**Member of bundle OS-F6** (Control, 8 Dec 2026): build it only inside OS-F6's PR (specs/OS-F6.md), never in a PR of its own.

## Specification (Control, 8 Dec 2026)

Entries rows are 110 px label grids, search is scattered, and Bills hides what is due (`reviews/money.md` Top 10 items 3, 4 and 8). Check price itself is OS-L48's entry point; this task lays out the screens around it.

> **Control, 8 Dec 2026 (Beta 2: start in parallel):** the natural-language search uses OS-L44's Money parser (in OS-F5), built at the same time. Build against specs/OS-L44.md and OS-F5's PR: keep the call in one small adapter file in `src/features/money/`, and list in the PR body (`Built against:`) the PR head you used. Until it merges, Entries search keeps today's `moneySearch` behaviour. Reviewers: an unmerged dependency is not a finding.

Done =
- **Entries** as a dense list: two-line `ListRow`s with right-aligned tabular amounts, sticky day headers with daily totals, filters as chips (account, category, date range), and Edit, Split and Delete in the ⋯ menu and as swipe actions, Delete with Undo.
- **Search in Entries** takes plain words ("food in November", "chai", "over 500 last week") through OS-L44's Money parser, on the device only: no Money text is sent to the server or put in a URL (S-14).
- **Bills** lead with what needs you (due within seven days) with Mark paid and swipe actions with Undo, and a week in and out total; Budgets show pace (spent against time elapsed) and open a category's entries.
- **Decisions, Wishlist, Shopping list and Kite basket** show a verdict banner (Buy · Wait · Skip with the reason from the existing decision logic) and keep OS-L48's Check price action in the new layout (if OS-L48 has not merged, leave a documented slot for it). Nothing here pays or places an order; the chat may only write a proposal.
- 48 px targets and the dock safe area on every screen above.

Tests: unit tests for the adapter (OS-L44 present and absent), parser queries giving the same rows as the existing filters, no network call while searching Money (extend `tests/unit/v7/search-privacy`), daily totals, Undo on Delete and Mark paid; e2e for Entries search and filters. Every screen this task changes gets Playwright captures at 390x844 and 1180x820, day and night, with `v8Look` on, compared by the reviewer with the v8 image named in Current state (REVIEW.md design rules). Flag off: the existing tests and captures pass unchanged.
Scope: src/features/money/**, src/app/v7/moneySearch.ts, tests, docs/current/OS-L54.md
Dependencies: none (no new npm package).
Not: the parser itself (OS-L44) and the mini browser and Check price (OS-L48); statement import (later, item 9); any change to Money's tables or calculations.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: OS-L50 (through OS-F6, stacked) · Wave: 8 (Beta 2). Member of OS-F6.
- owner_after_merge: see OS-F6.
- Reviewer focus: no Money text leaves the device during search; Undo reverts; amounts masked when hidden; OS-L48's entry point kept.
