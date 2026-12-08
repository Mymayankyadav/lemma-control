# Life, Today, Components, Suggested — v8 screen review (46 families)

Reviewed phone DAY for all 46; NIGHT for today-after, life-mail, native-health-enabled, money-v7-supply-check (contrast fine: rose #d885a2 buttons carry dark text, toggles keep a visible off state).

## Today — screen review

Lens answers up front.
- Cross-area surfacing: today-after has ONE hero ("Review 20 cards") and a flat 6-row "Your spaces" list. A pending browser approval, the Money decision (electricity due 30 Nov), a Drive task or a book to continue are one-line subtitles that look identical to every other row. The only time a cross-area item gets the hero is today-connected ("Browser approval waiting"), so approvals compete with Review for one slot. Fix: hero stays single, but add a "Needs you" strip directly under it (max 3 chips/rows: approval, money decision, mail needing action) and make "Your spaces" a quieter launcher below the fold.
- Universal search/command bar: Today shows a 24px magnifier in the header, a separate inbox icon (badge 6) and a settings gear; the dock has a separate (+) Capture; Browser has its own omnibox; Life mail has its own search field; Library/Cards have theirs. Replace the header magnifier on Today with a full-width, 48px "Search or ask Lemma…" bar under the title (omnibox pattern). It takes web queries, Lemma data, "spent on food this month", and commands ("add task", "open Browser"). Keep the (+) for capture. Same bar becomes the header on Study/Life/Money as a collapsed icon that expands in place.
- Nav Option A vs B: recommend B (dock = Today · Study · Money · Browser · More) with Life and Progress under More and reachable from Today and search. Reason: Browser is the product's differentiator (floating mini-browser, Watch/Drive, approvals) and needs one-tap reach; Option A (Today · Study · Money · Life · Progress) drops Browser and promotes Life and Progress, which are low-frequency review screens. Caveat for B: "More" is then a junk drawer, so give it a pinned grid with live counts (Life 2 need you, Reader 40%), and let the owner reorder one dock slot.

### today-after · Today (home, normal)
- Purpose: Tell the owner the single best next action and list the spaces.
- Keep: One "Do this now" card with one filled button; time estimate tied to the 15:00 block.
- Problems:
  - Hero card is 205px tall of 844 for one sentence and one button; "Your spaces" then pushes Tasks below the dock, so Calendar and any evening content are never seen on first view.
  - Rows are uniform: "1 approval to review" (security-relevant, time-sensitive) has the same weight as "Topology notes 40%". No badge, no accent.
  - Header magnifier, inbox (6) and gear are three 24px glyphs with unlabelled meaning; inbox 6 vs dock Study 23 are two unexplained counters.
  - Subtitles are 12px grey and wrap to 2 lines (Reader), hurting scan at 200% text.
- Improve:
  - Add a "Needs you" list under the hero listing waiting browser approval, Drive task, money decision, mail with a deadline; each row has a trailing action button ("Review", "Open") and swipe to snooze.
  - Replace the header magnifier with a full-width search/command bar (see lens).
  - Turn "Your spaces" into a 2-column launcher grid of 56px tiles with one live number each, or collapse it behind "All spaces" once Needs-you is present.
  - Add a "Continue" row: last book page, last browser tab, last Drive file, one tap each.
  - Raise subtitle size to 14px and cap to one line with the most urgent fact first.
- AI hooks: Search bar suggests "Ask Claude about today"; "Needs you" rows get an "Ask" chip that opens the attached chat with that item as context.
- Priority: P0 · Effort: M

### today-empty · Today (first use)
- Purpose: Onboard a new owner with no data.
- Keep: Plain "Plan your day" hero with one clear Open calendar button.
- Problems:
  - Every space says "No … yet" (6 rows of negative text); the list is a wall of nothing and teaches nothing.
  - Single CTA is Calendar, but nothing offers connecting Gmail, Health Connect, a book or the browser, which is where value starts.
  - Header still shows an inbox with no badge and a gear, but no search bar to try.
- Improve:
  - Replace rows with a 4-step checklist card ("Add an exam date", "Add a book", "Connect Gmail", "Try the browser") with progress "1 of 4" and a Skip all link.
  - Hide spaces that have no data behind "Explore spaces" (one row) until used.
  - Show example search chips in the search bar ("Add a task", "Spent on food this month").
  - Make hero button adapt: first "Add exam date", then "Open calendar".
- AI hooks: "Ask Claude to set this up" button that sends a setup prompt through the connector.
- Priority: P1 · Effort: S

### today-loading · Today (loading)
- Purpose: Show Today while summary loads.
- Keep: Spaces stay tappable while loading (good: no dead end).
- Problems:
  - The loading state is a full card with text and a duplicate Open calendar CTA; there are no skeleton placeholders, so layout will jump when content arrives.
  - "Updating today" label and heading say the same thing twice.
  - Space rows have no subtitle placeholders, so owner can't tell they will fill in.
- Improve:
  - Replace hero copy with a skeleton block of the same height (title bar, two text bars, button outline) and keep the header live.
  - Add skeleton subtitles under each space row (grey bar 60% width).
  - Announce "Loading Today" once with aria-live polite; honour reduced motion (no shimmer, static bars).
  - Show cached last Today (greyed with "Updated 13:40") if available instead of blank.
- Priority: P2 · Effort: S

### today-error · Today (error)
- Purpose: Recover when refresh fails.
- Keep: Two actions (Refresh Today primary, Open Calendar secondary) and the spaces list still usable.
- Problems:
  - The two buttons sit 8px apart with similar width; a primary and a secondary of equal prominence slows the choice. Failure reason ("offline", "server") is absent.
  - Space rows show no subtitles at all, so cached data is thrown away instead of shown stale.
  - Error is a full hero rather than a non-blocking banner.
- Improve:
  - Convert to a slim banner "Couldn't refresh · Retry" under the header; keep the last good hero and rows with an "Updated 13:40" label.
  - Add the cause in plain words (offline / service) and auto-retry when connection returns.
  - Make Retry the only button; Open Calendar becomes the normal Calendar row.
  - Surface a snackbar for repeated failures with "Details".
- Priority: P1 · Effort: S

### today-connected · Today (connected/waiting, approval)
- Purpose: Surface a waiting browser approval as the day's top action.
- Keep: Approval shown as hero with an exact "Review browser approval" verb. Good priority call.
- Problems:
  - Hero doesn't say which site/what step ("which page the session wants to visit" but not the page). The owner must open it to decide anything.
  - If review cards are also due, they vanish from the hero; no way to see both.
  - Inbox badge 6 and "1 approval waiting" are different counts with no explanation.
  - Date format changes to "Mon 9 Nov" here vs "Monday, 9 November" elsewhere.
- Improve:
  - Show the host, the requested action ("Open lemma-notes.example · read only") and age ("2 min ago") in the card; add a secondary "Deny" so the quick path needs one tap, with Approve still requiring passkey inside the sheet.
  - Stack approvals as a red-free accent-edged card above the Review card instead of replacing it.
  - Use one date format.
- AI hooks: Show which chat and task started the session ("Claude · Analysis reading list") and a "Watch" shortcut to the mini-browser.
- Priority: P0 · Effort: M

### navigation-after · Navigation Option B (dock Today · Study · Money · Browser · More)
- Purpose: Dock with Browser as a first-class destination; shown on Review.
- Keep: Floating dock with a separate (+) Capture button; Study badge 23.
- Problems:
  - The Study label shows a count (23) but the page header says "Review 23" and the hero says 20 cards; three numbers for one idea (due 23, round 20, 3 later) confuses.
  - Dock is 56px tall and the 12px labels; hits near the gesture bar are easy to mis-tap.
  - "More" hides Life and Progress with no count to show something needs attention.
  - Page tabs (Review, Paths, Cards, Atlas, Practice, Library) overflow with Library clipped at the edge, and there's no scroll hint.
- Improve:
  - Recommend this option; add a dot/count on More when Life has "Needs you" items.
  - Put a long-press menu on each dock icon (Study: Start review, Cards, Atlas; Browser: New tab, Last tab; Money: Check a purchase).
  - Make the tab strip scroll with a fade at the right edge and keep the selected tab centred.
  - Hide the dock when scrolling down in long lists, show on scroll up, to regain 70px.
- AI hooks: Long-press Browser shows "Watch Claude session" if one is active.
- Priority: P1 · Effort: M

### navigation-a-after · Navigation Option A (dock Today · Study · Money · Life · Progress)
- Purpose: Alternative dock promoting Life and Progress.
- Keep: Same visual system; Life icon is clear.
- Problems:
  - Browser is not in the dock, though it is the headline feature; reaching it takes More, then Browser (2 taps), and the floating mini-browser has no obvious launcher.
  - Progress (stats) is a look-back screen used weekly; Life is a triage inbox. Together they take 40% of the prime slots.
  - No More item: where do Reader, Tasks, Calendar, Settings live?
- Improve:
  - Do not ship as is. If kept, add a Browser button to the Capture cluster or a mini-browser chip on Today.
  - Fold Progress into Study (a tab) and Life into Today's Needs-you list.
- Priority: P1 · Effort: S (decision)

## Life — screen review

Mail triage verdict (applies to life-mail, life-mail-deadline, life-mail-delivery, life-mail-seminar, native-imsc-*): the list shows 3 "Important messages" with a chevron, no sender, time, unread state, or per-row actions. Opening a message reveals a form-like card ("Enter these details in the task form. Replace any sample text already there.") followed by "Open task form". That is 3-4 taps per mail and a manual re-type. Target: swipe right = Archive/Done, swipe left = Snooze (sheet: later today / tomorrow / next week / pick), long-press = menu (Convert to task, Add to calendar, Ask Claude, Mute sender); snackbar "Moved to Tasks · Undo". Mail links should open in the floating mini-browser (not a full tab swap), with an interstitial showing the real host for untrusted links, because the AI-sourced/mail content is untrusted and the owner stays on the message.

### life · Life Activity (landing, same as life-activity)
- Purpose: Triage hub: what needs you, this week, workspace links.
- Keep: "Needs you" first, then "This week"; tab strip Activity/Mail/Money/Web/Memory.
- Problems:
  - The capture shows the same content as life-activity; two families with one design. The header differs from Today (Lemma logo + search, inbox, filter icon; Today omits the logo).
  - Rows have no inline action: "Reconnect Gmail" needs a click-through to even start; items can't be dismissed or snoozed.
  - "Your Life workspace" is cut off by the dock; unclear what's below.
  - Three different icons on the right of the header (search, inbox, sliders) with no labels.
- Improve:
  - Add trailing buttons: "Reconnect" on the Gmail row, "Review" on the memory, so one tap resolves it.
  - Support swipe to snooze/dismiss with snackbar Undo on each row.
  - Make the page header identical to Today (title left, same icon set), and remove the logo from non-home pages.
  - Add a pull-to-refresh and a "Last synced 13:40" caption.
  - Collapse "Your Life workspace" into the tab strip, since it duplicates it.
- AI hooks: A single "Ask Claude about my week" chip at top of This week.
- Priority: P1 · Effort: M

### life-activity · Life Activity (alias view)
- Purpose: Same Activity tab, route /life/activity.
- Keep: Identical grouping; background art differs only.
- Problems:
  - Pixel-identical to `life`; two families with no difference are wasted review and maintenance.
  - Same: no row actions, no swipe, no count badge on the "Needs you" heading.
  - Tab strip uses a pale rose pill with rose text; selected vs unselected is mainly colour plus underline: acceptable, but pill contrast ~1.6:1 against paper.
- Improve:
  - Merge into `life`, one route with a deep link to the tab.
  - Add count badges to tabs (Mail 2, Memory 1) so tabs act as summary.
  - Strengthen the selected tab with 2px underline and bold text (already underlined; make pill border 3:1).
- Priority: P2 · Effort: S

### life-mail · Mail (index)
- Purpose: Important indexed messages and connected sources.
- Keep: Search field at top; Gmail and IMSc sources listed with status.
- Problems:
  - Rows lack sender, date, unread dot; "Important messages" is a ranking owners can't tune. No Archive/Snooze/Done affordance, no filters (Today, Deadlines, Deliveries).
  - Gmail shows "Sign-in required to refresh" as a quiet grey subtitle; a broken source shouldn't be a table row with no accent or button.
  - "Mail index" privacy card overlaps the dock and is cut at "provider."; the long text is read on every visit.
  - Search box placeholder "Search subjects and sources" is fine but there's no scoping to the universal bar.
- Improve:
  - Add per-row sender, relative time and a type chip (Deadline, Seminar, Delivery) with icon + text, plus swipe right Done / left Snooze and long-press menu (see verdict).
  - Add filter chips under search: All · Deadlines · Deliveries · Seminars · Unread.
  - Turn the Gmail row into a banner with a "Reconnect" button at the top.
  - Move the privacy note into an info icon in the header; keep it a one-line footer.
  - Open mail links in the floating mini-browser.
- AI hooks: Select rows, then "Ask Claude to draft replies / summarise"; extracted dates offered as chips ("Add 12 Nov to Calendar").
- Priority: P0 · Effort: M

### life-mail-deadline · Mail detail: Problem set 6 (deadline)
- Purpose: Show a deadline mail and create a follow-up task.
- Keep: Deadline highlighted in a quoted card with date and source.
- Problems:
  - "Follow-up task" card explains "Enter these details in the task form. Replace any sample text already there." — it lists values and then asks the owner to retype them; "Open task form" is a handoff, not a conversion.
  - The deadline card's "Submission deadline" label is small rose text; date has no "in 3 days" relative cue.
  - No Snooze, Done, Reply, or open-original action; the only exit is Back.
  - Privacy footer takes 90px for text repeated on every message.
- Improve:
  - Replace with a one-tap "Add as task · Submit problem set 6 · due Thu 12 Nov · Real Analysis" prefilled button, plus "Edit first" link; confirm with a snackbar "Task added · Undo".
  - Add a sticky bottom action bar: Done · Snooze · Ask Claude, 48px each.
  - Show "Due in 3 days" with colour plus text.
  - Collapse the privacy footer to an info row.
- AI hooks: "Ask Claude to plan the exercises across 3 days" creating a study block.
- Priority: P0 · Effort: S

### life-mail-delivery · Mail detail: Notebook delivery
- Purpose: Delivery status from an order mail.
- Keep: "On the way" status chip, plain-language summary.
- Problems:
  - "Tracking: See the order provider" is dead text; the button below is "Back to mail index", a navigation action presented as the primary CTA on a screen with a back arrow already.
  - Status chip "On the way" is pale blue-grey on grey (borderline contrast).
  - No ETA or order link.
- Improve:
  - Make the primary action "Track order" which opens the provider page in the floating mini-browser.
  - Replace "Back to mail index" with Done / Archive (snackbar Undo).
  - Add ETA and seller if present; raise chip contrast to 4.5:1.
  - Offer "Add to Today until delivered" toggle.
- AI hooks: "Is this the right order? Compare with my Money purchases."
- Priority: P1 · Effort: S

### life-mail-seminar · Mail detail: Algebraic topology seminar
- Purpose: Seminar notice; add a calendar block.
- Keep: Date, time zone and room parsed out.
- Problems:
  - Same re-type pattern: "Enter these details in the Calendar block form and choose an end time" — the screen asks the owner to choose an end time but offers no field or default (assume 1 h).
  - Button reads "Open Calendar block form"; the result is a second screen.
  - No conflict check against the 15:00 study block.
- Improve:
  - Offer "Add 14:00–15:00 · Room 327" with a duration segmented control (30 / 60 / 90 / custom) in place, and a conflict note if any.
  - Add "Reading list" link opening in the mini-browser; add RSVP/Reply if the mail asks.
  - Add snackbar Undo after adding.
- AI hooks: "Ask Claude what to read before the seminar" (links mail to Reader).
- Priority: P1 · Effort: S

### life-memory · Memory (review suggestion)
- Purpose: Accept/edit/dismiss AI-suggested memory.
- Keep: Keep memory is the clear primary; Edit and Dismiss alongside.
- Problems:
  - Three buttons wrap onto two rows (Keep+Edit, then Dismiss alone) with 12px gaps; Dismiss is a bordered button in red text, the same weight as Edit.
  - "From browsing" provenance is a tiny label; the owner can't see which page produced it.
  - Category creation form ("Category name" + Create category) is shown inline in the main scroll, pushing Study memories down and hidden by the dock.
- Improve:
  - Use a card with Keep (filled) and a text-only Dismiss; Edit as an icon button; stack neatly in one row.
  - Add "Source: arxiv.org/… · 8 Nov" link that opens in the mini-browser.
  - Move "Create category" into a "+ New category" row opening a sheet.
  - Use swipe to Keep/Dismiss when many suggestions queue.
- AI hooks: "Why did Claude suggest this?" disclosure showing the browsing excerpt.
- Priority: P1 · Effort: S

### life-memory-dismissed · Memory (dismissed)
- Purpose: Confirmation after dismissing.
- Keep: Reversible: "Review suggestion again".
- Problems:
  - A permanent in-page card, not a snackbar; occupies 160px until reload.
  - "Review suggestion again" is a button styled as the Edit button (pencil icon); a pencil implies editing, not undo.
  - Order is odd: "Study note" and "Access" appear before the empty queue message.
- Improve:
  - Replace with a snackbar "Suggestion dismissed · Undo" that expires in 6 s, and show the queue's "All caught up" empty state.
  - Use an undo arrow icon, not a pencil.
  - Keep "Manage Life chat connections" but rename "Which chats can read memories".
- Priority: P2 · Effort: S

### life-memory-edit · Edit memory suggestion (sheet)
- Purpose: Edit wording and category before keeping.
- Keep: Bottom sheet with title, text, category; Cancel and primary.
- Problems:
  - Sheet is 540px high and covers the keyboard zone; primary button "Keep edited memory" sits at the very bottom edge without safe-area padding and will be covered by the keyboard.
  - "Cancel" is a bordered button as heavy as the primary.
  - Category select is a native grey select with no explanation of what categories do.
  - No drag handle; close X is 24px.
- Improve:
  - Add a drag handle and keep the footer sticky above the keyboard with 16px safe-area padding; Cancel as text button.
  - Make the X 48px hit area; trap focus and return it to the Edit button.
  - Add "Visible to: chats you allow" line near the category.
- Priority: P1 · Effort: S

### life-memory-saved · Memory kept
- Purpose: Confirm a saved memory and show it.
- Keep: Green check "Memory kept" plus the card showing what was stored.
- Problems:
  - Success banner persists above the content as a card with a button "Edit memory", duplicating the content card below which also needs editing.
  - Green success text (#4a6a3a-ish) on pale paper is about 5:1, fine; but the check is the only non-text cue besides colour.
  - "Study note" row appears right after with the same weight as the new memory.
- Improve:
  - Replace the banner with a snackbar "Memory kept · Undo / Edit"; show only the saved card.
  - Make the memory card itself tappable to edit and support long-press delete.
  - Add "Chats can read this" status line to the memory card so exposure is visible.
- Priority: P2 · Effort: S

### life-money · Life Money tab
- Purpose: Bill due glance and links into Money.
- Keep: "Next due" hero with Open Money primary and Review bills secondary.
- Problems:
  - "Amounts are hidden in Life" with no reveal; the hero shows "Electricity · 30 November" with no amount, so the owner can't act on it (U1).
  - A third copy of Money navigation: Open Money, Overview, Spending, Chat connections duplicate the Money dock tab.
  - Hero is 240px tall for one bill.
- Improve:
  - Add a tap-to-reveal amount (eye icon, 48px, auto-hide after 10 s) or a "₹ ••••" chip.
  - Replace the workspace list with one "Open Money" link; surface 2 upcoming bills as rows with Pay/Mark paid (opens Money, never pays in Life).
  - Make "Review bills" the secondary text link.
- AI hooks: "Ask: can I afford this month's bills?" routed to Money.
- Priority: P1 · Effort: S

### life-progress · Life progress (Insights, Life tab)
- Purpose: 7-day table of study, sleep, screen.
- Keep: Plain labelled rows readable by a screen reader.
- Problems:
  - A 7-day table as 21 stacked label/value lines; nothing is compared or charted, no trend or goal (sleep target, screen cap).
  - "Example phone data" caption is the only hint data is sample.
  - Tabs Overview/Learning/Life/Log: Life tab pill is faint.
- Improve:
  - Replace with three small multiples (sparklines, 7 points) with the daily list below behind "See table"; mark best/worst day.
  - Add a goal line (sleep ≥ 7 h) and weekly averages in a summary row.
  - Add links "Connect Health Connect" when empty.
- AI hooks: "Ask Claude why Thursday was low" with the data attached.
- Priority: P2 · Effort: M

### life-today-hidden · Today (Life section hidden)
- Purpose: Today variant when the owner hides Life/phone data.
- Keep: Same layout with "Life: Open Life" neutral subtitle (no leak of data).
- Problems:
  - This header (Lemma logo, large "Today", eyebrow date, tagline) differs from today-after (compact Today, no logo); two layouts for one screen.
  - Hero here has a decorative icon tile top-right that competes with the button; "Start review" differs from "Start 20-card review".
  - "Open Life" subtitle is a non-fact.
- Improve:
  - Pick one Today header (the compact one: more content above fold) and align copy.
  - Hide the Life row entirely when disabled and offer "Show Life" in settings.
  - Remove the decorative tile.
- Priority: P1 · Effort: S

### life-web · Life Web
- Purpose: Saved collections, recent web results, web source management.
- Keep: Collections first; each row has source + type icon.
- Problems:
  - "Manage web sources" mixes three destinations of different kinds (Browse with Claude, Review proposals, Search settings) as equal rows.
  - Recent results show arXiv/YouTube rows with no thumbnail or date; no way to open in the mini-browser or "Save" from here.
  - No search/filter for a growing history.
- Improve:
  - Add a search field; show the date and site favicon; open items in the mini-browser with a long-press menu (Open in tab, Add to collection, Ask Claude, Remove).
  - Show "1 collection waiting for review" as a badge on the collection row.
  - Move Search settings to a gear in the header.
- AI hooks: "Ask Claude to summarise this collection / build a reading plan".
- Priority: P1 · Effort: S

### life-web-collection · Web collection: Analysis reading list
- Purpose: Open a saved reading list and its items.
- Keep: Three references with type icons; collection metadata.
- Problems:
  - Row subtitles are 2-line instructions ("Open the related Topology notes PDF", "Browse related reading in the Library") which don't say what happens on tap; destinations differ (PDF, Library, text status).
  - No bulk actions, reorder, or "Start reading" primary.
  - No per-item status (read/unread, prepared) beyond text.
- Improve:
  - Add a sticky "Open all in tabs" / "Start with 1" button; show status chips (Prepared, Unread).
  - Add swipe to remove with Undo; drag handle to reorder.
  - Make the host name visible per item and open web items in the mini-browser.
- AI hooks: "Ask Claude to find a 4th reference", "Summarise compactness items".
- Priority: P2 · Effort: M

### life-weekly · Weekly review (3–9 November)
- Purpose: Week summary: study, cards due, deliveries, calendar.
- Keep: Three KPI tiles; a bar chart with labelled days.
- Problems:
  - First KPI wraps ("1 h 35 / min") to 3 lines and breaks the tile rhythm; "Delivery update 1" is not a meaningful metric.
  - Bar chart has no axis scale or goal line; zero days are 2px slivers and rely on the "0 min" label; bars are rose with 3:1 against the paper (OK) but the Wed/Fri/Sun bars carry no value labels.
  - "Daily focus minutes" select is a dropdown whose purpose is unclear (other metrics?).
- Improve:
  - Use a 2-column tile with "1h 35m" at 24px; replace the delivery tile with "Goal 62%".
  - Add a dashed goal line and value labels on bars; add a data table toggle for screen readers.
  - Add "Plan next week" primary at the end of the page.
- AI hooks: "Ask Claude for a weekly debrief and next week's plan".
- Priority: P2 · Effort: M

### native-health-access · Review Health access
- Purpose: Choose which daily totals to include.
- Keep: Plain explanation of what each data type is; Exercise unchecked by default (minimal permission).
- Problems:
  - Checked items are rose-coloured labels (Steps, Sleep) while unchecked are black; label colour changes as a selection cue and the rose text on white is ~4.6:1.
  - "Preview selected access" is vague; real Android permission step isn't named. "Example" appears several times, confusing whether this is real.
  - Cancel and primary sit side by side at the same height with 8px between.
- Improve:
  - Keep labels black and state shown in the check box only; row hit area full-width 56px.
  - Rename the primary "Continue to Android permission" and add one sentence on what happens next.
  - Place a one-line "Lemma never sends this data to a model" if true.
- Priority: P2 · Effort: S

### native-health-connect · Health Connect (off)
- Purpose: Off state and entry to set-up.
- Keep: Short, calm; privacy link exists.
- Problems:
  - Page is 70% empty; the off card states the obvious and there is no primary button — set-up is a list row "Review data access".
  - Privacy is a separate row ahead of the permission, but the owner must read it before connecting; order is right but weights equal.
  - Header says "Lemma Canary" in a tiny 12px label.
- Improve:
  - Add a filled "Set up Health Connect" button inside the off card.
  - Show a preview "What you'll see" (mini sleep/step sparkline sample) to sell the value.
  - Fold privacy into an expandable "What Lemma reads" under the button.
- Priority: P2 · Effort: S

### native-health-enabled · Health Connect (on, preview)
- Purpose: Sync choices and preview.
- Keep: Toggles with explanation text; "Turn Health off" is present.
- Problems:
  - Two toggles look off but the state text says "Health on"; the toggles' knobs are dark grey on pale grey and the on/off state is conveyed by position only (contrast ~2:1 for the track).
  - Three filled/outlined buttons stacked: Save sync choices, Preview yesterday's sync (both rose filled, same weight), Turn Health off.
  - Saving is a button rather than immediate toggling, which is not an Android convention.
- Improve:
  - Apply toggles immediately with snackbar Undo; remove "Save sync choices".
  - Add visible "On/Off" text beside toggles and 3:1 track contrast.
  - Show last sync time and a "Sync now" secondary; make Turn off a destructive text link with a confirm via snackbar Undo.
- Priority: P1 · Effort: S

### native-health-privacy · Health Connect privacy
- Purpose: Explain what's read and how to turn off.
- Keep: Concrete table (initial state, background, history).
- Problems:
  - This screen has no eyebrow ("Phone data") unlike its siblings; title is the page.
  - "Back to Health Connect" as a primary button duplicates the back arrow.
  - Doesn't say where data goes, who (chats) can read it, or how to delete synced data.
- Improve:
  - Replace button with "Open Android Health Connect settings" (the useful action).
  - Add rows: "Visible to chats: No/Yes", "Delete synced data" with snackbar Undo window.
- Priority: P2 · Effort: S

### native-imsc-connected · IMSc mail (connected)
- Purpose: Manage the connected institutional mailbox.
- Keep: Status card in green, scope statement ("sender, subject and a brief snippet").
- Problems:
  - "Open mail index" and "Refresh example index" labels include the word "example" (prototype copy leaks).
  - "Review disconnect" is a vague outlined button; disconnect flow unclear.
  - No last-refresh time, count of indexed mails, or sync error handling.
- Improve:
  - Show "Last refresh 13:40 · 214 mails indexed" and pull-to-refresh.
  - Rename "Disconnect" with a confirm snackbar Undo; add rule list (e.g. "Seminar notices").
  - Drop "example" strings from production copy.
- Priority: P2 · Effort: S

### native-imsc-login · Connect IMSc mail
- Purpose: Institutional sign-in handoff.
- Keep: Lock icon; stating that sign-in happens in its own window; scope row.
- Problems:
  - The primary reads "Use example mailbox", while the real action is sign-in; identity is "student@example.invalid".
  - The AI/Lemma never sees passwords: not stated.
  - Cancel is a bordered button equal to the primary.
- Improve:
  - Label "Sign in with IMSc" opening the provider window; add "Lemma never sees your password".
  - Make Cancel a text button; return the owner to the previous screen with a snackbar if sign-in fails and a Retry.
- Priority: P2 · Effort: S

### native-imsc-mail · IMSc mail (off)
- Purpose: Off state and entry to connect.
- Keep: Short and clear.
- Problems:
  - Page is 65% empty; the only action is a list row with a paper-clip icon (reads as "attachment", not connect).
  - No explanation of the benefit (seminar notices become calendar blocks).
- Improve:
  - Put a filled "Connect IMSc mail" button in the status card; use a link/plug icon.
  - Add a one-line benefit and the example of seminar to calendar.
- Priority: P2 · Effort: S

### native-phone-data · Phone data (hub)
- Purpose: List the three device data sources.
- Keep: Status in each subtitle (Off / Disconnected); permission note.
- Problems:
  - Status is grey text; no on/off chip or colour-independent badge; all three look the same.
  - 60% of the screen empty on phone; on iPad this screen is not available (phone only) but the owner uses the website there.
  - No overall "what Lemma sees" summary.
- Improve:
  - Add status chips ("Off", "On · Steps, sleep", "Disconnected") right-aligned.
  - Add a summary footer "Nothing leaves the phone except daily totals" if true; link to Android settings.
- Priority: P2 · Effort: S

### native-screen-time · Screen time (off)
- Purpose: Explain and start Usage Access.
- Keep: Clear dependence on Android Usage Access.
- Problems:
  - The single button "Preview Usage Access" is ambiguous (preview vs enable); iconography is a shield.
  - No statement of what's shown (categories) with a mock chart.
- Improve:
  - Rename to "Open Android Usage Access" with 1-line "You'll be taken to Settings"; show a sample chart.
- Priority: P2 · Effort: S

### native-screen-time-enabled · Screen time (on, preview)
- Purpose: Per-app display choices.
- Keep: Per-app toggles default off (privacy by default).
- Problems:
  - Same toggle contrast issue as Health (dark grey knob, pale track, no on/off text).
  - "Save display choices" button instead of immediate toggles.
  - "Turn off screen time in review" is a row with a clock icon, looks like a navigation link not a destructive action.
  - "Daily totals preview" shows only "All apps grouped by category", no actual numbers.
- Improve:
  - Make toggles immediate with text state; show a real 7-day chart preview.
  - Style turn-off as a destructive text row with Undo snackbar.
- Priority: P2 · Effort: S

## Components — screen review

### components-default · Default (Everyday controls)
- Purpose: Reference for default button, header, input states.
- Keep: 16px keyline, 48px controls note, primary + secondary pairing ("Start review" / "See your day").
- Problems:
  - Page header sample shows three 48px icon buttons (search, inbox, sliders) but live screens use bare 24px glyphs; spec and screens disagree.
  - Sample has Search, Inbox, Filter but no label strategy (content-description) shown.
  - Component tab strip shows 3 chars of the next tab, hard to know there are 8 states.
- Improve:
  - Add a "universal bar" component (48px pill with search icon, placeholder, mic, command chip) and a snackbar-with-Undo and swipe-row component, as they are used everywhere but missing.
  - Annotate labels/roles/focus ring next to each sample; show a visible 2px focus ring example.
  - Make live headers use these 48px buttons.
- Priority: P1 · Effort: M

### components-disabled · Disabled
- Purpose: Disabled controls with reason and recovery.
- Keep: The principle "reason, then a way forward" — excellent; read-only field with persistent explanation.
- Problems:
  - Disabled "Add to calendar" has grey text on grey (~1.9:1); allowed for disabled, but it sits directly above an enabled "Connect a calendar" in rose, so the disabled button looks like a placeholder.
  - Explanation sits beneath the primary, below the fold on small phones.
- Improve:
  - Put the reason above the disabled control, and use aria-disabled with focusable controls that announce the reason.
  - Prefer replacing the disabled button with the enabling action alone.
- Priority: P2 · Effort: S

### components-empty · Empty
- Purpose: First-use and no-results patterns.
- Keep: One clear next step plus an explore route; no-results keeps the query editable.
- Problems:
  - The first-use card places a 3-line serif headline with two buttons, 330px tall for a list that is empty.
  - No-results offers only "No matches. Try another search"; no suggestions, spelling, or "search the web / ask Claude" fallback.
  - The clear glyph in the search field is a backspace icon, ambiguous vs X.
- Improve:
  - Add "Search the web for 'complex analysis'" and "Ask Claude" buttons under No matches, tying into the universal bar.
  - Use an X clear icon with a 48px hit area.
- AI hooks: No-results fallback to Claude/web.
- Priority: P1 · Effort: S

### components-error · Error / Recovery
- Purpose: Recoverable error and field validation.
- Keep: Cause + safe route (saved plan still here, last available time); inline validation retains input; text + icon, not colour alone.
- Problems:
  - Red error border and red text ~4.6:1; OK, but the error icon is in a rose tile that looks like normal state.
  - Two buttons of equal width; for network errors a snackbar would be less disruptive.
  - Validation message appears only after saving; no example of live validation.
- Improve:
  - Add a snackbar-with-Retry variant for transient errors and a banner for page level; keep this card for blocking errors.
  - Add aria-live announcement guidance and focus moves to the first invalid field.
- Priority: P2 · Effort: S

### components-loading · Loading
- Purpose: Skeleton and progress patterns.
- Keep: Stable row geometry skeletons; "View loaded state" demo.
- Problems:
  - Skeleton rows are 3 identical grey bars with no shimmer/reduced-motion note; "Checking for the latest sources…" text duplicates.
  - Not shown: progress for long jobs (deep research, downloads) with cancel; offline.
- Improve:
  - Add a determinate progress row with Cancel and a "Running in background" variant for AI jobs.
  - Spec reduced motion (static bars) and a 10 s timeout to the error pattern.
- Priority: P2 · Effort: S

### components-pressed · Selected (pressed/selected states)
- Purpose: Selected tab/toggle/checkbox states.
- Keep: State shown by fill, icon and label together (Bookmark filled + rose border); segmented control Day/Week/Agenda.
- Problems:
  - Family id says "pressed" but the screen shows "Selected"; actual pressed (ripple), focus and hover states are never shown.
  - Selected segment is white on beige; selection contrast ~1.2:1 against the track (relies on text colour); unselected checkbox border pale.
- Improve:
  - Add rows for pressed (ripple 12% overlay), focus-visible (2px ring, 3:1) and hover (web).
  - Give the selected segment a 1px rose border plus bold text.
  - Add the long-press and swipe-reveal states.
- Priority: P1 · Effort: S

### components-shell · Shell (Today layout, dock)
- Purpose: Shows the shell: header, hero, spaces, dock, Capture.
- Keep: Floating dock plus Capture; calm greeting; "Pick up where you left off".
- Problems:
  - Greeting "Good afternoon." large serif hero uses 100px before content; actual Today dropped it (inconsistent).
  - Dock overlaps the "Coming up" row (content scrolls behind with no bottom padding visible); the dock is 56px with 12px labels.
  - Shell sample has Money "Review your upcoming bill" but real Today says "Electricity due 30 Nov"; copy drift.
- Improve:
  - Define the dock safe area (content padding-bottom 96px) and the auto-hide-on-scroll behaviour in the spec.
  - Add the floating mini-browser chip and its minimised bubble as a shell component, and the universal bar slot.
  - Sync sample copy with the real Today.
- AI hooks: Shell slot for the mini-browser and "Ask" entry.
- Priority: P1 · Effort: M

### components-today-feedback · Today feedback (day complete, morning brief)
- Purpose: End-of-day completion and morning brief.
- Keep: Positive, calm completion; three outcome numbers.
- Problems:
  - Two buttons: "Open day review example" (filled) and "See progress"; "example" copy leaks and the primary reads like a prototype action.
  - Stat boxes have 12px labels wrapping ("Cards reviewed") and 3 different box heights.
  - Morning brief starts below the fold; nothing says when it appears.
- Improve:
  - Make "See tomorrow" the primary and Progress a text link; add Undo snackbars for completed tasks.
  - Align stat tiles (label one line, 14px+).
  - Show the brief on Today after 06:00 as the hero until dismissed.
- Priority: P2 · Effort: S

## New suggested features — screen review

### money-v7-hub · Money hub (Overview)
- Purpose: Cash snapshot, rent risk and entry to "Check a purchase".
- Keep: Leads with the decision ("Rent is due on 3 December … shortfall ₹449") and actions; "Sample data" label; eye icon for hiding amounts.
- Problems:
  - "Snapshot on 28 November" and "Sample data" are two grey lines of 14px; fine, but the page header icon cluster (eye, search, ellipsis) is unlabelled.
  - Hero card has two buttons (filled Check a purchase, outlined Open cash forecast); next card repeats the same numbers in 5 rows, so the first screen is 70% numbers.
  - The tab strip Overview/Spend/Invest/Decisions/Stock fits, but "Stock" (milk) is out of place for a finance tab.
  - Numbers right-aligned but "Projected cash" wraps to its own line.
- Improve:
  - Keep as the Money home; add a pinned "Ask about money…" universal-bar row ("spent on food this month").
  - Show a tiny cash timeline (today → 3 Dec) beside the shortfall so the risk is visual, not only text.
  - Move Stock under Decisions or Home; add a Needs-you row for pending decisions.
  - Make the eye a labelled "Hide amounts" toggle that persists, and mirror it in Life Money (see life-money).
- AI hooks: "Ask Claude what to cut to cover the shortfall" (read only; never pays).
- Priority: P1 · Effort: M

### money-v7-cash-check · Check a purchase
- Purpose: Scenario calculator: effect of a purchase on cash through 3 Dec.
- Keep: Radio cards for salary timing (large targets, rose selected); reset button.
- Problems:
  - The form shows "Purchase (INR) 0" and a category select side by side at 160px; "Skip category" is a native select with an arrow glyph and low-contrast grey fill.
  - Results ("Projected cash") are below the fold behind the dock; the owner must press "Calculate scenario" (extra step) instead of seeing live results.
  - Reset inputs is an equal-weight outlined button.
- Improve:
  - Calculate live as inputs change and pin a result bar at the bottom ("Cash on 3 Dec ₹61,551 · OK / short by ₹449") above the dock.
  - Use a numeric keypad with a ₹ prefix and quick chips (₹500, ₹1,000, ₹5,000).
  - Make Reset a text link; replace "Skip category" with chips of recent categories.
  - Add "Save as a decision" and "Ask Claude" on result.
- AI hooks: Accept a price from a product page in the mini-browser ("Check this purchase" from a shopping page); never completes a purchase.
- Priority: P1 · Effort: M

### money-v7-supply-check · Milk stock check
- Purpose: Decide use first / add to shopping plan / recheck for perishable stock.
- Keep: Plain suggestion sentence and the estimate basis ("0.5 L/day … threshold"); radio list of next actions.
- Problems:
  - The decision table rows (Count used / Time to low stock / Recorded use-by) are 36px tall with label top-left and value right and the rows overlap borders (cells look clipped, label baseline touches the divider).
  - "Try a different count" is a collapsed accordion; the only way to correct the count is hidden.
  - Radio list continues under the dock; the primary action button is hidden below the fold.
  - "Use first" vs "Add to shopping plan": the screen does not show effects; Stock under Money tabs (see hub).
- Improve:
  - Set rows to 48px with 16px padding and a stepper (− 1 L +) for the count inline.
  - Pin a sticky "Save decision" button above the dock; after saving, a snackbar with Undo.
  - Add the "Add to shopping plan" result preview ("Adds milk to the Zomato/grocery list — no order is placed").
  - Surface "Use by 30 Nov" as a chip with a date tied to Today's Needs-you list.
- AI hooks: "Check stock from photo" via Capture; Claude suggests quantities but never orders.
- Priority: P2 · Effort: S

### product-planning-goals · Study goals
- Purpose: List weekly/monthly study-time goals.
- Keep: Grouped by period; "Add a goal" top primary.
- Problems:
  - Goals show only the target ("4 h weekly · Real Analysis"), not progress this week; the list's usefulness is nil without "1 h 35 of 4 h".
  - All three rows share the same target icon; no progress bar or ring.
  - Page is 40% empty; the "New suggested feature" label in the header is prototype scaffolding.
- Improve:
  - Add a progress bar and "2 h 25 left · 4 days" to each row (text plus bar, not colour alone).
  - Add swipe to edit/delete with Undo and put goals as a card on Study and Weekly review.
  - Replace the generic target icon with the ring itself.
- AI hooks: "Ask Claude to rebalance goals given the exam in 3 days".
- Priority: P1 · Effort: S

### product-planning-goal-edit · New study goal
- Purpose: Create a repeating time target.
- Keep: Compact form, plain labels, Cancel and Add goal.
- Problems:
  - Target (hours) uses a native number spinner (tiny up/down arrows, <24px each) and empty field with no placeholder or unit; "Weekly" and "All paths" are grey native selects.
  - Add goal is enabled on an empty form; errors only on submit (unknown).
  - "Edits stay in this review" copy leaks prototype text.
- Improve:
  - Use a stepper with +/- 48px buttons and quick chips (2 h, 4 h, 6 h) and a "per week" unit label; disable or validate Add goal until name and target valid, with an inline error.
  - Use a segmented control for Weekly/Monthly and a chip picker for path.
  - Show an affordability sentence ("4 h/week ≈ 34 min/day").
- Priority: P2 · Effort: S

## Area-wide patterns
- No row in Life or Today has swipe actions, snackbar Undo, or long-press menus; every action is a chevron navigation. Add them globally (Done, Snooze, Dismiss, Convert to task).
- "Handoff" forms ("Enter these details in the task form…", "Open Calendar block form") force retyping. Prefill and confirm in place, with Undo.
- Prototype copy leaks into UI: "example", "in review", "preview", "Replace any sample text". Strip before shipping.
- Search is scattered (header magnifier, mail field, library field). One universal bar at the top of Today and a collapsed icon elsewhere.
- Many pages are 60-70% empty (native screens, Study goals) while dense pages (Today, Mail) lose content under the dock. Pad content bottom 96px and let sparse pages add a benefit/preview block.
- Status communicated mostly by grey subtitles; add chips with text + icon, counts on tabs and More.
- Toggles and "Save" buttons: use immediate toggles with explicit On/Off text and 3:1 track contrast; avoid Save for toggles.
- Mail, web results and collections should open links in the floating mini-browser; show the real host for untrusted links.

## Top 10 changes for this area
1. today-after / today-connected: Add a "Needs you" list (approvals with host + Deny, money decision, mail deadlines, Drive tasks, continue reading) under the single hero.
2. today-after / today-empty: Replace the header magnifier with a full-width universal search/command bar.
3. life-mail / life-mail-deadline / life-mail-seminar: Triage rows with swipe Done/Snooze, long-press menu and one-tap prefilled "Add as task / Add to calendar" with snackbar Undo; open mail links in the mini-browser.
4. navigation-after vs navigation-a-after: Ship Option B (Browser in dock), put Life/Progress under More with a needs-attention dot, add dock long-press shortcuts.
5. life / life-activity: Inline action buttons on Needs-you rows (Reconnect, Review) and merge the duplicate family.
6. life-money / money-v7-hub: Tap-to-reveal amounts and surface the bill amount and decision (hide toggle shared across Life and Money).
7. native-health-enabled / native-screen-time-enabled: Immediate toggles with text state and contrast, drop "Save" buttons, add last-sync and sync-now.
8. money-v7-cash-check / money-v7-supply-check: Live result bar and sticky Save above the dock; 48px rows and steppers.
9. components-default / components-pressed / components-shell: Add universal bar, snackbar-Undo, swipe row, mini-browser bubble, pressed/focus states to the library.
10. today-error / today-loading: Replace hero-takeover with skeleton and a slim retry banner that keeps cached data.
