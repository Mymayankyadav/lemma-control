# OS-F10 · Phone review fixes, phase 1 (bundle): Study status, Today and chrome, Calendar and Money, local cache

Repo: `lemma` · Lane: roadmap · one approval · builders: GPT chats, one per part, each on its own branch (`chat-<n>#<tag>`); Control (`owner-setup-control`) merges the part branches into the one PR and files the reviewer order

## Current state

The Owner's UI review of 13–14 Dec 2026 (items R1–R20, summarised in `notes/ui-review-2026-12-14.md`) settled these items as fixes that need no design decision. Core main already has OS-F9 (merged 13 Dec, 77c7ce2): the `--v7-safe-top` inset on v12 bars and sheets, chevron Needs you rows, the Today … menu, the Review guard (re-read when Today counts cards due but the decks come back empty), the Calendar 1.5 s grace and the today-loading card.

How this bundle is built (Owner, 14 Dec 2026): each part is built by its own chat on its own branch `task/OS-F10-<part letter lowercase>-<short name>` from `main` (or stacked on another part's branch where the part says so). A chat opens no PR. Control merges every part branch into `task/OS-F10-phase1` and opens the one PR `OS-F10 Phone review fixes, phase 1` (body line 1 `Task: OS-F10 · Agent: owner-setup-control`). Commits keep their author's `Agent:` trailer; each part's commits start with `OS-F10<letter>`.

Parts touch different files on purpose: A owns `src/features/review/**`, `src/features/cards/**` and the Review forecast key; B owns Today (`src/features/home/**`), Settings diagnostics, `src/app/v12/**` and `src/ui/v12/**`; C owns `src/features/calendar/**` and `src/features/money/**`; D owns `src/app/App.tsx`, `src/lib/offline-cache.ts`, `src/app/useNotebookSnapshot.ts` and `src/data/sync/**`. E, stacked on the integration branch after A, B and C, owns `src/features/calendar/**` and `src/features/tasks/**`. A part that must touch another part's files says so in its hand-off.

## Part A · Study screens settle once: one status on Review and Cards

Branch: `task/OS-F10-a-…` from `main`.

Found:

Review item R5: on Study › Review the first paint was "No cards yet · Create your first card"; later the full hub appeared ("0 cards today", "Nothing is due right now", Start review, Customise this round, "Loading the forecast…", Memory tiles). Cause (traced in `src/features/review/v7/ReviewHubV7.tsx`): the layout depends on six inputs that settle at different times (decks, review items, settings, home, nextDue and `resumeRun()`, the local restore of an unfinished round). `empty` requires `restored`, but the loading placeholder waits on `restored` only after an exam, so while `resumeRun()` is pending with zero cards the full hero renders; when `restored` flips `empty` becomes true, and while home or nextDue is fetching "Loading review decks…" shows, then "No cards yet" or "Nothing due". Up to three layouts per visit, plus more swaps whenever background invalidations refetch.
R3: Study › Cards shows grey skeletons above "First card · Create your first card" together: `src/features/cards/v7/CardsV7.tsx` shows skeletons while its `cards` query is pending but always mounts `FirstCardPanel`, which runs its own library query (`first-use/first-card-library`) and draws as soon as that finishes. Two queries decide "is it empty?".
R7: with nothing due the hub still shows an enabled "Start review" and "Customise this round"; "No cards due. Your review queue is clear." repeats the hero's "Nothing is due right now"; "Loading the forecast…" stays on screen (the forecast query key includes `decks.dataUpdatedAt` and `settings.dataUpdatedAt`, so every decks refetch is a new query); the three Memory tiles show "–" with no reviews and "Typical answer" wraps so the numbers do not line up; "Create your first card" is outlined on Review but filled on Cards.

Done:
- One status per screen on Study › Review and Study › Cards: `loading | empty | ready | error`, computed only after every input that decides the layout has settled. Pending is never empty: empty means the query that owns the list succeeded with zero rows. The loading skeleton has the shape and height of the final layout. Child panels (`FirstCardPanel`, the forecast, the Memory tiles) take their state from the parent and run no emptiness query of their own. After first paint the top-level layout changes at most once unless new data arrives; a background refetch that returns the same data never changes it. OS-F9's guard keeps working.
- Cards never shows the skeleton and the first-card panel together.
- Review with nothing due: the hero shows the existing "Nothing due" state with "Practice instead"; no enabled Start review or Customise this round. One "nothing due" line, not two.
- The forecast query is keyed on a data version, not on fetch times, so it is not refetched on every decks refetch; with no data it says "No reviews scheduled in the next 14 days", never a lasting "Loading the forecast…".
- Memory tiles: with no reviews, one line "Stats appear after your first reviews" instead of three "–" tiles; with data, labels on one line so the numbers line up.
- "Create your first card" has one style on Review and Cards (the filled primary button Cards uses).
- If another Study screen (Paths, Atlas, Practice) swaps layouts the same way, apply the same rule and list it in the note.
- Test: a Playwright run with a throttled or held network samples the main region's top-level state every 100 ms and fails if it changes more than once after first paint without new data, for Review and Cards with no cards, with cards due and with an unfinished round restored. Unit tests for the status derivation.

## Part B · Today and app chrome: Study details out, one count, uncovered nav, More sheet, fixed bar

Branch: `task/OS-F10-b-…` from `main`.

Found:

R8: Today shows a "Study details" disclosure (`V7Today.tsx` mounts `<Disclosure label=Study details>` → `StudyModelDetailsContent` in `src/features/adaptive/panels/LearningDetails.tsx` → `TodayScheduler` in `src/features/adaptive/Views.tsx`, `FitMeter` and `CardBudget` in `src/ui/v7/AtlasValues.tsx`): ISO dates, each path listed twice, minutes in the thousands, jargon (plan fits, core, units/day, rolling allowance), "Capacity today 65 min" beside "0 min available", passed deadlines still "short by … min", an unlabelled sparkline. The Owner: "extremely ugly … Maybe add Stats for nerds in Settings". The same `TodayScheduler` already renders in Settings › Advanced › Decision details (`src/features/settings/v8/SettingsDiagnostics.tsx`). The v12 Today frame has no Study details block.
R10: the bottom navigation is covered: its labels and the lower half of + are dimmed by a dark band and a card edge shows across it, although `.v12-nav` is opaque (`src/app/v12/navigation.css`), so a layer is painted above it. Seen on Today, on Calendar › Tasks (day) and as a pink box around Life on Mail. The hero says "Review 20 cards" while the Today badge says 23 (a round is capped at 20; nothing says so). An unlabelled stopwatch (Quick focus) sits next to Begin review.
R12: the hub bar's … sheet has a × in its head and a Cancel row at the bottom (spec §9: sheet heads have Close only). Today's "Close the day" hero has the title "Close the day" over a button "Close the day". A Needs you item ("Algebra 1 study plan - open-ended revision for review") wrapped to five lines.
R2 (rest): when Today scrolls, the bar scrolls away and page text slides under the status icons with no background. Spec §6: the hub bar is fixed while scrolling (y 36 on phone).

Done:
- Today has no Study details block. Settings › Advanced › Decision details is renamed **Stats for nerds** and keeps the raw view (schedule facts, queue, fit %, core %, card allowance, the practice-question link, Atlas tuning), made readable: dates like "Sun 13 Dec", hours and minutes instead of thousands of minutes, each path once, the sparkline with axes and labels, a passed deadline as "Deadline passed (20 Nov)" instead of "short by … min", and the capacity and available lines consistent or explained.
- Nothing is painted over the bottom navigation or the rail on any screen (find the layer above `.v12-nav`; Today, Calendar › Tasks and Life › Mail included). Test: every hub and their detail screens, day and night, assert the nav's top element at its labels is the nav itself.
- One count: when the round is capped, the hero says "Review 20 of 23 cards" and the badge 23; otherwise both say the same number. The Quick focus control next to Begin review has a visible label "Quick focus".
- No v12 sheet has both a × and a Cancel row; the hub bar … sheet keeps Today's actions (OS-F9: Close the day, Quick note) and the workspace items Settings, Connections, Security and Browser.
- The Close the day hero: title "Wrap up today", line "<minutes> studied · look back, set up tomorrow", button "Close the day".
- No Needs you row wraps beyond one title line (ellipsis) and one reason line.
- The hub bar stays fixed while the page scrolls on every hub, with the page colour painted behind the status bar area, so no text shows under the status icons (on top of OS-F9's `--v7-safe-top`). Test with a simulated 40 px inset and scrolling; check an Android 15+ (SDK 35, edge-to-edge) emulator too if your environment has one and say so in the note.

## Part C · Calendar day and Money overview: the grid stays visible and opens on now; no sticky Money bar

Branch: `task/OS-F10-c-…` from `main`.

Found:

R13: on Calendar's Day view the empty state "Your first study block" with large artwork is drawn over 09:00–12:00: in `src/features/calendar/v7/V7CalendarDay.tsx` / `calendar.css`, `.v7-cal-empty-state` is `position:absolute` at top 50% with the drag z-index inside the day stack, so hour lines are cut, the now line is hidden and the free hours cannot be seen or tapped. The grid opens at 08:00 although it is 10:15. The header already collapses once the grid is scrolled (`setCollapsed` on wheel/touch).
R17: Life › Money's overview has a sticky "Log money / Ask Lemma" bar (`src/features/money/AnswerOverview.tsx` renders `.money-answer-actions`; `src/features/money/v8-overview.css` makes it `position: sticky; inset-block-end: var(--dock-safe-area)`) that covers page text. The Owner: "This bottom should not exist at all; remove it, as + in the nav bar already takes care of it." On Money the + is already "Log money" (`src/app/v7/V7Shell.tsx`), the Capture menu has a Spend item (`CaptureMenu.tsx`, `CaptureSheet.tsx`) and "Ask Lemma before you buy" is a link in `Overview.tsx`. Also on that screen: a "Money overview" heading and date repeat the bar title; "Safe to spend —" shows a dash with no reason; the Cash forecast empty state is a card inside a card with large artwork; a stray red dot sits on the forecast card's top edge.

Done:
- Calendar Day: no empty state or artwork is ever drawn over the hours. With nothing planned the grid shows a compact hint in the next free slot ("Tap a free time to add a block · or use Plan my day"); hour lines, the now line and free hours stay visible and tappable. Week and 3-day views keep their hours visible too.
- The grid opens scrolled so the now line sits about a third of the way down on today, and at the start of the working day on other days.
- The compact (collapsed) header is the default on phone.
- Money overview: the sticky Log money / Ask Lemma block and its CSS are gone; Log money stays on the +, Ask Lemma stays reachable from the search bar and the existing link. No screen keeps a page-level sticky action bar above the navigation (check them and list any you fixed).
- Under `v12Look` the "Money overview" heading and date are not repeated under the bar (spec §6); Hide stays beside the balances. "Safe to spend" without a reserve says "Set a reserve to see this" with the way to set it. The Cash forecast empty state is one line with its action ("Confirm balances to see a forecast"), no card inside a card. The stray dot is removed, or labelled if it means something.
- The Money tab rows stay for now (the no-tabs redesign is a later task).

## Part D · Local cache and delta sync: warm starts draw at once and fetch only what changed

Branch: `task/OS-F10-d-…` from `main`.

Found:

R6, the Owner: the data does not change much, so load from a local cache and refresh only what changed; now the app "takes forever". At core 4cf0140:
- `src/app/App.tsx` (TanStack Query): staleTime 30 s, refetchOnWindowFocus true, default gcTime 5 min. Every resume after 30 s refetches every mounted query; a screen left for 5 min starts empty.
- `src/lib/offline-cache.ts` (with `src/app/useNotebookSnapshot.ts`): an IndexedDB snapshot for an allowlist only (home, projects, decks, styles, settings, project/:slug, checkpoint, exam; 7-day max age, 2 MB). Review items, cards, forecast, insights, Atlas, proposals, calendar and tasks are never cached; those screens always start empty.
- `src/data/sync` (`index.ts`, `feed.ts`, `keys.ts`): a delta feed (`changes_since`, 50 per page) mapped to query keys, but `let cursor = 0` lives in memory, so every cold start replays the whole retained journal ("thousands of rows") and then invalidates almost every query and refetches everything.

Done:
- Cache everything the Study, Today and Calendar screens read (review items, cards, the forecast, insights, Atlas, proposals, calendar blocks and tasks, besides today's allowlist) by extending `src/lib/offline-cache.ts`, keeping its redaction, owner scoping, size cap and max age. No new dependency (no persister package). Hydrate before the first render; screens that already show "as of HH:MM" keep showing it for cached data.
- Persist the sync cursor per owner, written together with the snapshot so the cursor is never ahead of the cached data; clear both on sign-out and on an owner change (`clearOwnerChangesCursor` exists). A cold start asks only for changes since the last session; on a reset, a gap or an error it falls back to a full refresh.
- Freshness comes from the feed: journalled resources get a long staleTime and no refetch on window focus, the feed is polled once on resume, and gcTime is at least the cache's max age. Non-journalled queries keep today's behaviour.
- Today's and Study's queries start in parallel at boot (no waterfall).
- Life and Money data stay network-only (kept out of the snapshot for privacy; an encrypted store is an open Owner question).
- Do not change the Review forecast's query key: OS-F10 owns it.
- Tests: (a) warm start with the network held: cached Today and Study content renders before any response arrives; (b) a start with no changes makes one feed request and no journal replay, and invalidates nothing; (c) sign-out clears the snapshot and the cursor, and a second owner on the same device never sees the first owner's cache; (d) after a simulated crash between the two writes the cursor is never ahead of the data. Timing (cached content in under 300 ms) is reported, not a blocking check.

## Part E · Calendar is one row, and Tasks is a detail screen (R13 and R14 settled designs)

Branch: `task/OS-F10-e-calendar-row` from `task/OS-F10-phase1` (the integration branch, which already has Parts A, B and C), not from `main`.

The Owner, 14 Dec: the Calendar screen must match the review's settled design; Part C fixed only the bugs. These designs are settled in the review and come before the v12 frames: where a v12 frame (cal10-01, cal10-40, the Tasks frames) disagrees, the Done lines below win.

Found (phone, Day view, from the top): the hub bar "Calendar"; a tab row Schedule · Tasks; a control strip "Sat 7 Nov ▾", ‹ ›, "Day ▾"; an "⚠ 1 overdue" chip and "4 good times · Add all"; a card head with the date and a "0 timed blocks" pill; a "GMT+5:30" label and a day-column header "Sat 7" in a pink outline. The first hour line starts about 40% down the screen. The date shows three times; a one-day view needs no day-column header. Calendar › Tasks: above the first task sit the hub bar, the tab row, a "⚠ 8 overdue · Tasks, deadlines and practice · Triage" banner, "Search tasks", a To do / Doing / Done segmented control, a full-width "Filter" button and a card head "OVERDUE · 2"; the first task is about 59% down. Each task row takes about 290 px (checkbox, a title wrapping to two lines beside a drag handle and ⋯, an "⚠ Overdue · Sat" chip on its own line, "25 min · λ Linear Algebra"). The counts disagree: 8 overdue in the banner, 2 in the list.

Done, Calendar (R13):
- No tab row. Calendar is the schedule. Under the bar there is one row: ‹ date › (tapping the date opens the date picker; month picker on Month), a muted status ("Nothing planned" / "2 h 40 planned"), and icon buttons with tooltips: Plan my day (wand), and Go to today (calendar with a dot), shown only when another day is shown. Each icon button keeps its label as its accessible name; tooltips appear on long-press on phone and on hover on desktop.
- The date label names the view: "Sun 13 Dec" (Day) · "13–15 Dec" (3 days) · "7–13 Dec" (Week) · "December 2026" (Month) · "Agenda".
- Calendar's ⋯ (the bar's ⋯ on the Calendar hub) opens a menu: Tasks first, with the overdue count in amber ("73 overdue"); then View (Day, 3 days, Week, Month, Agenda, the current one checked; the choice is remembered); Time zone; Calendar settings. An amber dot on ⋯ shows when tasks are overdue. The "Day ▾" view pill, the overdue chip and the "good times · Add all" row are gone: Plan my day (the wand) is where suggestions are offered and added.
- Shortcuts: pinch the grid to switch Day ↔ 3 days ↔ Week; tap the date for the picker.
- Removed: the card head, the "0 timed blocks" pill, the day-column header in Day view, and the GMT label (shown only when the calendar's zone differs from the device's).
- Grid: 56 px per hour; it opens on the now line (about a third of the way down) on today; the empty hint stays in the next free slot and artwork is never drawn over the hours (Part C's behaviour, kept).
- Result to check: on a 390 × 844 phone the first hour line starts at about 14% of the screen height (one bar and one row), not about 40%.
- Part C's test `tests/e2e/os-f10c-calendar-money.spec.ts` fails at present: it opens today in the `first-use` demo, where suggestions are shown, so the empty hint (correctly) never appears. Make it test both cases: today with suggestions shows them and no hint; a day with nothing planned shows the hint in the next free slot, tappable. Update its header assertions to the one-row design.

Done, Tasks (R14):
- Tasks is a detail screen opened from Calendar's ⋯: Back, "Tasks" over "Calendar"; the Calendar item stays current in the navigation. Its old route keeps working and lands on this screen.
- One row under the bar: "Search tasks" with the filter icon inside it (a dot on the icon when the filters differ from the default), and under it a muted line saying what is shown ("Open tasks · To do and Doing · by due date").
- The filter sheet holds Status (To do, Doing, Done), Show (Tasks, Deadlines, Practice), Path, and Sort (Due date, Priority, My order); filters apply live; Reset sits in the sheet's head. The default is open tasks, so Done is hidden without a control on screen. Doing shows as a half-filled checkbox. The To do / Doing / Done segmented control and the Filter button are gone.
- Overdue is a section header with "Reschedule all" on its right, replacing the banner and the card. Sections: Overdue, Today, This week, Later, No date, as flat lists. Counts agree everywhere (the ⋯ menu, the amber dot and the Overdue section count the same things, and say so if deadlines and practice are included).
- Rows are 60 px: checkbox, a one-line title, one meta line (the due date in amber when overdue · minutes · the path's symbol and name). No chip line, no drag handle, no ⋯ on rows: swipe right to complete, swipe left to reschedule, hold to reorder or for more. Every swipe action also has a non-gesture route (the hold menu) for keyboard and screen-reader users. Deadlines show a flag and a "Plan" button instead of a checkbox.
- Result to check: on a 390 × 844 phone the first task starts at about 22% of the screen height, and 5–6 tasks fit on one screen.

Files: `src/features/calendar/**`, `src/features/tasks/**`, and `src/ui/v12/**` / `src/app/v12/**` only to let a hub supply its own ⋯ menu and to show the amber dot. Visual changes only under `v12Look`; with it off, Calendar and Tasks keep working as before (behaviour fixes such as counts that agree apply to both).

## Every part

Done:
- The behaviour fixes apply with `v12Look` on and off; visual changes only under `v12Look`. Each fix has a regression test (unit or e2e) that fails without it. Never delete, skip, retry or loosen a test; when the Owner's decision changes behaviour an existing test asserts, update only that assertion to the new behaviour and name it in the hand-off. No new dependencies; never raise the ui-lint ratchet.
- Golden candidates: parts do not touch `docs/v7/golden-candidates/v12/**`; Control regenerates them once after merging the parts (`tests/e2e/v12-golden.spec.ts`).
- Record the part in `docs/current/OS-F10.md` under the heading `## Part <letter>` (Control joins the parts).

Tests: the affected unit tests and e2e specs, `npx tsc -b`, and the fast gate on the PR.

Scope: src/**, tests/e2e/**, tests/unit/**, docs/v7/golden-candidates/v12/**, docs/current/OS-F10.md

No skipping, retrying or loosening tests; no new dependencies.
