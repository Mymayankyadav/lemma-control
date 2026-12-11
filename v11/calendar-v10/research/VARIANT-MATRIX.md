# All 200 calendar implementations

Each row changes the principal decision surface or interaction. Names and descriptions are generated from the same registry used by the HTML deck. The linked sources support competitor observations; the proposed designs and tradeoffs are original to this exploration.

## 01 · Day plan

Read the commitments and free time in one study day.

Proposed route: `/calendar?view=day`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-01-day-plan-a-web) | Time marks | Vertical timeline | Vertical hour ruler with blocks proportionate to duration, an open interval selected and a next action beside it. | Precise time placement on a familiar grid. |
| [B](../lemma-calendar-design-review-v10.html#cal10-01-day-plan-b-web) | Study dial | Radial time dial | Select a labeled event arc or its matching list item to inspect the date and nearby openings. | Day shape is easy to perceive; exact ranges appear in the detail. |
| [C](../lemma-calendar-design-review-v10.html#cal10-01-day-plan-c-web) | Daybook | Ruled ledger | Chronological entries in a ruled two-column ledger; select an entry to open its time and links. | Readable for sequential review; spatial gaps need a printed duration. |
| [D](../lemma-calendar-design-review-v10.html#cal10-01-day-plan-d-web) | Dayparts | Daypart panels | Morning, afternoon and evening panels with occupied minutes and open windows; select a segment. | Broad dayparts aid planning at the cost of minute-level position. |
| [E](../lemma-calendar-design-review-v10.html#cal10-01-day-plan-e-web) | Next up | Upcoming block stack | One large upcoming block with a compact day strip, a previous entry and the item after it; step through blocks. | The next commitment leads while the rest stays one action away. |

**Recommended: A · Time marks.** A timed grid shows the length and position of each commitment. Empty-space creation, event movement and an exact-time editor all work from the same day.

Sources: [Source 1](https://support.google.com/calendar/answer/37034?hl=en)

## 02 · Rolling three days

Find room for study in a three-day window.

Proposed route: `/calendar?view=three-days`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-02-rolling-three-days-a-web) | Three columns | Aligned three-day grid | Three aligned day columns on one time grid; pick a day/time directly. | Aligned axes reveal collisions across nearby dates. |
| [B](../lemma-calendar-design-review-v10.html#cal10-02-rolling-three-days-b-web) | Contact sheet | Selectable small multiples | Three small multiples with identical axes and one enlarged selection; promote a miniature. | Small multiples aid comparison while reserving detail for one day. |
| [C](../lemma-calendar-design-review-v10.html#cal10-02-rolling-three-days-c-web) | Rolling strip | Continuous time ribbon | A continuous 72-hour ribbon with midnight breaks and a movable day window. | A continuous strip makes transitions across midnight clear. |
| [D](../lemma-calendar-design-review-v10.html#cal10-02-rolling-three-days-d-web) | Day index | Indexed daily agenda | Three dated tabs and a full-width selected agenda; switch focus without horizontal scrolling. | One full-width agenda remains readable on a narrow phone. |
| [E](../lemma-calendar-design-review-v10.html#cal10-02-rolling-three-days-e-web) | Gaps | Free-window comparison | Three day cards ranked by their longest free interval, with comparable minute bars; choose a suitable gap. | Free-time comparison takes precedence over full event details. |

**Recommended: A · Three columns.** Three aligned dates expose whether a study block fits around fixed commitments. A single scale makes the Tuesday overlap and the next day’s openings comparable.

Sources: [Source 1](https://www.morgen.so/guides/how-to-navigate-your-calendar-in-morgen)

## 03 · Week board

Compare study paths and commitments across a week.

Proposed route: `/calendar?view=week`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-03-week-board-a-web) | Weekly grid | Seven-day schedule grid | Move or resize blocks on a seven-day grid. On phone, the date rail opens a precise three-day window. | A familiar grid supports time-of-day comparison. |
| [B](../lemma-calendar-design-review-v10.html#cal10-03-week-board-b-web) | Week ledger | Day-by-day ledger | Days as rows, an occupancy sparkbar for each, and time-ordered event text. | Rows give long activity titles room to breathe. |
| [C](../lemma-calendar-design-review-v10.html#cal10-03-week-board-c-web) | Subject lanes | Subject-by-day matrix | Real Analysis, Topology and Linear Algebra as rows against day columns; choose a path. | Study-path grouping highlights subject balance. |
| [D](../lemma-calendar-design-review-v10.html#cal10-03-week-board-d-web) | Week foldout | Weekday and weekend columns | Five workdays dominate, Saturday and Sunday share a condensed weekend panel; expand a weekend day. | Weekdays gain width while weekend detail is disclosed on demand. |
| [E](../lemma-calendar-design-review-v10.html#cal10-03-week-board-e-web) | Week ribbon | Horizontal occupancy bands | Seven equally sized occupancy strips with a draggable focus window; inspect one date in a panel below. | Compact strips make week occupancy easy to compare. |

**Recommended: A · Weekly grid.** The week grid retains familiar time geometry and concurrent events. On a phone, the seven-date rail controls an enlarged three-day slice.

Sources: [Source 1](https://support.google.com/calendar/answer/37034?hl=en)

## 04 · Month overview

Find a date by study load, commitments or upcoming deadlines.

Proposed route: `/calendar?view=month`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-04-month-overview-a-web) | Month pages | Monthly event grid | Full month with named events in large cells and a selected date's action strip. | Named dates support recognition, with limited room in dense cells. |
| [B](../lemma-calendar-design-review-v10.html#cal10-04-month-overview-b-web) | Monthly index | Date index with page detail | Numbered dates in a narrow continuous list and wider active-week details; jump via list. | A narrow date index preserves generous space for one selected schedule. |
| [C](../lemma-calendar-design-review-v10.html#cal10-04-month-overview-c-web) | Study heatmap | Weighted date matrix | Month matrix filled by planned minutes; choose a cell to see its components. | The relative density reads quickly; exact minutes require selection. |
| [D](../lemma-calendar-design-review-v10.html#cal10-04-month-overview-d-web) | Week bands | Weekly bands | One wide row per calendar week with daily block markers and a common selected-day line. | Whole-week bands facilitate workload comparison. |
| [E](../lemma-calendar-design-review-v10.html#cal10-04-month-overview-e-web) | Deadline map | Chronological deadline spine | Month divided into weekly columns, significant deadlines anchored on a central day axis; select a due marker. | The deadline sequence leads while ordinary commitments stay in date details. |

**Recommended: A · Month pages.** A named-event month offers a quick route from a date to its agenda. The preview keeps the selected date when the reader switches into Day.

Sources: [Source 1](https://support.google.com/calendar/answer/37034?hl=en)

## 05 · Agenda

Read an ordered plan or identify an available interval.

Proposed route: `/calendar?view=agenda`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-05-agenda-a-web) | Date spine | Dated timeline | Sequential entries grouped by date, with adjacent time range and path. | Chronology reads naturally from top to bottom. |
| [B](../lemma-calendar-design-review-v10.html#cal10-05-agenda-b-web) | Time ledger | Agenda table | Row columns for date, start, title, path and duration; select a row for more. | Aligned columns support exact comparison across dates. |
| [C](../lemma-calendar-design-review-v10.html#cal10-05-agenda-c-web) | Free intervals | Gap-first agenda | Interleave named commitments with open gaps and a direct “Use this time” action. | Explicit gaps make booking time easy and lengthen the agenda. |
| [D](../lemma-calendar-design-review-v10.html#cal10-05-agenda-d-web) | Path index | Grouped path index | Collapsible subject sections, with chronology inside each and a date filter. | Path grouping supports subject work across different dates. |
| [E](../lemma-calendar-design-review-v10.html#cal10-05-agenda-e-web) | Day cards | One-day card deck | Horizontal date navigator and one compact sheet per day; switch one day at a time. | One date stays prominent with simple next-day navigation. |

**Recommended: C · Free intervals.** Scheduled blocks alternate with genuinely available intervals. A learner can place a short study session directly into an opening and undo the change.

Sources: [Source 1](https://support.google.com/calendar/answer/37034?hl=en)

## 06 · Jump to date

Choose a precise civil date and inspect its schedule.

Proposed route: `/calendar/date`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-06-jump-to-date-a-web) | Month picker | Civil date grid | Monday-first grid with current and selected date differentiated. | Direct date selection uses a familiar month surface. |
| [B](../lemma-calendar-design-review-v10.html#cal10-06-jump-to-date-b-web) | Year index | Twelve-month index | Twelve month miniatures with selected month enlarged beneath; select month, then day. | A year can be scanned in one view with smaller date marks. |
| [C](../lemma-calendar-design-review-v10.html#cal10-06-jump-to-date-c-web) | Type a date | Typed date command | Date command input with a validated absolute date and small contextual week; accept result. | An explicit date field is quickest for a known destination. |
| [D](../lemma-calendar-design-review-v10.html#cal10-06-jump-to-date-d-web) | Week navigator | Calendar week list | List of calendar weeks with their date ranges; select a week and then a weekday. | Week ranges suit term planning and require a second day choice. |
| [E](../lemma-calendar-design-review-v10.html#cal10-06-jump-to-date-e-web) | Offset ruler | Relative date ruler | Relative jumps of one day, a week and a month; show exact destination before opening. | Relative jumps are quick when the destination month is unfamiliar. |

**Recommended: A · Month picker.** The Monday-first month picker supports arrow keys, Home, End and month paging. Its selected date has an explicit destination preview.

Sources: [Source 1](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/)

## 07 · Create a time block

Place a named study or personal block into the calendar.

Proposed route: `/calendar/blocks/new`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-07-create-block-a-web) | Paint time | Direct interval selection | Drag an empty time range; the draft carries exact times and duration. | An interval can be chosen in one gesture with an equivalent form. |
| [B](../lemma-calendar-design-review-v10.html#cal10-07-create-block-b-web) | Quick capture | Parsed capture form | Interpret a sentence about a study session; correct the parsed date/time/path before saving. | Natural phrasing is fast when the interpreted fields are reviewed. |
| [C](../lemma-calendar-design-review-v10.html#cal10-07-create-block-c-web) | Time form | Timed or all-day event form | Choose clock times or an inclusive civil-date range, then save its availability and study details. | Exact inputs support both date ranges and timed events, with little spatial context during entry. |
| [D](../lemma-calendar-design-review-v10.html#cal10-07-create-block-d-web) | Use a gap | Available-window chooser | Choose an available interval, fit a preset length inside it, then name the time block. | Available windows reduce overlap risk. |
| [E](../lemma-calendar-design-review-v10.html#cal10-07-create-block-e-web) | From a template | Study template shelf | Pick a review, proof or reading session with a duration and path; choose its date/time. | Reusable study starters reduce repeated entry. |

**Recommended: A · Paint time.** Dragging a timed interval gives a proportional preview before saving. A short phone tap or typed time fields support precise entry.

Sources: [Source 1](https://flexibits.com/fantastical/help/adding-events-and-tasks)

## 08 · Move a block

Change a block’s date or start while preserving its duration.

Proposed route: `/calendar/blocks/move`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-08-move-block-a-web) | Ghost and drop | Ghost placement grid | The original remains faint while the destination range snaps to a new slot, preserving length. | The source and destination stay spatially connected. |
| [B](../lemma-calendar-design-review-v10.html#cal10-08-move-block-b-web) | Destination list | Ranked destination list | Select a free candidate by date and range, with the source shown just above the list. | A candidate list reduces searching for viable free time. |
| [C](../lemma-calendar-design-review-v10.html#cal10-08-move-block-c-web) | Time nudge | Time and date steppers | Explicit day and quarter-hour controls, corresponding updated range, and an Apply action. | Small adjustments can be made without pointing precisely. |
| [D](../lemma-calendar-design-review-v10.html#cal10-08-move-block-d-web) | Across dates | Destination month picker | Select a destination in a small month grid, retain the start time, then confirm. | A long jump preserves the existing clock time. |
| [E](../lemma-calendar-design-review-v10.html#cal10-08-move-block-e-web) | Before/after | Before-and-after schedules | Compare source and draft in aligned day schedules beside a date/time editor. | Side-by-side schedules expose the consequences of a move. |

**Recommended: A · Ghost and drop.** The original and proposed positions share a calendar surface. Moving by touch requires a deliberate hold and the saved change can be undone.

Sources: [Source 1](https://flexibits.com/fantastical/help/editing-events-and-tasks)

## 09 · Resize duration

Adjust a time boundary and inspect the resulting duration.

Proposed route: `/calendar/blocks/resize`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-09-resize-duration-a-web) | Edge handles | Two-endpoint time grid | Show both handles and move the end independently on a vertical time ribbon. | Independent handles give fine control of either boundary. |
| [B](../lemma-calendar-design-review-v10.html#cal10-09-resize-duration-b-web) | Duration presets | Duration preset sheet | Select a duration chip; end time updates with the fixed start shown. | Common study lengths are available in one selection. |
| [C](../lemma-calendar-design-review-v10.html#cal10-09-resize-duration-c-web) | Endpoint form | Paired time fields | Start and end fields flank a printed duration; select and edit just one endpoint. | An exact start and end remain editable without dragging. |
| [D](../lemma-calendar-design-review-v10.html#cal10-09-resize-duration-d-web) | Boundary ruler | Horizontal boundary ruler | Select an end time on a horizontal marked scale while the start is pinned. | A fixed origin makes a changed end easy to inspect. |
| [E](../lemma-calendar-design-review-v10.html#cal10-09-resize-duration-e-web) | Fit the gap | Available-time window | Offer remaining continuous time before a known following commitment and preview the result. | The next commitment determines the usable upper bound. |

**Recommended: A · Edge handles.** Separate start and end handles make duration a spatial decision. Precise time controls retain the opposite endpoint and provide a keyboard route.

Sources: [Source 1](https://flexibits.com/fantastical/help/editing-events-and-tasks)

## 10 · Duplicate a block

Schedule an independent copy of a study commitment.

Proposed route: `/calendar/blocks/duplicate`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-10-duplicate-block-a-web) | Place a copy | Copy placement grid | Visible source and new destination; embedded copy symbol distinguishes copy from move. | Placement makes the additional block visible before committing. |
| [B](../lemma-calendar-design-review-v10.html#cal10-10-duplicate-block-b-web) | Copy to dates | Multi-date calendar | Select exact dates on a month sheet and preview each separate duplicate before applying. | Batch duplication can target nonconsecutive dates. |
| [C](../lemma-calendar-design-review-v10.html#cal10-10-duplicate-block-c-web) | Copy and adjust | Editable copy sheet | Form seeded with source title, material and length; edit only the new block. | The original metadata is available in an editable copy. |
| [D](../lemma-calendar-design-review-v10.html#cal10-10-duplicate-block-d-web) | One-week offset | Two-week comparison | Compare this and next week, preserving weekday/time and confirming the additional entry. | Keeping the same weekday is efficient for a one-off repeat. |
| [E](../lemma-calendar-design-review-v10.html#cal10-10-duplicate-block-e-web) | Linked material | Study-link checklist | Select which optional task/checkpoint links to carry; review the copy and source separately. | Choosing copied study links takes an extra explicit step. |

**Recommended: B · Copy to dates.** A month picker creates independent copies on one or more selected dates. The original block and its optional study links remain visible.

Sources: [Source 1](https://flexibits.com/fantastical/help/keyboard-shortcuts)

## 11 · Delete and undo

Remove one planned block and restore it through local Undo.

Proposed route: `/calendar/blocks/delete`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-11-delete-undo-a-web) | Review sheet | Removal confirmation | Review the selected item and its exact date before confirming removal. | A concise review makes the affected block identifiable. |
| [B](../lemma-calendar-design-review-v10.html#cal10-11-delete-undo-b-web) | Before and after | Occupancy comparison | Two occupancy strips show the 50-minute interval the removal releases. | A visual comparison shows exactly which time becomes free. |
| [C](../lemma-calendar-design-review-v10.html#cal10-11-delete-undo-c-web) | Agenda removal | Agenda row action | Select a named block from a dated list, remove it in place, and restore it with Undo. | In-place removal preserves chronology and nearby context. |
| [D](../lemma-calendar-design-review-v10.html#cal10-11-delete-undo-d-web) | Link impact | Study link impact diagram | Review the original task, path and the calendar allocation before removing only the block. | Linked study material remains identifiable during removal. |
| [E](../lemma-calendar-design-review-v10.html#cal10-11-delete-undo-e-web) | Activity history | Local activity ledger | Remove the selected item and restore it through a dated local history entry. | A reversible history entry makes recovery discoverable. |

**Recommended: A · Review sheet.** A confirmation names the exact occurrence and shows how much time it releases. The linked task remains available and Undo restores the block.

Sources: [Source 1](https://support.google.com/calendar/answer/37034?hl=en)

## 12 · Repeat pattern

Define the cadence of a recurring study commitment.

Proposed route: `/calendar/blocks/repeat`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-12-repeat-pattern-a-web) | Weekly rhythm | Seven-day pattern grid | Toggle weekdays on an hour grid and adjust the start and end shared by the selected occurrences. | Weekday toggles map directly to a recurring study habit. |
| [B](../lemma-calendar-design-review-v10.html#cal10-12-repeat-pattern-b-web) | Rule sentence | Inline recurrence sentence | Compose frequency, weekday and end condition with inline controls and examples. | A readable sentence exposes rule components in sequence. |
| [C](../lemma-calendar-design-review-v10.html#cal10-12-repeat-pattern-c-web) | Month positions | Monthly rule grid | Choose an ordinal weekday or a date number in a month with matched future cells. | A monthly ordinal can be distinguished from a fixed day number. |
| [D](../lemma-calendar-design-review-v10.html#cal10-12-repeat-pattern-d-web) | Term planner | Term-wide occurrence calendar | Set the term boundaries and skip or reinstate an individual date on the six-week calendar. | Term boundaries provide a finite, reviewable series. |
| [E](../lemma-calendar-design-review-v10.html#cal10-12-repeat-pattern-e-web) | Interval weeks | Alternating-week strip | Select every one, two or three weeks and preview one cadence on a multi-week rail. | Alternating weeks are explicit on a multi-week axis. |

**Recommended: D · Term planner.** A term calendar shows actual scheduled dates, boundaries and individually skipped sessions before saving the finite series.

Sources: [Source 1](https://support.google.com/calendar/answer/37115?hl=en)

## 13 · Recurring edit scope

Choose which occurrences receive the revised start time.

Proposed route: `/calendar/series/edit`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-13-recurring-edit-scope-a-web) | Scope list | Occurrence scope choices | Radio choices accompanied by concrete affected dates or counts. | The three scopes are quick to compare. |
| [B](../lemma-calendar-design-review-v10.html#cal10-13-recurring-edit-scope-b-web) | Series timeline | Per-date impact diagram | Select an occurrence and see the calendar and proposed times for every date under the chosen scope. | Affected dates are visible together on one axis. |
| [C](../lemma-calendar-design-review-v10.html#cal10-13-recurring-edit-scope-c-web) | Date ledger | Per-date change table | Preview a table of original and updated start times, with a scope control above. | A table exposes the time of each changed occurrence. |
| [D](../lemma-calendar-design-review-v10.html#cal10-13-recurring-edit-scope-d-web) | Change from here | Effective date selection | Choose first affected occurrence on a date list and inspect the resulting series split. | A dated boundary helps people reason about future changes. |
| [E](../lemma-calendar-design-review-v10.html#cal10-13-recurring-edit-scope-e-web) | Exception sheet | Occurrence exception sheet | Edit a single exception in context; select remaining actions for future/all dates in a second panel. | A single exception stays connected to its parent series. |

**Recommended: B · Series timeline.** A per-date propagation diagram shows current and proposed times for every occurrence as the replacement scope changes.

Sources: [Source 1](https://support.google.com/calendar/answer/37115?hl=en)

## 14 · Block details

Review and edit the time, identity, status and study links of a block.

Proposed route: `/calendar/blocks/detail`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-14-block-details-a-web) | Anchored detail | Contextual block inspector | Select the block in context and edit title/time/path inline. | A small inspector keeps its surrounding day in view. |
| [B](../lemma-calendar-design-review-v10.html#cal10-14-block-details-b-web) | Study dossier | Study dossier | Edit the block identity, timing, type, status, path, checkpoint and task within one study dossier. | Linked materials can be reviewed alongside the time. |
| [C](../lemma-calendar-design-review-v10.html#cal10-14-block-details-c-web) | Quick edit rows | Inline editable rows | One field per row with compact inline modification and a shared save operation. | Field-level editing keeps long details readable. |
| [D](../lemma-calendar-design-review-v10.html#cal10-14-block-details-d-web) | Status board | Status decision board | Planned, completed and missed states show the selected block's current status and timing. | The state transition is prominent and easy to verify. |
| [E](../lemma-calendar-design-review-v10.html#cal10-14-block-details-e-web) | Linked work | Linked study diagram | A graph of block, path, checkpoint and task supports selecting or replacing its study links. | The study hierarchy is visible before links are changed. |

**Recommended: B · Study dossier.** A study dossier presents the block’s timing, path, checkpoint and linked task together. The original study context remains available while editing.

Sources: [Source 1](https://flexibits.com/fantastical/help/editing-events-and-tasks)

## 15 · Task inbox placement

Place an unscheduled study task in a real opening.

Proposed route: `/calendar?view=task-inbox-placement`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-15-task-inbox-placement-a-web) | Dock and drop | Task tray and daily schedule | Drag a selected task into an opening, or place it with the time picker. | Spatial placement makes gaps clear. The tray takes room during editing. |
| [B](../lemma-calendar-design-review-v10.html#cal10-15-task-inbox-placement-b-web) | Opening first | Available interval list | Choose a free interval, then pick a task that fits its length. | Useful when meetings shape the day. The backlog is one step away. |
| [C](../lemma-calendar-design-review-v10.html#cal10-15-task-inbox-placement-c-web) | Inbox ledger | Source-grouped table | Compare task estimates and select where the highlighted row should land. | Fast for triage across subjects, with less spatial time context. |
| [D](../lemma-calendar-design-review-v10.html#cal10-15-task-inbox-placement-d-web) | Single task | One-task scheduling folio | Read one task and choose among named openings. | Keeps a small screen calm but hides other tasks until selected. |
| [E](../lemma-calendar-design-review-v10.html#cal10-15-task-inbox-placement-e-web) | Time ruler | Horizontal day strip | Select a candidate against fixed appointments on a proportional ruler. | Shows fragmentation immediately. Labels need more room on narrow screens. |

**Recommended: A · Dock and drop.** The task tray and Monday schedule keep estimates, commitments and residual openings together. Both dragging and the Place task button reserve the exact duration.

Sources: [Source 1](https://product.akiflow.com/en/help/articles/5284502-your-inbox) · [Source 2](https://help.sunsama.com/docs/usage-guides/timeboxing/)

## 16 · Morning planning ritual

Choose a realistic study plan before the first session.

Proposed route: `/calendar?view=morning-planning`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-16-morning-planning-a-web) | Guided journal | One decision at a time | Step through intentions, capacity and the resulting plan. | Reduces day-start choices, with more navigation for experienced planners. |
| [B](../lemma-calendar-design-review-v10.html#cal10-16-morning-planning-b-web) | Working sheet | Checklist and capacity sum | See tasks and their collective cost on one page. | Makes tradeoffs quick. Longer lists require scanning. |
| [C](../lemma-calendar-design-review-v10.html#cal10-16-morning-planning-c-web) | Day sketch | Chronological plan | Start from the fixed study block and choose nearby study work. | Makes sequence tangible while giving the goal less emphasis. |
| [D](../lemma-calendar-design-review-v10.html#cal10-16-morning-planning-d-web) | Time budget | Allocation ledger | Build a plan by spending an explicit study allowance. | Useful on a busy day. Estimates matter more than task order. |
| [E](../lemma-calendar-design-review-v10.html#cal10-16-morning-planning-e-web) | First move | First-session choice | Pick the first study outcome, then review the rest of the day. | Gives a clear starting point but summarizes lower priorities. |

**Recommended: B · Working sheet.** Choosing or removing a task immediately updates the remaining two-hour allowance. The fixed 15:00 session stays in the calculation.

Sources: [Source 1](https://help.sunsama.com/docs/getting-started/basics/daily-planning-the-basics/) · [Source 2](https://help.sunsama.com/docs/usage-guides/weekly-objectives/weekly-planning/)

## 17 · Provisional timeboxing

Preview a working session before pinning it to the calendar.

Proposed route: `/calendar?view=provisional-timeboxing`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-17-provisional-timeboxing-a-web) | Tracing paper | Overlaid daily agenda | Place a patterned proposal between fixed commitments. | The ghost exposes calendar impact but adds visual layers. |
| [B](../lemma-calendar-design-review-v10.html#cal10-17-provisional-timeboxing-b-web) | Candidate times | Ranked time picker | Choose one feasible placement with its neighboring commitments visible. | Precise keyboard control with less of the whole day in view. |
| [C](../lemma-calendar-design-review-v10.html#cal10-17-provisional-timeboxing-c-web) | Before and after | Change proof | Review the single added session and confirm its calendar destination. | Makes commitment explicit while using more space per change. |
| [D](../lemma-calendar-design-review-v10.html#cal10-17-provisional-timeboxing-d-web) | Rolling playlist | Ordered task queue | See how a task projects from its position in the study sequence. | Helpful when start times remain flexible. |
| [E](../lemma-calendar-design-review-v10.html#cal10-17-provisional-timeboxing-e-web) | Session record | Working-session details | Edit a task reservation in the context of its path and checkpoint. | Shows task identity clearly. Other events are summarized. |

**Recommended: A · Tracing paper.** The fixed and proposed time layers share a clock scale. Moving the proof and pinning it make a tentative reservation easy to distinguish from a commitment.

Sources: [Source 1](https://help.sunsama.com/docs/usage-guides/timeboxing/) · [Source 2](https://help.sunsama.com/docs/getting-started/basics/daily-planning-the-basics/)

## 18 · Batch study slot

Fit related study tasks inside one reserved hour.

Proposed route: `/calendar?view=batch-study-slot`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-18-batch-study-slot-a-web) | Study tray | Reservation and task group | Add tasks to a single 60-minute work period. | Conveys the outer reservation clearly, with a compact task list. |
| [B](../lemma-calendar-design-review-v10.html#cal10-18-batch-study-slot-b-web) | Minute ledger | Running duration account | Inspect each estimate and the time remaining in the reservation. | Precise for overload, less expressive about sequence. |
| [C](../lemma-calendar-design-review-v10.html#cal10-18-batch-study-slot-c-web) | Sequence ribbon | Ordered time segments | Read the relative durations of every task in the block. | Easy to compare length, harder to read very short segments. |
| [D](../lemma-calendar-design-review-v10.html#cal10-18-batch-study-slot-d-web) | Slot notebook | Two-page study folio | Keep source material and the active batch together. | Suited to one subject with a little more reading. |
| [E](../lemma-calendar-design-review-v10.html#cal10-18-batch-study-slot-e-web) | Finish line | Next-action queue | Pick the next small addition by how well it fits the remaining time. | Reduces overfill but requires deliberate task selection. |

**Recommended: C · Sequence ribbon.** The sequence shows when each task starts inside the reserved hour. Reordering a step updates subsequent times, while overfilling prevents reservation.

Sources: [Source 1](https://product.akiflow.com/en/help/articles/3089241-time-slots)

## 19 · Split a long task

Divide a two-hour task across available study sessions.

Proposed route: `/calendar?view=split-long-task`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-19-split-long-task-a-web) | Session strips | Editable stacked sessions | Choose two working sessions and inspect the remaining total. | Easy to compare portions, with one date per row. |
| [B](../lemma-calendar-design-review-v10.html#cal10-19-split-long-task-b-web) | Folded week | Day-by-day calendar | Place the components across a compact week. | Strong date context but compact on small screens. |
| [C](../lemma-calendar-design-review-v10.html#cal10-19-split-long-task-c-web) | Plan comparison | Two feasible schedules | Compare an even pair with a shorter first session. | Exposes a meaningful choice while using additional space. |
| [D](../lemma-calendar-design-review-v10.html#cal10-19-split-long-task-d-web) | Task account | Task-first breakdown | Start at total effort and inspect how each reservation covers it. | Emphasizes the shared task identity over openings. |
| [E](../lemma-calendar-design-review-v10.html#cal10-19-split-long-task-e-web) | Piece by piece | Adjustable session divider | Pick a split strategy and confirm the resulting pair. | Reduces the initial decision to a single control. |

**Recommended: E · Piece by piece.** An adjustable divider redistributes a fixed two hours between two dated sessions. Both time intervals update together before the pair is reserved.

Sources: [Source 1](https://www.usemotion.com/help/time-management/auto-scheduling/reference-auto-scheduling) · [Source 2](https://help.sunsama.com/docs/usage-guides/timeboxing/)

## 20 · Weekly objective allocation

Distribute a four-hour study target across the week.

Proposed route: `/calendar?view=weekly-objective-allocation`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-20-weekly-objective-allocation-a-web) | Week canvas | Seven-day allocation columns | Choose a workday and add a 30-minute session. | Makes distribution visible, with reduced day detail. |
| [B](../lemma-calendar-design-review-v10.html#cal10-20-weekly-objective-allocation-b-web) | Objective ledger | Target and progress account | Allocate time from a remaining weekly balance. | Exact numbers are easy to scan but visual rhythm is subtler. |
| [C](../lemma-calendar-design-review-v10.html#cal10-20-weekly-objective-allocation-c-web) | Milestone book | Goal-first folio | Keep CP4 Compactness and its weekly study blocks side by side. | Keeps the outcome close to time commitments. |
| [D](../lemma-calendar-design-review-v10.html#cal10-20-weekly-objective-allocation-d-web) | Day weights | Proportional daily bars | Spot heavy and light days before placing another session. | Good for load balancing, less suited to exact times. |
| [E](../lemma-calendar-design-review-v10.html#cal10-20-weekly-objective-allocation-e-web) | Allocation queue | Ranked day candidates | Choose a candidate based on its current study allocation. | Quick for filling a target, with less weekday context. |

**Recommended: A · Week canvas.** The seven-day bars expose the current distribution and remaining target. A half-hour adjustment changes both the chosen day and weekly balance.

Sources: [Source 1](https://help.sunsama.com/docs/usage-guides/weekly-objectives/weekly-planning/) · [Source 2](https://help.reclaim.ai/en/articles/17125004-focus-time-agent-overview-protect-deep-work)

## 21 · Energy budget

Compare the effort of planned study with a personal daily allowance.

Proposed route: `/calendar?view=energy-budget`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-21-energy-budget-a-web) | Effort account | Allowance and task costs | Choose a study task and compare its self-rated effort against today’s balance. | Transparent arithmetic, with limited chronology. |
| [B](../lemma-calendar-design-review-v10.html#cal10-21-energy-budget-b-web) | Day rhythm | Chronological effort bands | Read task effort alongside time in the day. | Shows when effort clusters but needs explicit units. |
| [C](../lemma-calendar-design-review-v10.html#cal10-21-energy-budget-c-web) | Choose by effort | Task comparison | Compare a lighter reading session and a harder proof before adding either. | Supports a quick contextual choice. |
| [D](../lemma-calendar-design-review-v10.html#cal10-21-energy-budget-d-web) | Capacity dial | Allowance instrument | See the effort remaining and the task that changes it. | A strong summary paired with a numeric value and task list. |
| [E](../lemma-calendar-design-review-v10.html#cal10-21-energy-budget-e-web) | Study and recovery | Effort plan with a protected break | Reserve a recovery period in the day and check optional study against it. | Surfaces restorative gaps without assuming automatic recovery. |

**Recommended: A · Effort account.** Existing work, optional costs and the personal allowance remain independently legible. Changing the allowance or adding a task exposes an overload immediately.

Sources: [Source 1](https://help.structured.app/en/articles/998530) · [Source 2](https://help.sunsama.com/docs/getting-started/basics/daily-planning-the-basics/)

## 22 · Protect recurring focus

Set a weekly target and preview the focus reservations it creates.

Proposed route: `/calendar?view=protect-recurring-focus`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-22-protect-recurring-focus-a-web) | Weekly footprint | Weekly focus placement | Preview proposed work periods by weekday. | Good for assessing repetition, less detailed about one session. |
| [B](../lemma-calendar-design-review-v10.html#cal10-22-protect-recurring-focus-b-web) | Rule card | Plain-language rule editor | Choose a target and inspect the rule’s effect on next week. | Quick to edit. Exact weekday shape sits below the rule. |
| [C](../lemma-calendar-design-review-v10.html#cal10-22-protect-recurring-focus-c-web) | Protection ledger | Per-occurrence list | Inspect each proposed reservation and its lock status. | A clear audit of individual sessions, with more rows. |
| [D](../lemma-calendar-design-review-v10.html#cal10-22-protect-recurring-focus-d-web) | Target meter | Capacity-first preview | Read scheduled focus against the target before applying the rule. | Makes a shortfall obvious. It summarizes time-of-day detail. |
| [E](../lemma-calendar-design-review-v10.html#cal10-22-protect-recurring-focus-e-web) | Change proof | Rule impact review | Compare the current week with the proposed recurring protection. | Deliberate review for a rule that can move multiple sessions. |

**Recommended: A · Weekly footprint.** The week preview and occurrence list show exactly where protection will land. The applied receipt and individual locks let the user verify and preserve specific appointments.

Sources: [Source 1](https://help.reclaim.ai/en/articles/17125004-focus-time-agent-overview-protect-deep-work)

## 23 · Replan after interruption

Recover a study session after a meeting takes part of its time.

Proposed route: `/calendar?view=replan-interruption`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-23-replan-interruption-a-web) | Interrupted agenda | In-place revised schedule | Inspect the unavailable portion and choose the replacement window. | Strong context at the precise interruption. |
| [B](../lemma-calendar-design-review-v10.html#cal10-23-replan-interruption-b-web) | Recovery options | Alternative plan comparison | Compare finishing today with carrying the remainder into tomorrow. | Shows the consequence of each choice side by side. |
| [C](../lemma-calendar-design-review-v10.html#cal10-23-replan-interruption-c-web) | Recovery note | Task-focused resumption record | Keep the last completed step and the remaining minutes together. | Good for resuming a proof after a gap. |
| [D](../lemma-calendar-design-review-v10.html#cal10-23-replan-interruption-d-web) | Change ledger | Old and new reservations | Review which session shrinks and where its remainder goes. | Exact changes are easy to audit, with less day overview. |
| [E](../lemma-calendar-design-review-v10.html#cal10-23-replan-interruption-e-web) | Find room | Candidate interval chooser | Start from the remaining duration and select a feasible opening. | Useful for time pressure, assumes the remaining estimate is credible. |

**Recommended: C · Recovery note.** A saved proof note preserves where to resume, alongside the completed 20 minutes and the 30-minute replacement. This connects the time decision to the interrupted work.

Sources: [Source 1](https://www.usemotion.com/help/time-management/auto-scheduling/reference-auto-scheduling/how-auto-scheduling-works-behind-the-scenes) · [Source 2](https://help.sunsama.com/docs/usage-guides/timeboxing/)

## 24 · Live focus session

Work through one study session and preserve the next action.

Proposed route: `/calendar?view=live-focus-session`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-24-live-focus-session-a-web) | Desk clock | Centered session clock | Start and pause the timer above the current study step. | Keeps clock and next action prominent. |
| [B](../lemma-calendar-design-review-v10.html#cal10-24-live-focus-session-b-web) | Problem sheet | Proof-work checklist | Track the steps of a proof while the timer stays visible. | Best when the work has an explicit sequence. |
| [C](../lemma-calendar-design-review-v10.html#cal10-24-live-focus-session-c-web) | Time strip | Progress across a session | Read elapsed and remaining time on a proportional horizontal strip. | Makes the finish relative to progress easy to judge. |
| [D](../lemma-calendar-design-review-v10.html#cal10-24-live-focus-session-d-web) | Reading stand | Distraction-light study card | Open one study prompt with its clock and source reference. | Favors attention over calendar context. |
| [E](../lemma-calendar-design-review-v10.html#cal10-24-live-focus-session-e-web) | Session record | Live timing ledger | See timer state, steps and scheduled session metadata together. | A complete working record at the cost of higher density. |

**Recommended: B · Problem sheet.** A live timer and a short proof checklist let the student track both elapsed time and the current mathematical step without leaving the session.

Sources: [Source 1](https://help.sunsama.com/docs/usage-guides/focus-mode/) · [Source 2](https://help.structured.app/en/articles/331010)

## 25 · Shutdown and carryover

Resolve unfinished study work before closing the day.

Proposed route: `/calendar?view=shutdown-carryover`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-25-shutdown-carryover-a-web) | Evening desk | Single-task decision card | Choose tomorrow, inbox or completed for each open task. | Encourages one deliberate decision at a time. |
| [B](../lemma-calendar-design-review-v10.html#cal10-25-shutdown-carryover-b-web) | Carryover ledger | Editable disposition table | Review all pending work and route the selected task. | Fast for multiple items but denser on a phone. |
| [C](../lemma-calendar-design-review-v10.html#cal10-25-shutdown-carryover-c-web) | Tomorrow preview | Next-day landing list | See exactly what tomorrow inherits from today. | Shows future impact while requiring a little more space. |
| [D](../lemma-calendar-design-review-v10.html#cal10-25-shutdown-carryover-d-web) | Close the loop | Sequential closeout | Settle the current unfinished item before advancing. | Predictable for a short end-of-day ritual. |
| [E](../lemma-calendar-design-review-v10.html#cal10-25-shutdown-carryover-e-web) | Study log | Completion record | Build the evening record with an explicit disposition for each task. | Retains the reasons for carryover while emphasizing history. |

**Recommended: B · Carryover ledger.** Each unfinished task has its own destination control, with live totals and an explicit close action. A reviewer can correct an earlier choice before closing.

Sources: [Source 1](https://help.structured.app/en/articles/4511874) · [Source 2](https://help.sunsama.com/docs/usage-guides/weekly-objectives/weekly-planning/)

## 26 · Estimate vs actual review

Compare study estimates with recorded minutes and identify an adjustment.

Proposed route: `/calendar?view=estimate-actual-review`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-26-estimate-actual-review-a-web) | Paired measures | Paired horizontal bars | Compare plans and recorded study time for each task. | Good for reading differences across a small group. |
| [B](../lemma-calendar-design-review-v10.html#cal10-26-estimate-actual-review-b-web) | Variance ledger | Sortable timing table | Sort records by absolute time difference or planned duration. | Precise for review while giving up a visual trend. |
| [C](../lemma-calendar-design-review-v10.html#cal10-26-estimate-actual-review-c-web) | Task spotlight | Single-task comparison | Inspect the estimate, actual time and sample revision for one task. | Gives each discrepancy context, with fewer tasks at once. |
| [D](../lemma-calendar-design-review-v10.html#cal10-26-estimate-actual-review-d-web) | Calibration plot | Planned versus actual scatterplot | Locate each recorded session against the equal-time line. | Highlights over- and underestimates, with axes to interpret. |
| [E](../lemma-calendar-design-review-v10.html#cal10-26-estimate-actual-review-e-web) | Review journal | Narrative with evidence | Read one grounded observation and save an estimate adjustment. | Best for reflection when the sample is small. |

**Recommended: A · Paired measures.** Paired bars expose the direction and size of each timing difference, and the missing record stays visible. The next estimate can be updated from a matched record.

Sources: [Source 1](https://help.sunsama.com/docs/usage-guides/analytics/)

## 27 · Exam study cadence

Prepare for a Friday checkpoint with distinct study and recall sessions.

Proposed route: `/calendar?view=exam-study-cadence`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-27-exam-study-cadence-a-web) | Practice calendar | Dated study sequence | Place study, recall and rehearsal sessions earlier in the exam week. | Makes spacing visible while compressing task detail. |
| [B](../lemma-calendar-design-review-v10.html#cal10-27-exam-study-cadence-b-web) | Countdown list | Reverse chronological checklist | Work back from the exam to see which session must happen next. | Good for an immovable deadline, less familiar than forward time. |
| [C](../lemma-calendar-design-review-v10.html#cal10-27-exam-study-cadence-c-web) | Course notebook | Exam and study materials | Keep the real analysis checkpoint close to the session plan. | Supports subject context at the cost of extra reading. |
| [D](../lemma-calendar-design-review-v10.html#cal10-27-exam-study-cadence-d-web) | Cadence strips | Weekly session marks | Compare a spaced plan with a shorter late-week plan. | Shows distribution without implying a predictive learning score. |
| [E](../lemma-calendar-design-review-v10.html#cal10-27-exam-study-cadence-e-web) | Rehearsal route | Milestone sequence | Follow setup, recall and rehearsal towards the fixed exam. | Useful for following the sequence, with summarized calendar context. |

**Recommended: E · Rehearsal route.** Each dated milestone opens its study prompt and leads toward the fixed Friday exam. Switching cadence changes the sequence while preserving 100 preparation minutes.

Sources: [Source 1](https://help.ticktick.com/articles/7055782331050622976) · [Source 2](https://help.sunsama.com/docs/usage-guides/weekly-objectives/weekly-planning/)

## 28 · Resolve conflicts

Choose which Tuesday block moves and inspect the resulting schedule.

Proposed route: `/calendar/resolve-conflicts`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-28-resolve-conflicts-a-web) | Overlap ruler | Two timed lanes | Read both blocks against a common time scale and choose where to move one. | Precise when start times are close. The two lanes take vertical space. |
| [B](../lemma-calendar-design-review-v10.html#cal10-28-resolve-conflicts-b-web) | Block comparison | Side-by-side event briefs | Read the obligations and pick which one can move. | Preserves each title and duration, with less emphasis on the whole day. |
| [C](../lemma-calendar-design-review-v10.html#cal10-28-resolve-conflicts-c-web) | Replacement windows | Original-to-proposed interval ledger | Compare the old and new times for three compatible moves, then select one. | Fast when the proposed moves fit. |
| [D](../lemma-calendar-design-review-v10.html#cal10-28-resolve-conflicts-d-web) | Before and after | Paired timeline | Compare the current and proposed sequence before applying a change. | Makes the change explicit and repeats the two source events. |
| [E](../lemma-calendar-design-review-v10.html#cal10-28-resolve-conflicts-e-web) | Constraint worksheet | Protection choices and revised schedule | Choose a block or break to protect, then inspect and apply the resulting schedule. | Useful for a first conflict and slower for experienced planners. |

**Recommended: D · Before and after.** The original 45-minute conflict and the proposed move share a time scale, so the reviewer can verify both durations before applying.

Sources: [Source 1](https://flexibits.com/fantastical/help/editing-events-and-tasks) · [Source 2](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements) · [Source 3](https://www.notion.com/help/availability-blocking-and-time-zones)

## 29 · Find shared time

Compare the study group’s overlapping availability for a 50-minute session.

Proposed route: `/calendar/find-shared-time`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-29-find-shared-time-a-web) | Availability matrix | People by proposal | Inspect each member’s availability for four candidate intervals. | Exposes missing availability and requires horizontal comparison. |
| [B](../lemma-calendar-design-review-v10.html#cal10-29-find-shared-time-b-web) | Compatible openings | Ranked interval list | Start with intervals everyone can attend, then inspect exceptions. | Best for a quick shortlist. |
| [C](../lemma-calendar-design-review-v10.html#cal10-29-find-shared-time-c-web) | Week sweep | Date-first day selector | Choose a day, then inspect that day’s group availability. | Suitable when one day is flexible and preferred. |
| [D](../lemma-calendar-design-review-v10.html#cal10-29-find-shared-time-d-web) | Attendee lanes | Required participants and time tracks | Mark study partners as required or optional and find the next candidate that fits the required group. | Shows whose attendance affects the choice. |
| [E](../lemma-calendar-design-review-v10.html#cal10-29-find-shared-time-e-web) | Slot dossier | Candidate briefing card | Step through one proposal at a time and inspect the participants. | Keeps the mobile view focused and serializes comparison. |

**Recommended: B · Compatible openings.** B names the one unavailable participant and separates full from partial attendance. D is the alternative when some partners are optional.

Sources: [Source 1](https://support.google.com/calendar/answer/6294878?hl=en) · [Source 2](https://support.microsoft.com/en-us/outlook/use-the-scheduling-assistant-and-room-finder-for-meetings-in-outlook)

## 30 · Scheduling poll

Compare proposed seminar times and record a local ballot.

Proposed route: `/calendar/scheduling-poll`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-30-scheduling-poll-a-web) | Group ballot | Vote matrix | Compare every participant’s response across three proposed times. | Works best with a small seminar group. |
| [B](../lemma-calendar-design-review-v10.html#cal10-30-scheduling-poll-b-web) | Ballot cards | Option cards | Choose a response for each candidate directly on its card. | Larger targets take more room. |
| [C](../lemma-calendar-design-review-v10.html#cal10-30-scheduling-poll-c-web) | Candidate inspector | Selected proposal and votes | Select one candidate and review people’s replies. | Good for understanding low availability. |
| [D](../lemma-calendar-design-review-v10.html#cal10-30-scheduling-poll-d-web) | Live ranking | Ranked vote bars | See how each reply changes the leading choice. | Prioritizes the group preference over the calendar context. |
| [E](../lemma-calendar-design-review-v10.html#cal10-30-scheduling-poll-e-web) | One vote at a time | Sequential voting | Respond to one date at a time and move through the ballot. | Fits narrow screens; users inspect options serially. |

**Recommended: A · Group ballot.** The organizer can inspect every participant’s response to each proposed time and see how their own ballot affects the group.

Sources: [Source 1](https://flexibits.com/fantastical/help/proposals) · [Source 2](https://support.microsoft.com/en-us/outlook/scheduling-poll-voting)

## 31 · Booking availability

Preview the study booking page and reserve an example interval locally.

Proposed route: `/calendar/booking-availability`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-31-booking-availability-a-web) | Appointment picker | Day ribbon and available starting times | Choose a date and appointment length, then reserve a locally available time. | Simple for a visitor who knows their desired day. |
| [B](../lemma-calendar-design-review-v10.html#cal10-31-booking-availability-b-web) | Week of openings | Weekday appointment inventory | Compare exact start and end times across five days. Occupied slots show existing local reservations. | Surfaces many dates at once. |
| [C](../lemma-calendar-design-review-v10.html#cal10-31-booking-availability-c-web) | Session menu | Duration-led service cards | Select an appointment type before choosing a compatible opening. | Shows what a visitor can book. |
| [D](../lemma-calendar-design-review-v10.html#cal10-31-booking-availability-d-web) | Page preview | Host restrictions and visitor preview | Change the appointment type or daily limit and inspect which openings remain reservable in the visitor view. | Helps an organizer verify the offering. |
| [E](../lemma-calendar-design-review-v10.html#cal10-31-booking-availability-e-web) | Booking slip | One booking summary | Assemble the service, date and starting time on a ticket. | Keeps the proposed booking visible as inputs change. |

**Recommended: B · Week of openings.** The five-day inventory reveals available sessions, calendar conflicts and existing reservations. D is for the organizer who needs to change the daily booking limit.

Sources: [Source 1](https://www.notion.com/help/availability-blocking-and-time-zones) · [Source 2](https://support.google.com/calendar/answer/11423292?hl=en) · [Source 3](https://m3.material.io/components/date-pickers/)

## 32 · Time-zone comparison

Compare one study session across three local clocks.

Proposed route: `/calendar/time-zones`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-32-time-zones-a-web) | City time cards | Local clock cards | Read a simultaneous local date and time for each city. | Quick to scan across a few cities. |
| [B](../lemma-calendar-design-review-v10.html#cal10-32-time-zones-b-web) | Workday overlap | Local-day timeline | Align local working periods and the selected moment on three 24-hour strips. | Clarifies comfort and working hours. |
| [C](../lemma-calendar-design-review-v10.html#cal10-32-time-zones-c-web) | Candidate table | Times by city | Compare multiple potential starts in one table. | Good for recurring international study sessions. |
| [D](../lemma-calendar-design-review-v10.html#cal10-32-time-zones-d-web) | Time converter | Date-aware source-time editor | Set the source date and time and inspect each city’s civil date and daylight-saving offset. | Useful when a weekly study session crosses a seasonal clock change. |
| [E](../lemma-calendar-design-review-v10.html#cal10-32-time-zones-e-web) | Meridian atlas | Interactive city map and local-date inspector | Select a city on the itinerary to inspect its local date, time and relation to the source day. | Reveals date changes across distant time zones. |

**Recommended: B · Workday overlap.** Local working-hour strips show which cities can meet comfortably and display each city’s local date when a start crosses midnight.

Sources: [Source 1](https://www.morgen.so/guides/manage-multiple-time-zones-in-your-calendar) · [Source 2](https://support.google.com/calendar/answer/37064?hl=en)

## 33 · Travel and buffers

Choose a route and reserve enough time to reach the library.

Proposed route: `/calendar/travel-buffers`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-33-travel-buffers-a-web) | Campus route | Illustrated route and departure | Compare travel modes along a schematic campus route. | Adds spatial context to a simple timing decision. |
| [B](../lemma-calendar-design-review-v10.html#cal10-33-travel-buffers-b-web) | Leave-by strip | Countdown timeline | Read departure, arrival, buffer and seminar in chronological order. | Best when the appointment is fixed. |
| [C](../lemma-calendar-design-review-v10.html#cal10-33-travel-buffers-c-web) | Mode comparison | Transport alternatives | Compare each mode by journey time and leave-by time. | Fast when duration determines transport choice. |
| [D](../lemma-calendar-design-review-v10.html#cal10-33-travel-buffers-d-web) | Schedule insertion | Before and after insertion | Inspect the day before and after travel time is reserved. | Shows how buffers occupy the calendar. |
| [E](../lemma-calendar-design-review-v10.html#cal10-33-travel-buffers-e-web) | Arrival worksheet | Backward planner | Set the buffer and mode, then read the calculated departure. | Makes the calculation explicit. |

**Recommended: B · Leave-by strip.** Departure, arrival and seminar start remain in chronological order while transport and buffer controls recalculate each interval.

Sources: [Source 1](https://flexibits.com/fantastical/help/travel-time) · [Source 2](https://support.apple.com/guide/calendar/add-modify-or-delete-events-icalwr13-events/27.0/mac/27)

## 34 · Calendar sources and sharing

Choose visible calendars and preview what a study partner can see.

Proposed route: `/calendar/sources-sharing`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-34-sources-sharing-a-web) | Source directory | Named calendar list | Toggle individual calendars and inspect the access policy. | Suitable for fine-grained visibility. |
| [B](../lemma-calendar-design-review-v10.html#cal10-34-sources-sharing-b-web) | Overlay preview | Live schedule overlay | Show or hide event layers over a common time ruler. | Makes the consequences of a visibility filter clear. |
| [C](../lemma-calendar-design-review-v10.html#cal10-34-sources-sharing-c-web) | Permission matrix | Calendar-by-role table | Compare sharing policies across all source calendars. | Emphasizes access review over scheduling. |
| [D](../lemma-calendar-design-review-v10.html#cal10-34-sources-sharing-d-web) | Partner preview | Viewer perspective | See what detail a study partner receives under the selected role. | Useful for checking privacy before sharing. |
| [E](../lemma-calendar-design-review-v10.html#cal10-34-sources-sharing-e-web) | Visibility presets | Saved source combinations | Compare study-only, personal and combined calendar views. | Fast when switching roles repeatedly. |

**Recommended: D · Partner preview.** A side-by-side view shows what a partner sees under each share policy, independently of whether the owner displays the calendar.

Sources: [Source 1](https://www.notion.com/help/blocking) · [Source 2](https://developers.google.com/workspace/calendar/api/concepts/sharing)

## 35 · Sync recovery

Resolve differences between a local study block and its calendar copy.

Proposed route: `/calendar/sync-recovery`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-35-sync-recovery-a-web) | Recovery queue | Status-based queue | Open the one conflicting item and choose the version to keep. | Gives a compact overview of multiple updates. |
| [B](../lemma-calendar-design-review-v10.html#cal10-35-sync-recovery-b-web) | Field comparison | Local and calendar diff | Inspect the three fields and pick the desired value per field. | Precise for partial merges. |
| [C](../lemma-calendar-design-review-v10.html#cal10-35-sync-recovery-c-web) | Change journal | Timestamped audit trail | Read the order of changes before resolving the two copies. | Explains how the conflict arose. |
| [D](../lemma-calendar-design-review-v10.html#cal10-35-sync-recovery-d-web) | Calendar context | Time block comparison | Compare both versions as timed blocks against one ruler. | Shows the scheduling consequences quickly. |
| [E](../lemma-calendar-design-review-v10.html#cal10-35-sync-recovery-e-web) | Merge worksheet | Focused field review and live calendar preview | Inspect one changed field at a time and see the resulting meeting interval against the Tuesday schedule. | Helpful when edits from both copies matter. |

**Recommended: B · Field comparison.** For each changed field, both versions remain visible while the reviewer chooses the start, end and location to retain.

Sources: [Source 1](https://developers.google.com/workspace/calendar/api/guides/sync) · [Source 2](https://support.apple.com/en-us/102543)

## 36 · Calendar search

Retrieve a study block by title, path, date or kind.

Proposed route: `/calendar/calendar-search`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-36-calendar-search-a-web) | Date results | Date ledger with event details | Search titles, dates and paths. Choose a dated match to open its event details. | Efficient for a known phrase. |
| [B](../lemma-calendar-design-review-v10.html#cal10-36-calendar-search-b-web) | Faceted results | Filter and result table | Limit results by calendar path or item kind. | Useful with larger search results. |
| [C](../lemma-calendar-design-review-v10.html#cal10-36-calendar-search-c-web) | Date strip | Match-count date strip and block inspector | Compare the number of results on each date, then select a day and open a matching study block. | Helps when a date is more memorable than a title. |
| [D](../lemma-calendar-design-review-v10.html#cal10-36-calendar-search-d-web) | Path index | Path-grouped matches | Browse matching items grouped by study path. | Keeps academic context visible. |
| [E](../lemma-calendar-design-review-v10.html#cal10-36-calendar-search-e-web) | Search inspector | Indexed event dossier | Step between matching dates to inspect one event’s time, path and kind in detail. | Best when similar titles need disambiguation. |

**Recommended: A · Date results.** Dated results preserve time and study path, and opening a result gives event details with keyboard focus returned afterward.

Sources: [Source 1](https://flexibits.com/fantastical/help/editing-events-and-tasks) · [Source 2](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/)

## 37 · Working hours and preferences

Set regular study availability and inspect its effect on the week.

Proposed route: `/calendar/working-hours`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-37-working-hours-a-web) | Weekly timetable | Weekly hour bands | Set each day’s active range and inspect the resulting week. | Directly shows variations across days. |
| [B](../lemma-calendar-design-review-v10.html#cal10-37-working-hours-b-web) | Day editor | One-day form | Edit one weekday at a time using explicit start and end inputs. | Comfortable on a phone. |
| [C](../lemma-calendar-design-review-v10.html#cal10-37-working-hours-c-web) | Schedule presets | Work-pattern chooser | Apply a study, early or evening schedule and inspect its hours. | Fast when all weekdays share similar hours. |
| [D](../lemma-calendar-design-review-v10.html#cal10-37-working-hours-d-web) | Exception preview | Regular hours and one-date override | Select a date and compare its exception with the regular weekday schedule. | Highlights nonstandard schedules. |
| [E](../lemma-calendar-design-review-v10.html#cal10-37-working-hours-e-web) | Week digest | Weekly ledger with inline day editing | Review a readable work-hour digest and adjust the selected weekday directly in its own row. | Provides accessible text for the full week. |

**Recommended: A · Weekly timetable.** The weekly timetable shows how an edit affects the entire recurring schedule. The date-exception alternative handles individual overrides.

Sources: [Source 1](https://support.google.com/calendar/answer/11423292?hl=en) · [Source 2](https://www.notion.com/help/availability-blocking-and-time-zones)

## 38 · Invitation RSVP

Review a study invitation, see its scheduling context and draft a reply.

Proposed route: `/calendar/invitation-rsvp`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-38-invitation-rsvp-a-web) | Invitation inbox | Selected invitation and replies | Switch invitations while retaining each draft response. | Convenient for triage. |
| [B](../lemma-calendar-design-review-v10.html#cal10-38-invitation-rsvp-b-web) | Invitation letter | Organizer’s invitation card | Read meeting details together, then choose a response. | Gives context priority over speed. |
| [C](../lemma-calendar-design-review-v10.html#cal10-38-invitation-rsvp-c-web) | Time check | Conflict ruler with a replacement-time editor | Inspect the proposed interval beside existing commitments, then reply or suggest a conflict-free time. | Essential when commitments overlap. |
| [D](../lemma-calendar-design-review-v10.html#cal10-38-invitation-rsvp-d-web) | Response board | Reply-state groups | Group the invitations by their current draft response. | Makes outstanding decisions visible. |
| [E](../lemma-calendar-design-review-v10.html#cal10-38-invitation-rsvp-e-web) | Triage queue | Sequential review | Review one invitation, record a reply and advance. | Designed for a compact or keyboard-driven review. |

**Recommended: C · Time check.** The timing view shows both Tuesday conflicts and checks any proposed replacement against named calendar commitments.

Sources: [Source 1](https://support.google.com/calendar/answer/37135?hl=en) · [Source 2](https://flexibits.com/fantastical/help/invitations)

## 39 · Reminders

Set a reminder for the 15:00 Real Analysis block and preview when it appears.

Proposed route: `/calendar/calendar-reminders`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-39-calendar-reminders-a-web) | Reminder timeline | Event-relative notification line | Locate the reminder along a countdown to the study block. | Emphasizes timing. |
| [B](../lemma-calendar-design-review-v10.html#cal10-39-calendar-reminders-b-web) | Delivery card | In-app or email notification preview | Inspect the notice as an in-app notification or a local email preview while editing its delivery time. | Helpful for checking the user-facing message. |
| [C](../lemma-calendar-design-review-v10.html#cal10-39-calendar-reminders-c-web) | Lead-time presets | Time-offset chooser and alert preview | Compare exact local alert times for every preset and open the resulting notification preview. | Fast for a known lead time. |
| [D](../lemma-calendar-design-review-v10.html#cal10-39-calendar-reminders-d-web) | Quiet-hour check | Policy and delivery comparison | Inspect how the chosen time falls inside or outside a quiet period. | Clarifies why an alert may be held. |
| [E](../lemma-calendar-design-review-v10.html#cal10-39-calendar-reminders-e-web) | Reminder ledger | Ordered notification list | Manage a primary and optional second alert for the same block. | Useful for two-stage preparation. |

**Recommended: A · Reminder timeline.** The alert and the 15:00 study block share a timeline, so changes to the lead time are immediately visible.

Sources: [Source 1](https://support.google.com/calendar/answer/37242?hl=en) · [Source 2](https://www.notion.com/help/guides/getting-started-with-notion-calendar)

## 40 · First-use and empty calendar

Recover from a blank view by creating, showing, scheduling or importing relevant blocks.

Proposed route: `/calendar/empty-calendar`

| Variant | Name | Main surface | Interaction idea | Tradeoff |
| --- | --- | --- | --- | --- |
| [A](../lemma-calendar-design-review-v10.html#cal10-40-empty-calendar-a-web) | First block | Editable first-block form | Enter a block title, choose its duration and place it on the empty calendar. | Good for a newly empty calendar. |
| [B](../lemma-calendar-design-review-v10.html#cal10-40-empty-calendar-b-web) | Filtered calendar | Hidden-source recovery | Recover existing records by selecting previously hidden sources. | Explains an apparently empty calendar. |
| [C](../lemma-calendar-design-review-v10.html#cal10-40-empty-calendar-c-web) | Free afternoon | Open-interval picker with nearby commitments | Read the available Wednesday gaps beside existing study and personal events and reserve a new 50-minute interval. | Turns unallocated time into a scheduling decision. |
| [D](../lemma-calendar-design-review-v10.html#cal10-40-empty-calendar-d-web) | First-week setup | Day and template selection | Select study days and fill the first week with sample blocks. | Useful when a routine is the goal. |
| [E](../lemma-calendar-design-review-v10.html#cal10-40-empty-calendar-e-web) | Import preview | Selectable sample records | Review sample events and add only the desired rows. | Supports a calendar with existing external records. |

**Recommended: A · First block.** A new calendar needs a real first block with a title and duration. Use 40B, Filtered calendar, when existing records are hidden by source filters.

Sources: [Source 1](https://www.notion.com/help/guides/getting-started-with-notion-calendar) · [Source 2](https://support.apple.com/guide/calendar/add-modify-or-delete-events-icalwr13-events/27.0/mac/27) · [Source 3](https://www.rfc-editor.org/rfc/rfc5545.html)

