# OS-F6 · Money: one review sheet, an answer-first overview, a fast Log sheet and dense Entries

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. A bundle (Control, 8 Dec 2026, Beta 2): it replaces one PR per member, because both members rework the same Money screens. Written from the v9 plan's redesign candidates RC3 and RC4 (lemma-control `plan/v9/09-roadmap-tasks.md` §4, `reviews/money.md`); v8 images on branch `assets-v9` (`plan/v9/v8-reference/screens/money-*`).

> **Control, 8 Dec 2026 (Beta 2: stacked start):** this bundle needs OS-L50 (the v8 foundation) in the same repo, so the foreman starts it on OS-L50's branch as soon as OS-L50's PR opens. Use OS-L50's tokens and components and do not restyle what OS-L50 owns. Everything is behind `v8Look` (added by OS-L50).

> **Control, 9 Dec 2026 03:30 UTC (answer to the hand-off on PR #2059, "Notes for Control"):** OS-F6 adds **no Money server changes**; its Scope stays as it is. "Apply at once with a 5 s Undo" means the existing command runs when the 5 s window closes, and Undo inside the window cancels it before it is sent; no server inverse is needed after that. Where no existing command can do an action exactly (pending bank evidence Approve, Edit and Reject; accepting a category suggestion while keeping split notes and tags), the queue routes the item to the existing ledger editor, as the PR already does, and `docs/current/OS-L53.md` lists the gap. Investment plans' Later stays local to the visit. The entry-replacement version race you reproduced with authenticated SQL is a core bug, not OS-F6's fix: file it as a `bug` issue with the exact SQL reproduction and expected and actual results, and link it in the PR. When the scoped Done is met, post Ready. Reviewers: the missing server commands are not a finding.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F6 Money: one review sheet, an answer-first overview, a fast Log sheet and dense Entries` and its body starts with `Task: OS-F6 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F6.

1. OS-L53 · Money: one review sheet, an answer-first overview and a fast Log sheet: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L53.md
2. OS-L54 · Money: dense Entries with natural-language search, Bills first, and decision verdicts: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L54.md

Needs (from outside the bundle): OS-L50 (stacked: the foreman starts this bundle on OS-L50's branch).

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F6.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Order: OS-L53 (one review queue and sheet, the answer-first overview, the Log sheet, no confirmation pages, no scaffolding), then OS-L54 (dense Entries with natural-language search, Bills first, decision verdicts). OS-L54's search builds against OS-F5's PR (OS-L44's Money parser) with one adapter file, and keeps OS-L48's Check price entry point in the new layouts; list in the PR body (`Built against:`) the PR heads you used. Reviewers: an unmerged OS-F5 or OS-L48 is not a finding.

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `OS-L53: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- New features stay behind their flags in the default-off state (Build stage), exactly as each member spec names them, and each new flag is `true` in `betaDefaults` in `src/flags.ts` so beta testing devices see it (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### OS-L53 · Money: one review sheet, an answer-first overview and a fast Log sheet

Done =
- With `v8Look` on, Money uses OS-L50's `AppBar`, `ListRow`, `Sheet`, `Snackbar` and `--dock-safe-area`; with it off, Money is unchanged.
- **One review queue.** Inbox and To check become one "To review" queue with a count. An item opens a sheet: what it is, its source, an impact line ("Safe to spend after this: ₹…", masked when amounts are hidden), and Approve · Edit · Reject. Approve and Reject apply at once with a 5 s Undo; Edit opens the entry sheet. The old Inbox, To check, proposal and review-alias routes redirect to the queue. No item is lost or shown twice.
- **Answer-first overview.** Overview, Cash outlook and Cash forecast become one screen: a strip with Balance · Reserve · Safe to spend (and Allowance where budgets exist), using the existing calculations; then the forecast chart with a clipped y-axis and the days below the reserve shaded, where tapping a day opens its breakdown; then what needs you (bills due, decisions waiting). The old routes redirect.
- **Log money sheet.** Amount first with the numeric keypad, the last-used categories as chips, account and date (today by default), and Save applying at once with Undo. It replaces the full-page log form wherever Log money is offered (the dock's Capture menu included).
- **No confirmation pages.** The created, corrected, reviewed and statement-commit confirmations become a snackbar plus the real destination.
- **No scaffolding.** Preview, sample, fixture and alias pages and actions ("Open sample …", "Mark example reviewed", "Save preview settings", "Example review") leave the product; fixtures stay in tests and on the kit page.
- Section sub-pills become one fixed segmented control per section that collapses on scroll; 48 px switches, checkboxes and rows; numeric fields use the keypad instead of steppers; the main button sits in a sticky bar above the dock.

Tests: unit tests for the queue merge (every Inbox and To check item appears once), Approve and Reject with Undo, the strip's numbers equal to the existing forecast functions' outputs, hidden amounts; e2e for each redirect of a removed route and the Log sheet; a test that no rendered Money page contains "sample", "preview", "example" or "fixture". Every screen this task changes gets Playwright captures at 390x844 and 1180x820, day and night, with `v8Look` on, compared by the reviewer with the v8 image named in Current state (REVIEW.md design rules). Flag off: the existing tests and captures pass unchanged.

Paths (member Scope): src/features/money/**, src/app/v7/MoneyInbox.tsx, src/app/v7/MoneyCalendar.tsx, src/app/v7/CaptureMenu.tsx, src/app/v7/captureMenuModel.ts, src/app/routes.tsx, tests, docs/current/OS-L53.md.

Not: Entries and their search, Bills and the decision verdict (OS-L54); Check price (OS-L48); UPI hand-over and chat permissions screens (later, `reviews/money.md` items 6 and 10); any change to Money's calculations or tables.

The member spec has the background, Control notes and checks: read specs/OS-L53.md.

### OS-L54 · Money: dense Entries with natural-language search, Bills first, and decision verdicts

Done =
- **Entries** as a dense list: two-line `ListRow`s with right-aligned tabular amounts, sticky day headers with daily totals, filters as chips (account, category, date range), and Edit, Split and Delete in the ⋯ menu and as swipe actions, Delete with Undo.
- **Search in Entries** takes plain words ("food in November", "chai", "over 500 last week") through OS-L44's Money parser, on the device only: no Money text is sent to the server or put in a URL (S-14).
- **Bills** lead with what needs you (due within seven days) with Mark paid and swipe actions with Undo, and a week in and out total; Budgets show pace (spent against time elapsed) and open a category's entries.
- **Decisions, Wishlist, Shopping list and Kite basket** show a verdict banner (Buy · Wait · Skip with the reason from the existing decision logic) and keep OS-L48's Check price action in the new layout (if OS-L48 has not merged, leave a documented slot for it). Nothing here pays or places an order; the chat may only write a proposal.
- 48 px targets and the dock safe area on every screen above.

Tests: unit tests for the adapter (OS-L44 present and absent), parser queries giving the same rows as the existing filters, no network call while searching Money (extend `tests/unit/v7/search-privacy`), daily totals, Undo on Delete and Mark paid; e2e for Entries search and filters. Every screen this task changes gets Playwright captures at 390x844 and 1180x820, day and night, with `v8Look` on, compared by the reviewer with the v8 image named in Current state (REVIEW.md design rules). Flag off: the existing tests and captures pass unchanged.

Paths (member Scope): src/features/money/**, src/app/v7/moneySearch.ts, tests, docs/current/OS-L54.md.

Not: the parser itself (OS-L44) and the mini browser and Check price (OS-L48); statement import (later, item 9); any change to Money's tables or calculations.

The member spec has the background, Control notes and checks: read specs/OS-L54.md.
