# OS-L52 · Today: the Lemma bar and a Needs you list above the calm overview

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): written by Control from the v9 plan's redesign candidate RC2 (lemma-control `plan/v9/09-roadmap-tasks.md` §4), `01-screen-review.md`, `10-v8-reference.md` and `reviews/life-today-components-suggested.md`, under REDESIGN-1 (DECISIONS.md). Mayank asked for every v9 feature in one beta, built in parallel (BETA2).

**Targets.** The v8 images are on branch `assets-v9`: `plan/v9/v8-reference/screens/<family>-phone-day.png` and `-night.png` (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9/v8-reference/screens), and the area contact sheets in `areas/`. Families for this task: `today-after`, `today-connected`, `today-empty`, `today-loading`, `today-error` and `life-today-hidden`. Precedence (`10` §1): where a v9 document specifies a screen, it wins; otherwise build the v8 image with that family's fixes from `reviews/life-today-components-suggested.md` (its Improve lines and the area's Top 10). The frozen Today-core and Study layouts (the approved goldens in core's `docs/v7/golden/`) keep their layouts. Mayank decided D27 on 8 Dec 2026.

> **Control, 8 Dec 2026 22:20 UTC (answer to the hand-off on PR #2060 and the Rework by codex-R-OS-L52-5f45fa2-1 on 5f45fa2):** two parts of the Needs you line need the phone, and the phone side is not in this beta. They are narrowed here. No Android task is added to OS-L52's needs, and OS-L52 does not wait.
> 1. **Approvals.** Deny at once with Undo applies to a request that is still queued, not yet claimed by the phone. It runs under the same policy lock as the phone's claim, and success shows only after the commit. Once the phone has claimed a request, or the claim races the Deny, the row's action is "Deny on phone": it wakes the phone approval and the website changes nothing. Granting and denying a claimed request stay on the phone (D26). The PR already does this: keep it.
> 2. **Open and Watch on the phone.** Wake the selected queued approval or Drive session through the existing bridge, and show the in-app handoff for the selected item. A generic Browser launch is acceptable until Android has a route to the exact request or session. On the website, Open says that approval happens on the phone.
> 3. **Tests.** Assert what Today sends for the selected item (its id in the wake and the handoff), the queued-only Deny and its Undo, and that a claimed or raced request goes to the phone. Do not assert exact native routing.
> 4. **Later.** Exact native routing to the selected request or Drive session, and Deny with Undo for a claimed request, are later Android and core work. That work needs a contract that holds the phone's local activation until core accepts. Control proposes it to Mayank. Reviewers: neither is a finding on OS-L52.
>
> **Control, 8 Dec 2026 (Beta 2: stacked start):** this task needs OS-L50 (the v8 foundation) in the same repo, so the foreman starts it on OS-L50's branch as soon as OS-L50's PR opens. Use OS-L50's tokens and components (`AppBar`, `Sheet`, `Snackbar` with `useUndo`, `ListRow`, 48 px controls, `Skeleton`, `Banner`, `UniversalBarSlot`, `--dock-safe-area`) and do not restyle what OS-L50 owns. Everything here is behind `v8Look` (added by OS-L50; no new flag unless this spec names one): with it off, the screens are unchanged.

## Specification (Control, 8 Dec 2026)

D27 (Mayank, 8 Dec 2026) unfreezes one Today element: a full-width Lemma bar at the top, replacing the search button, and a **Needs you** list above the calm overview. REDESIGN-1 asks for Today as a calm overview that leads with one clear next action. Everything below the list is the frozen Today core and keeps its layout.

> **Control, 8 Dec 2026 (Beta 2: start in parallel):** the bar opens OS-F5's Lemma bar, which is built at the same time. Build against specs/OS-F5.md (OS-L44) and its PR: keep the call in one small adapter file, and list in the PR body (`Built against:`) the PR head you used. Until it merges, the bar opens the existing v7 Search sheet. Research done rows come from OS-L47 the same way. Reviewers: an unmerged dependency is not a finding.

Done =
- With `v8Look` on, Today's top is a full-width 48 px Lemma bar (OS-L50's `UniversalBarSlot`) in place of the search button. With `universalSearch` on it opens the Lemma bar overlay (OS-F5), otherwise the existing Search sheet. The header keeps its date and settings entry; no greeting hero is added.
- **Needs you**, under the bar and above the overview: at most five rows, then "See all (N)". Each row has a text-and-icon status chip, one inline primary action and a ⋯ menu. Sources, by urgency: browser approvals waiting (host and what it asks; Open wakes the phone approval; Deny applies at once with Undo while the request is still queued, and a request the phone has already claimed shows "Deny on phone" instead; granting never happens on the website, D26; see Control's note of 8 Dec 2026 22:20 UTC), Drive tasks running (Watch, Stop), bills due within three days (Mark paid with Undo; the amount follows Money's hide and lock), mail deadlines from Life (Add to calendar, prefilled), reviews due (Start), research runs that finished (Open report; OS-L47, shown only when its data exists), and the book in progress (Continue reading). With nothing to show, the list is absent: no empty card.
- **Requests:** no new request on Today's first paint. Needs you is built from what Today already loads (`home_summary` with its `life` and `money` keys, and the device's local state). If a source is missing from `home_summary`, add it in one compatible replacement of `home_summary` in a new migration (`Replaces function: home_summary (reviewer verified signature and behaviour)` in the PR body, AGENTS.md Safety), keeping every existing key. Today stays within 3 API requests and 1,500 DOM nodes (OS-L11's budget).
- **States:** loading shows OS-L50 skeleton rows for the bar and the list instead of a full-screen takeover (`today-loading`); an error shows a slim `Banner` with Retry and keeps the cached Today (`today-error`); first use shows one next step (`today-empty`); hiding Life hides its rows (`life-today-hidden`).
- With `v8Look` off, Today is unchanged.

Tests: unit tests for Needs you ordering, the five-row limit, each source's action and Undo, hidden amounts, and the adapter (OS-F5 present and absent); SQL tests in `supabase/tests/today_needs_you.sql` if `home_summary` is replaced (old keys unchanged, new key owner-only); e2e for the request and DOM budgets with `v8Look` on and off, loading, error and empty states. Every screen this task changes gets Playwright captures at 390x844 and 1180x820, day and night, with `v8Look` on, compared by the reviewer with the v8 image named in Current state (REVIEW.md design rules). Flag off: the existing tests and captures pass unchanged. Captures of Today with the bar and the list go to `docs/v7/golden-candidates/v8/` for the Owner's approval.
Scope: src/features/home/**, src/app/v7/V7Shell.tsx, src/app/v7/SearchSheet.tsx, src/data/live/adapter.ts, src/data/types.ts, src/data/demo/**, supabase/migrations/*_today_needs_you*.sql, supabase/tests/today_needs_you.sql, tests, docs/v7/golden-candidates/v8/**, docs/current/OS-L52.md
Dependencies: none (no new npm package).
Not: the Lemma bar's engine and overlay (OS-F5); the frozen Today core below the list; Life's own pages (OS-L57); the morning brief's placement.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: OS-L50 (stacked) · Gate: D27 (approved by Mayank, 8 Dec 2026) · Wave: 8 (Beta 2).
- owner_after_merge: "Today: the Lemma bar at the top and the Needs you list; Deny a waiting approval and Undo it".
- Check first: what `home_summary`, `money_home_summary` and `exam_home_summary` return today (`src/data/live/adapter.ts`), and whether Life's Needs-you items and browser approvals are already in them.
- Reviewer focus: `supabase/**` deploys to production (extra scrutiny, additive only); Today's budgets; no granting on the website; amounts hidden when Money hides them; the frozen core is unchanged.
