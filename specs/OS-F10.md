# OS-F10 · Phone review: fixes and the settled redesign (bundle): Study, Today, Calendar and Tasks, Life, Mail, Money, Progress, the AI Inbox, local cache

Repo: `lemma` · Lane: roadmap · one approval · builders: GPT chats, one per part, each on its own branch (`chat-<n>#<tag>`); Control (`owner-setup-control`) merges the part branches into the one PR and files the reviewer order

## Current state

The Owner's UI review of 13–14 Dec 2026 (items R1–R20, summarised in `notes/ui-review-2026-12-14.md`) settled these items as fixes that need no design decision. Core main already has OS-F9 (merged 13 Dec, 77c7ce2): the `--v7-safe-top` inset on v12 bars and sheets, chevron Needs you rows, the Today … menu, the Review guard (re-read when Today counts cards due but the decks come back empty), the Calendar 1.5 s grace and the today-loading card.

How this bundle is built (Owner, 14 Dec 2026): each part is built by its own chat on its own branch `task/OS-F10-<part letter lowercase>-<short name>` from `main` (or stacked on another part's branch where the part says so). A chat opens no PR. Control merges every part branch into `task/OS-F10-phase1` and opens the one PR `OS-F10 Phone review: fixes and the settled redesign` (body line 1 `Task: OS-F10 · Agent: owner-setup-control`). Commits keep their author's `Agent:` trailer; each part's commits start with `OS-F10<letter>`.

Parts touch different files on purpose: A owns `src/features/review/**`, `src/features/cards/**` and the Review forecast key; B owns Today (`src/features/home/**`), Settings diagnostics, `src/app/v12/**` and `src/ui/v12/**`; C owns `src/features/calendar/**` and `src/features/money/**`; D owns `src/app/App.tsx`, `src/lib/offline-cache.ts`, `src/app/useNotebookSnapshot.ts` and `src/data/sync/**`. E, stacked on the integration branch after A, B and C, owns `src/features/calendar/**` and `src/features/tasks/**`. F to M (Owner, 14 Dec: build every settled design of the review now, without waiting for new frames) are also stacked on the integration branch; each part lists its files. Where a v12 frame disagrees with a part's Done lines, the Done lines win. A part that must touch another part's files says so in its hand-off.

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

## Part F · Today below the search bar: Now, Needs you, Your day, Your paths (R9–R12 settled design)

Branch: `task/OS-F10-f-today` from `task/OS-F10-phase1` (not `main`).

The top of Today stays as built: the hub bar with Search, Inbox and More; the date row with Schedule; the "Search Lemma and the web" bar. Everything below it answers three questions in order. Today now draws Study details, glance chips, Daily targets, a ruler, Continue tiles, "Your goals & habits · Coming soon", Your spaces, Money and Life cards and more, and shows the same facts in several places (cards due five times).

Done:
- **Now card** (what do I do now?): one card with one primary action, "Why this" and Quick focus (labelled, never a bare stopwatch); title in Newsreader. Its state is picked by priority: (1) a running focus session → timer, Pause, Return; (2) a calendar block happening now → Start focus; (3) an exam approaching → the exam step; (4) cards due → "Review 20 of 23 cards", Begin review with the count and minutes; (5) the next checkpoint → Continue (study-plan items land here, not in Needs you); (6) nothing planned → Plan my day; (7) evening with study done → title "Wrap up today", line "50 min studied · look back, set up tomorrow", button "Close the day".
- **Needs you** (what needs me?): a count pill, "See all", and at most 3 rows (`todayNeedsYouLimit` becomes 3). Each row: a 32 px icon tile, a one-line title, one reason line, a chevron; the whole row is the tap target; no inline buttons and no ⋯. Plain titles ("Allow read access to lemma-notes.example?", "Claude is watching your reading list"). It holds approvals, tasks due today or overdue, rechecks, practice due and proposals, never what the Now card already shows; things due in 2 or more days go to Coming up. A plan that has fallen behind shows one row "Plan is behind · Re-plan". The morning brief shows as a row before noon, if enabled. Tasks overdue by more than 7 days show one row "<n> old tasks · Move to No date?"; one tap moves them all (their due date is cleared, with Undo); if the Owner dismisses it, Lemma does not ask again about those tasks.
- **Your day** (how does my day look?): "50 min planned · 0 done"; an 8–22 h strip with the now line and today's blocks; "Next · 10:00 Solve analysis problems · 50 min"; then Coming up: bills and deadlines in the next few days (amounts respect Hide).
- **Your paths**: one row per path with today's minutes ("0 of 65 min") and one status chip: On track; Behind ("about 224 h of work left"); Deadline passed ("was 20 Nov · move it"). Plain words: "Sun 13 Dec", hours and minutes, never "core", "fit" or "units".
- Moved off Today: Your spaces (bottom nav and More); "Your goals & habits · Coming soon" (hidden until it ships); Money and Life cards (the Life hub; a bill due soon shows in Coming up); glance chips (into Needs you); Daily targets and the ruler (into Your day); Continue tiles (into Your paths).
- States: first run ("Begin with one question", "Make it yours"), empty day, all done, offline (with the "as of" time), exam mode, and loading as one skeleton shaped like the final layout.
- Compact rules: rows 52 px with a 32 px icon tile; one-line rows 40 px; cards radius 16 with 12–14 px padding; 10 px between cards; buttons 36–40 px; chips 32 px with a 44 px hit area; v12 tokens; Instrument Sans and Newsreader.
- **Search open**: a full-height sheet with scope chips (All, Study, Life, Web), then In your study, Do something (Ask Claude, start a focus), Web and Recent.

Files: `src/features/home/**`, `src/features/search/**`, `src/app/v7/SearchSheet.tsx` and their tests.

## Part G · Study as a landing; Path page and Reader without tabs (R1, R4)

Branch: `task/OS-F10-g-study-landing` from `task/OS-F10-phase1`.

Study draws a sideways-scrolling tab row (Review 23 · Paths · Cards · Atlas · Practice · Library, `src/app/v7/StudyTabs.tsx`) with clipped labels and a full-width search box under it. The Owner: a system with no tabs.

Done:
- Under `v12Look` Study has no tab row. Study opens on a landing: a Review card (count, minutes, Begin review), a Practice row, then a Browse group with Paths, Cards, Atlas and Library, each with a count.
- Review, Paths, Cards, Atlas, Practice and Library each open as a detail screen: Back, the title, and "Study" as the parent line. A section page has its own search icon in its header, or the search field with the filter icon inside it where the list is long. Every existing route keeps working and lands on its detail screen.
- "Library" and "Reader" name the same place: it is Library everywhere.
- The Path page has no tab row: the Plan is the page; Sessions, Sources and Cards are rows with counts that open detail screens; Exam is a card on the Plan when an exam is set.
- Reader modes (Original · Explained · Crash plan; Reading · Original PDF): one mode button in the reader's header, naming the current mode ("Explained ▾"), opens a small sheet listing the modes; no segmented control.

Files: `src/app/v7/StudyTabs.tsx`, `src/app/v7/LibrarySplit.tsx`, a new Study landing under `src/features/study-hub/**`, `src/features/project/**`, `src/features/reader/**`, and only the headers of the Review, Cards, Atlas and Practice pages (Part A owns their bodies). Not the bottom navigation or the rail (Part H).

## Part H · Life and Progress as landings, More, the navigation and the rail (R4)

Branch: `task/OS-F10-h-hubs-nav` from `task/OS-F10-phase1`.

Life draws a tab row (Activity · Mail · Money · Web · Memory); Progress draws one (Overview · Learning · Life · Log · Goals & habits), whose "Life" clashes with the Life hub and whose Goals & habits screen does not exist. More repeats places that already have a home (Tasks, Memory, Cards, Atlas, Practice, Inbox, Time log).

Done:
- Under `v12Look` no hub has a tab row. Life opens on a landing: the Needs-you activity feed, then rows to Mail, Money, Web, Memory, Mindful practice, Browser and Companion, each with a count or a status line; each opens a detail screen with "Life" as its parent line (Part I builds Mail's page and Part J Money's; this part builds the landing and the routes).
- Progress opens on a landing that is the Overview, then rows to Learning, Life stats (renamed from "Life"), Time log, and Goals and habits only once that screen exists; each is a detail screen with "Progress" as its parent line.
- More holds only the workspace items (Settings, Connections, Security) and the Browser. Every other place has one home: Tasks under Calendar, Memory under Life, Cards, Atlas and Practice under Study, the Inbox in the bar, Time log under Progress.
- The bottom navigation keeps a hub current on its detail screens; tapping the current hub again returns to its landing.
- Tablet and desktop: the rail lists the current hub's sections under it (Study: Review, Paths, Cards, Atlas, Practice, Library; Calendar: Tasks; Life: Mail, Money and Money's areas, Web, Memory, Mindful practice; Progress: Learning, Life stats, Time log).

Files: `src/app/v12/**`, `src/app/v7/V7Shell.tsx`, `src/app/v7/routeScreens.ts`, `routeKinds.ts`, `PageHeaders.tsx`, `src/features/life/Page.tsx`, `Layout.tsx`, `NavigationPages.tsx`, `src/features/progress-v6/**`, `src/features/insights/**` (landing and names only), the More page, and their tests.

## Part I · Life › Mail as a detail screen (R15, without the AI data)

Branch: `task/OS-F10-i-mail` from `task/OS-F10-phase1`.

Mail sits under Life's tab row with a big "Mail" heading, two search boxes (the global "Search or ask Lemma… ⌘K" and "Search mail"), a 5-option segmented filter (All, Deadlines, Deliveries, Seminars, Unread) wrapping to two rows, a full Gmail connection card, and message rows of 3–4 lines with a chip row and ⋯.

Done:
- Mail is a detail screen: Back, "Mail" over "Life"; no repeated heading.
- One "Search mail" field with the filter icon inside it; no second search box and no ⌘K hint on a phone.
- The filter sheet replaces the segmented box: Tags (today's kinds: Deadlines, Deliveries, Seminars, Orders) and State (Unread); a dot on the filter icon when filters differ from the default.
- The Gmail connection is a one-line banner with Reconnect, not a card.
- Rows: an unread dot; sender and time; the subject with up to two tag chips; one line of summary when there is one; no ⋯ (swipe for the main actions, hold for more, each also reachable without gestures). Today's tags come from the sync's rules, so their chips use the grey "rule" style; the AI and "you" origins, the AI status line and the AI filters come in Part L.
- The empty state ("No indexed mail … Manage integrations") is one compact block.

Files: `src/features/life/Mail.tsx` and the mail rows, filters and banner it uses, and their tests.

## Part J · Money home and area pages, no tabs (R18)

Branch: `task/OS-F10-j-money-home` from `task/OS-F10-phase1`.

Money has two levels of tabs: Overview · Spend · Invest · Decisions · Stock, and inside them Spend (Entries · To check · Budgets · Bills), Invest (Portfolio · What you own · Goals · Rebalance · Tax), Decisions (Journal · Wishlist · Experiments), Stock (By area · Shopping list · Use first) (`src/features/money/Page.tsx`).

Done:
- Under `v12Look` no Money screen has a tab row. Money home (what Life › Money opens): the balances card with the Hide eye; a Forecast row; "Needs you" only when something waits (entries to check, bills due, decisions); then rows to every area: Spending, Budgets, Bills, Investments, Decisions, Stock, Accounts. Every page below home is a detail screen (Back, title, "Money" as the parent line).
- Spending: entries with the search field and a filter (date, category, account, source); a top row "3 entries to check · Review" that opens the review flow, plus a "To check" filter.
- Budgets: its own page; Money rules from its ⋯. Bills: Upcoming, then Paid.
- Investments: the total and the holdings, then a Tools block with rows What you own, Goals, Rebalance (Investment plans under it) and Tax.
- Decisions: one page with Waiting to decide (wishlist), Trials running (experiments) and Decided (journal).
- Stock: one page with sections Use first, Shopping list, By area.
- Accounts and Forecast are rows on Money home. Import, Settings, Chat connections, Saved payees and Handoffs are in Money home's ⋯. Log money is the + button; Ask Lemma is the search bar and "Ask Lemma before you buy".
- Every existing Money route keeps working and lands on its new page. Export Money's area list so the rail (Part H) can list it.

Files: `src/features/money/**`, `src/app/v7/MoneyInbox.tsx`, `MoneyCalendar.tsx`, `moneySearch.ts` and their tests.

> **Moved to OS-F11 (14 Dec 2026, Control).** Parts K, L and M ship in `specs/OS-F11.md`; OS-F10's PR carries Parts A–J and N.

## Part K · AI processing contracts and one approval Inbox: data (R16, R16b)

Branch: `task/OS-F10-k-ai-contracts` from `task/OS-F10-phase1`.

This part changes `supabase/**`, which deploys to production when the PR merges: follow every Safety rule in AGENTS.md (additive migrations only; a new table revokes `insert, update, delete, truncate` from `anon, authenticated` and has owner-only row-level security; command functions reset `lemma.source`, `lemma.tool` and `lemma.summary` unless `current_setting('role',true)='service_role'`). Control checks the migrations against a database before merging.

Found: a scheduled AI task (ChatGPT or Claude) runs hourly through the Lemma connector, processes mail and quick captures, tags them and keeps track of what it watches; what it produces must land in the approval Inbox. Today mail tags are one `life_activity_items.kind` set by regex in `supabase/functions/life-sync/providers.ts`; requests live in five places (`proposals`, `life_proposals`, `money_proposals`, `life_access_requests`, browser step approvals); there is no spending kind, no auto-approval and no link from a quick capture to what was made from it.

Done:
- New tables: `ai_tags` (id, name, description: an instruction to the AI about what belongs, color, ai_applies, watch, created_by owner | AI-suggested-and-approved; seeded from today's rule kinds Seminar, Deadline, Delivery, Order); `ai_item_tags` (item_ref such as `mail:…`, `capture:…`, `activity:…`, tag_id, source rule | ai | owner, confidence 0–1, rationale ≤ 140, run_id, created_at; the owner's add or remove wins and is never overwritten); `ai_item_state` (item_ref, state new | leased | processed | needs_owner | skipped, lease_id, lease_until, processed_at, run_id, summary ≤ 200; no row means not processed yet); `ai_watches` (id, title, criteria text and tag ids, status ≤ 200, linked item_refs, last_checked_at, next_check_hint, active); `ai_runs` (run_id, client claude | chatgpt | other, trigger schedule | manual, started_at, finished_at, cursor, counts seen/tagged/proposed/auto_applied, status, error); `approval_policies` ((family, kind, origin, tag?) → ask | auto | auto_and_tell, daily cap, expires_at, created_from settings | chat request).
- New columns: `origin_item_ref`, `run_id`, `confidence`, `decided_by` (owner | policy:<id> | ai_on_request) on `proposals`, `life_proposals` and `money_proposals`; `proposal_ids` on `quick_captures`. New kinds: spending (money; recording a spending is bookkeeping, not paying), clarify (any family: one question with options), tag and watch (life).
- An `approval_inbox` view (request_id, family, kind, title, summary, origin_item_ref, origin label, run_id, created_by_client, confidence, status pending | approved | rejected | expired | applied_by_rule, live, expires_at, decided_by, undo_until, a typed preview) over all five sources; access requests and browser steps are shown only, keeping their fingerprint and device rules. One `decide(request_id, approve | reject, edits?)` routes to the right table and its existing checks.
- Auto-approval: a policy can apply a request only when its confidence is at least 0.9; a spending only when its amount, date and merchant come from one receipt or bank message. Write-time rejection, whatever the policy says: access requests and browser steps, sending or replying, paying or moving money, deleting, sharing or changing access, and anything that cannot be undone. Default policies: Auto for tags, categories, tasks from mail and spending records; Ask for everything else. An auto-applied request is `approved` with `decided_by = policy:<id>` and can be undone for 7 days.
- Connector calls for the scheduled task (client-agnostic MCP, in `supabase/functions/mcp`): `runs.start(client, trigger)` returns run_id, cursor, the tags, active watches and approval policies, or "paused" when processing is paused; `intake.next(run_id, limit, kinds)` leases up to N unprocessed items for 15 minutes (so two clients never process the same item) and returns item_ref, kind, provider and provider_message_id, sender, subject, snippet, received_at, rule and owner tags; `intake.annotate(run_id, lease_id, item_ref, tags[], summary, state)` is idempotent on (item_ref, run_id) and never removes owner tags; `watches.update`; `tags.suggest` (a new tag becomes a request of kind tag); `propose(run_id, kind, payload, origin_item_ref, reason, confidence, idempotency_key)` returns the proposal id and status (pending, or approved by policy); `runs.finish(run_id, cursor, counts, status)`. "Just do it" in chat: the AI may call the existing decide(approve) on its own pending request, recorded as `ai_on_request`, within the same exclusions. Lemma never stores mail bodies: the task reads the full message with its own Gmail connector.
- A pause switch the Settings screen (Part L) can set, which `runs.start` honours.
- Tests: SQL tests in `supabase/tests/**` for the tables' row-level security, the revoke, the view and decide(); MCP tests in `tests/mcp/**` for every call, including leases, idempotency, owner tags never removed, the 0.9 threshold and every write-time exclusion.

Files: new files in `supabase/migrations/**`, `supabase/functions/mcp/**`, `supabase/functions/_shared/**`, `supabase/tests/**`, `contracts/**`, `src/data/**` types for the new view, `tests/mcp/**`, `tests/node/**`.

## Part L · The one Inbox, Approval rules, Settings › AI and Mail's AI pieces (R16b, R15)

Branch: `task/OS-F10-l-inbox` from `task/OS-F10-phase1` **after Control has merged Parts I and K into it** (Control says when).

Done:
- The Inbox (from the bar's Inbox icon) replaces the old Inbox (Cards · Plans) and lists every request from `approval_inbox`, in this order: Live (a site visit with "Expires in 1:42", Deny / Allow once); capture groups ("From your quick capture · photo, 10:12" with Approve both / Approve all); Waiting for you (approve or dismiss in the row); Applied by AI (with Undo for 7 days). Family labels in colour: Study pink, Money green, Life grey, Access amber. Tapping a request shows its preview: card faces or the plan diff; the fields and the source item; for money the amount (respecting Hide), merchant, date, category and receipt; for access the site, what it may read or do, the duration and why.
- Approval rules (its own screen, from the Inbox's ⋯): Ask or Auto per kind; Access locked to "Always ask"; the line "Never automatic: sending messages, paying or moving money, deleting, sharing"; Pause AI processing.
- Settings › AI: the tag editor (name, description for the AI, apply, watch), watches, approval rules, run history and the pause switch.
- Mail: tag chips show their origin (✦ AI, grey rule, outlined you) and the owner can add or remove a tag; one line of AI analysis on a row; the status line "AI last ran at 08:00 · 1 not processed yet"; unprocessed mail still shows, marked "Not processed yet". Mail's filter sheet gains Suggested by AI (views the AI proposes, dashed until tapped; hold to pin), Tags (+ Edit tags), State (Unread, Not processed yet, Needs you) and Tagged by (AI, Rules, You).
- Quick captures show what became of them ("3 requests · 2 applied").

Files: `src/features/proposals/**`, `src/features/settings/**` (the AI section only), `src/features/life/Mail.tsx` and its rows and filters, `src/features/capture/**`, `src/app/v7/QuickCaptureSheet.tsx` and their tests.

## Part M · Companion contracts: Claude asks, and tab links (R20, core side)

Branch: `task/OS-F10-m-companion-contracts` from `task/OS-F10-phase1`.

Done:
- An `ask_owner` step from the chat: question ≤ 200 characters, choices ≤ 3 (label ≤ 40), allow_text, expires_in ≤ 30 minutes, an optional tab_ref. The reply comes back as an `owner-message` with `answer_to` = the step id. An ignored or expired question returns "no answer"; Claude must not guess.
- `say` gains `links[]`: a tab_ref or a url, a label ≤ 40 and an optional seek_seconds. A tab_ref is stable for the life of the tab group.
- Each turn carries the thread's tab list (`{tab_ref, title, origin, active}`) so Claude can refer to tabs by number.
- Schemas, fixtures and validators in `contracts/v2` (regenerate with `contracts/generate.mjs`), the relay and tools in `supabase/functions/mcp/**` that carry them, and tests in `tests/mcp/**` and `tests/node/**`. The browser side is B46 Part E.

Files: `contracts/**`, `supabase/functions/mcp/**`, `tests/mcp/**`, `tests/node/**`.

## Part N · Planner facts that contradict each other (R8 data checks)

Branch: `task/OS-F10-n-planner-facts` from `task/OS-F10-phase1`.

Found on the Owner's account (Stats for nerds, formerly Study details): two paths whose deadline (20 Nov) has passed still report "short by 1600 min" and "short by 3663 min"; a path's "Last study day" (22 Nov) falls after its deadline (20 Nov); two different paths both require exactly 13459 min; today's capacity is 65 min, but the queue says "0 min available" and nothing explains why. Starting points: `src/features/adaptive/Views.tsx` (shows `feasibility.slack`, `time.lastStudyOn`, `q.minutes.available`), `supabase/functions/mcp/adaptive.ts` (already knows `mode === 'post_deadline'`), and the scheduler that computes `feasibility` and the queue minutes (find it). Reproduce each with fixtures; the account's data is not available to builders.

Done:
- A path whose deadline has passed reports no shortfall anywhere: Stats for nerds says "Deadline passed (was 20 Nov)" with a way to set a new deadline or archive the path, and the scheduler does not plan against the passed deadline.
- A last study day after the deadline is either prevented when it is set, or shown plainly ("Last study day 22 Nov is after the deadline 20 Nov") with the fix one tap away. Choose the one the scheduler's model supports and say why in the hand-off.
- Required minutes that come from a default or placeholder estimate are labelled as an estimate, with what they are based on. If two paths' identical figures come from a bug, fix it. Say which it was.
- When capacity is above zero but nothing is available to the queue, the queue says why ("0 min available: every path is past its last study day", or the real reason).
- A regression test for each, with fixtures. If a database function must change, do it in a new migration that replaces the function compatibly, and add the PR-body line AGENTS.md asks for ("Replaces function: <name> …") to your hand-off so Control can carry it.

Files: `src/features/adaptive/**`, the scheduler code you find, `supabase/functions/mcp/adaptive.ts`, new files in `supabase/migrations/**` only if a function must change, and their tests.

## Every part

Done:
- The behaviour fixes apply with `v12Look` on and off; visual changes only under `v12Look`. Each fix has a regression test (unit or e2e) that fails without it. Never delete, skip, retry or loosen a test; when the Owner's decision changes behaviour an existing test asserts, update only that assertion to the new behaviour and name it in the hand-off. No new dependencies; never raise the ui-lint ratchet.
- Every screen a part builds or changes follows the review's rule R5: one status per screen (loading, empty, ready or error), decided only after every input that decides the layout has settled; "pending" is never "empty" (empty means the query that owns the list succeeded with zero rows); the loading skeleton has the shape and height of the final layout; child panels take their state from the parent.
- Control checks the header and bars (R2) on an Android 15+ emulator, day and night, on every hub and detail screen, after merging the parts.
- Golden candidates: parts do not touch `docs/v7/golden-candidates/v12/**`; Control regenerates them once after merging the parts (`tests/e2e/v12-golden.spec.ts`).
- Record the part in `docs/current/OS-F10.md` under the heading `## Part <letter>` (Control joins the parts).

Tests: the affected unit tests and e2e specs, `npx tsc -b`, and the fast gate on the PR.

Scope: src/**, tests/e2e/**, tests/unit/**, tests/mcp/**, tests/node/**, supabase/migrations/**, supabase/functions/**, supabase/tests/**, contracts/**, docs/v7/golden-candidates/v12/**, docs/current/OS-F10.md

No skipping, retrying or loosening tests; no new dependencies.
