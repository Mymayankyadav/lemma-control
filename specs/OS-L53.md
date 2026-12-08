# OS-L53 · Money: one review sheet, an answer-first overview and a fast Log sheet

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): written by Control from the v9 plan's redesign candidate RC3 (lemma-control `plan/v9/09-roadmap-tasks.md` §4), `01-screen-review.md`, `10-v8-reference.md` and `reviews/money.md`, under REDESIGN-1 (DECISIONS.md). Mayank asked for every v9 feature in one beta, built in parallel (BETA2).

**Targets.** The v8 images are on branch `assets-v9`: `plan/v9/v8-reference/screens/<family>-phone-day.png` and `-night.png` (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9/v8-reference/screens), and the area contact sheets in `areas/`. Families for this task: `money-inbox`, `money-review`, `money-proposal*`, `money-spend-review-alias`, `money-overview*`, `money-forecast*`, `money-spend-forecast-alias`, `money-log`, every `*-created`, `*-alias`, `*-fixture` and `*-preview` family, and `money-entry-corrected`. Precedence (`10` §1): where a v9 document specifies a screen, it wins; otherwise build the v8 image with that family's fixes from `reviews/money.md` (its Improve lines and the area's Top 10). The frozen Today-core and Study layouts (the approved goldens in core's `docs/v7/golden/`) keep their layouts.

**Member of bundle OS-F6** (Control, 8 Dec 2026): build it only inside OS-F6's PR (specs/OS-F6.md), never in a PR of its own.

## Specification (Control, 8 Dec 2026)

Money has strong parts but too many pages for one job, confirmation pages where Undo would do, and sample scaffolding in the product (`01` §3 Money, `reviews/money.md` Top 10 items 1, 2, 3, 5 and 7).

Done =
- With `v8Look` on, Money uses OS-L50's `AppBar`, `ListRow`, `Sheet`, `Snackbar` and `--dock-safe-area`; with it off, Money is unchanged.
- **One review queue.** Inbox and To check become one "To review" queue with a count. An item opens a sheet: what it is, its source, an impact line ("Safe to spend after this: ₹…", masked when amounts are hidden), and Approve · Edit · Reject. Approve and Reject apply at once with a 5 s Undo; Edit opens the entry sheet. The old Inbox, To check, proposal and review-alias routes redirect to the queue. No item is lost or shown twice.
- **Answer-first overview.** Overview, Cash outlook and Cash forecast become one screen: a strip with Balance · Reserve · Safe to spend (and Allowance where budgets exist), using the existing calculations; then the forecast chart with a clipped y-axis and the days below the reserve shaded, where tapping a day opens its breakdown; then what needs you (bills due, decisions waiting). The old routes redirect.
- **Log money sheet.** Amount first with the numeric keypad, the last-used categories as chips, account and date (today by default), and Save applying at once with Undo. It replaces the full-page log form wherever Log money is offered (the dock's Capture menu included).
- **No confirmation pages.** The created, corrected, reviewed and statement-commit confirmations become a snackbar plus the real destination.
- **No scaffolding.** Preview, sample, fixture and alias pages and actions ("Open sample …", "Mark example reviewed", "Save preview settings", "Example review") leave the product; fixtures stay in tests and on the kit page.
- Section sub-pills become one fixed segmented control per section that collapses on scroll; 48 px switches, checkboxes and rows; numeric fields use the keypad instead of steppers; the main button sits in a sticky bar above the dock.

Tests: unit tests for the queue merge (every Inbox and To check item appears once), Approve and Reject with Undo, the strip's numbers equal to the existing forecast functions' outputs, hidden amounts; e2e for each redirect of a removed route and the Log sheet; a test that no rendered Money page contains "sample", "preview", "example" or "fixture". Every screen this task changes gets Playwright captures at 390x844 and 1180x820, day and night, with `v8Look` on, compared by the reviewer with the v8 image named in Current state (REVIEW.md design rules). Flag off: the existing tests and captures pass unchanged.
Scope: src/features/money/**, src/app/v7/MoneyInbox.tsx, src/app/v7/MoneyCalendar.tsx, src/app/v7/CaptureMenu.tsx, src/app/v7/captureMenuModel.ts, src/app/routes.tsx, tests, docs/current/OS-L53.md
Dependencies: none (no new npm package).
Not: Entries and their search, Bills and the decision verdict (OS-L54); Check price (OS-L48); UPI hand-over and chat permissions screens (later, `reviews/money.md` items 6 and 10); any change to Money's calculations or tables.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: OS-L50 (through OS-F6, stacked) · Wave: 8 (Beta 2). Member of OS-F6.
- owner_after_merge: see OS-F6.
- Check first: which Money routes are aliases of each other (`src/features/money/**` and `src/app/routes.tsx`) and which tests already pin them; keep a redirect for every removed route.
- Reviewer focus: no Money item lost by the merge; Undo really reverts; amounts masked when hidden; no Money text in any URL or log.
