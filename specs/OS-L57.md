# OS-L57 · Life and mail: swipe Done and Snooze, prefilled actions with Undo, links in the mini browser, and skeletons

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): written by Control from the v9 plan's redesign candidate RC7 (lemma-control `plan/v9/09-roadmap-tasks.md` §4), `01-screen-review.md`, `10-v8-reference.md` and `reviews/life-today-components-suggested.md`, under REDESIGN-1 (DECISIONS.md). Mayank asked for every v9 feature in one beta, built in parallel (BETA2).

**Targets.** The v8 images are on branch `assets-v9`: `plan/v9/v8-reference/screens/<family>-phone-day.png` and `-night.png` (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9/v8-reference/screens), and the area contact sheets in `areas/`. Families for this task: `life`, `life-activity`, `life-mail`, `life-mail-deadline`, `life-mail-delivery`, `life-mail-seminar`, `life-memory*`, `life-money`, `life-progress`, `life-web`, `life-web-collection`, `life-weekly`. Precedence (`10` §1): where a v9 document specifies a screen, it wins; otherwise build the v8 image with that family's fixes from `reviews/life-today-components-suggested.md` (its Improve lines and the area's Top 10). The frozen Today-core and Study layouts (the approved goldens in core's `docs/v7/golden/`) keep their layouts.

> **Control, 8 Dec 2026 (Beta 2: stacked start):** this task needs OS-L50 (the v8 foundation) in the same repo, so the foreman starts it on OS-L50's branch as soon as OS-L50's PR opens. Use OS-L50's tokens and components (`AppBar`, `Sheet`, `Snackbar` with `useUndo`, `ListRow`, 48 px controls, `Skeleton`, `Banner`, `UniversalBarSlot`, `--dock-safe-area`) and do not restyle what OS-L50 owns. Everything here is behind `v8Look` (added by OS-L50; no new flag unless this spec names one): with it off, the screens are unchanged.

## Specification (Control, 8 Dec 2026)

No row in Life has swipe actions, Undo or long-press menus, handoff forms make the Owner retype details, and dense pages lose content under the dock (`reviews/life-today-components-suggested.md` area-wide patterns and Top 10 items 3, 5 and 7). The native Health Connect, screen-time and IMSc screens are Android screens and are not in this task.

Done =
- **Mail and activity rows** have swipe Done and Snooze (later today, tomorrow, next week, pick a time) with Undo, a long-press and ⋯ menu (Done, Snooze, Dismiss, Add as task, Add to calendar, Open), and the same actions for keyboard and screen readers. Snoozed items return at their time and are hidden until then.
- **Prefilled actions:** Add as task and Add to calendar open an OS-L50 `Sheet` already filled from the mail or item (title, date, time, place, link) and save at once with Undo. They replace the "enter these details in the task form" handoffs.
- **Life landing:** `life` and `life-activity` become one page; Needs-you rows carry inline actions (Reconnect, Review).
- **Links** in mail, web results and collections go through the workspace link handler (OS-L48's mini browser when `miniBrowser` is on, otherwise as today), and untrusted links show their real host before opening.
- **Memory:** keep, edit and dismiss apply at once with Undo instead of confirmation pages.
- **States:** skeleton rows while loading, honest empty states with one action, an offline banner that keeps cached rows; status as text plus icon chips; counts on tabs; the dock safe area.
- No "example", "in review", "preview" or sample wording in Life.

Tests: unit tests for Snooze (hidden until the time, back after it, Undo), Done with Undo, the prefill parser on the fixture mails (deadline, delivery, seminar), and the link handler path; e2e at 390x844 for swipe and its menu equivalent, and loading, empty and offline states. Every screen this task changes gets Playwright captures at 390x844 and 1180x820, day and night, with `v8Look` on, compared by the reviewer with the v8 image named in Current state (REVIEW.md design rules). Flag off: the existing tests and captures pass unchanged.
Scope: src/features/life/**, src/data/life/**, supabase/migrations/*_life_snooze*.sql, supabase/tests/life_snooze.sql, tests, docs/current/OS-L57.md
Dependencies: none (no new npm package).
Not: the native phone data screens (Health Connect, screen time, IMSc: Android, later); life-sync and indexing (OS-L12); Today's Needs you (OS-L52); the mini browser (OS-L48).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: OS-L50 (stacked) · Wave: 8 (Beta 2).
- owner_after_merge: "Life › Mail: swipe a mail to Snooze until tomorrow and Undo; Add a seminar mail to the calendar".
- Check first: whether Life items already have a done or hidden state to reuse. If Snooze needs storage, add it in one new additive migration (a new table or column, owner RLS, browser writes through an RPC as Life does today) with SQL tests.
- Reviewer focus: `supabase/**` is additive only and owner-scoped; Undo really restores; no sample wording; swipe has non-gesture paths.
