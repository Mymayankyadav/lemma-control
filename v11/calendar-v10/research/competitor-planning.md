# Calendar planning interaction research

Official product manuals reviewed on 10 December 2026. The design translations below are original proposals. Sample values are illustrative.

## Six product patterns

### Sunsama · Turn an intention into a reservation

The guided day starts with tasks, meetings and estimates. The planner projects workload, invites people to defer work, then sets order, calendar reservations and shutdown time. A dotted projected block can become a pinned working session. One task can span multiple sessions. The main board shows today's portion, while the task detail contains the full estimate. [Daily planning](https://help.sunsama.com/docs/getting-started/basics/daily-planning-the-basics/) · [Timeboxing](https://help.sunsama.com/docs/usage-guides/timeboxing/)

The focus view keeps subtasks, notes, timer and completion on one task. A prompt appears shortly before the next calendar commitment. Review compares tracked and planned time and can overlay meeting count or short gaps. The manual identifies tracked-time coverage as a constraint on interpretation. [Focus mode](https://help.sunsama.com/docs/usage-guides/focus-mode/) · [Analytics](https://help.sunsama.com/docs/usage-guides/analytics/)

**Design translation.** Put “Thu 10:30–11:15 · tentative” inside the preview. Show a pin action and an earlier or later feasible placement. After pinning, show the destination calendar and duration. On a split task, label both the session and total, such as “45 min today / 2 h total.” A projected finish affords fast planning. Users still need to see which blocks colleagues can book over.

### Akiflow · Reserve one shared block for a set of tasks

A time slot groups related tasks on the calendar. It has its own time, recurrence, task count and progress indicator. Locking publishes one event to the chosen calendar. The planner can move unfinished work to a later slot in the same series. The command bar supports dates, duration, priority and slot assignment, and plan results can highlight the matching slot on the calendar. [Time slots](https://product.akiflow.com/en/help/articles/3089241-time-slots) · [Command bar](https://product.akiflow.com/articles/6483573-command-bar) · [Task planning](https://product.akiflow.com/en/help/articles/8286936-task-planning)

Incoming work can be grouped by source. Inbox items can be planned for a date, a precise time, or a broader period. Daily shutdown reviews the day and permits tomorrow's planning. Its statistics use durations on completed tasks, so focus sessions and slot reservations have different reporting semantics. [Inbox](https://product.akiflow.com/en/help/articles/5284502-your-inbox) · [Rituals](https://product.akiflow.com/help/articles/0805246-rituals) · [Statistics](https://product.akiflow.com/help/articles/9117511-stats)

**Design translation.** Pair the slot's outer duration with the total estimates of its children. A 60-minute reservation with 95 minutes of work should show “35 min over.” Preserve source labels and present a smaller task or next slot directly. Batch reservations reduce calendar clutter, but can conceal overfill.

### Motion · Make the scheduling constraints inspectable

Automatic task placement considers availability, earliest start, duration, deadline, priority and optional chunk size. When no fit exists, the help center describes a warning and parameter adjustments. A hard deadline may permit placements outside normal hours. Booking links can specify required attendees, preferred times, buffers and a per-link meeting limit. [Scheduling reference](https://www.usemotion.com/help/time-management/auto-scheduling/reference-auto-scheduling) · [Scheduling behavior](https://www.usemotion.com/help/time-management/auto-scheduling/reference-auto-scheduling/how-auto-scheduling-works-behind-the-scenes) · [Hard deadlines](https://www.usemotion.com/help/time-management/auto-scheduling/auto-scheduling-how-to-guide) · [Booking rules](https://www.usemotion.com/help/time-management/booking-links/reference-booking-links/availability-and-scheduling-rules)

**Design translation.** Give the user a concrete decision in an exception screen. “90 min required / longest opening 60 min” can sit above two alternatives. One uses two 45-minute sessions, the second moves the deadline to Friday. Show the affected times and any after-hours work. Automatic placement saves calendar editing but needs legible explanations when its assumptions change the week.

### Reclaim · Preview what a scheduling rule changes

Flexible routines can remain available while other placements exist. Locked events are marked busy. Focus uses a weekly goal, daily limits, minimum block size and scheduling hours. Its placed blocks are protected, and moving an individual block manually locks that occurrence. A rule has a preview before application. Priority also influences which times a scheduling link can offer. [Free and busy](https://help.reclaim.ai/en/articles/4129406-how-reclaim-uses-free-and-busy-time-to-keep-your-schedule-flexible) · [Focus rules](https://help.reclaim.ai/en/articles/17125004-focus-time-agent-overview-protect-deep-work) · [Agent preview](https://help.reclaim.ai/en/articles/16995155-agents-overview-automate-smart-calendar-events) · [Scheduling links](https://help.reclaim.ai/en/articles/17507693-scheduling-links-overview-share-flexible-availability-for-meetings)

**Design translation.** Show the scope of a rule, a miniature weekly footprint and a list of exact movements. “Protect 6 h per week” and “Lock this occurrence” belong at different levels. A solid outline, patterned movable edge and plain-language labels can express the distinction when color is unavailable. Calendar protection can reduce fragmentation while limiting available booking options.

### TickTick · Reveal planning tools on demand

The calendar offers multiple time scales and task list filters. The desktop Arrange Tasks control reveals a task tray that supports dragging to a date. The timeline can collapse early and late hours. Task colors can follow list, tag or priority. A horizontal project timeline can switch scale from days to weeks or months. Pomodoro sessions can be attached to a task and recorded in focus history. [Calendar FAQ](https://help.ticktick.com/articles/7055792921664028672) · [Project timeline](https://help.ticktick.com/articles/7055782331050622976) · [Focus basics](https://help.ticktick.com/articles/7054286604315131904)

**Design translation.** Reserve full width for the grid during browsing, and open a tray only during scheduling. Preview the target start and end while dragging and provide an equivalent Pick time action. A folded-hours row should indicate any events hidden in the collapsed period. A single color encoding at a time keeps a dense view readable.

### Structured · Put available effort and unfinished work beside time

The daily timeline has a time ruler and date strip. On Apple platforms, the week overview compresses tasks to icons and opens the selected one in the detailed timeline below. Its optional Energy Monitor uses user-assigned effort and task length to compare a day against a personal allowance. Replan presents unfinished tasks one at a time with inbox, reschedule, complete and delete actions, plus undo. Calendar imports retain their source's event timing. Replan and Energy Monitor have platform-specific availability. [Daily timeline](https://help.structured.app/en/articles/380546) · [Weekly detail](https://help.structured.app/en/articles/3561154) · [Energy Monitor](https://help.structured.app/en/articles/998530) · [Replan](https://help.structured.app/en/articles/4511874) · [Import permissions](https://help.structured.app/en/articles/329730)

**Design translation.** Compare time and self-estimated effort as separately labelled quantities. An afternoon can have 90 minutes free while the person prefers lower-effort work. A carryover card should expose the next available interval, task source and an undo action. Keeping the inbox option visible helps people avoid repeatedly postponing unwanted work.

## Five different structures for the same scheduling decision

Take one 90-minute drafting task due Thursday. Wednesday has one 60-minute opening and two 45-minute openings. These proposals preserve the decision and its evidence while changing the reader's route through the screen.

| Structure | First thing the user can answer | Dominant visual and action | Failure case |
| --- | --- | --- | --- |
| Time-grid editor | Where could this go? | Grid with patterned target intervals, pinned meetings and movable draft sessions. Drag the task or invoke a time picker. | A selected slot shorter than 90 minutes exposes split sizes. |
| Task-led worksheet | Which constraint prevents this from fitting? | A duration, earliest-start and minimum-session form with filtered time options directly below it. | When no candidate survives, identify the limiting constraint and show the smallest useful edit. |
| Side-by-side proposals | Which disruption can I accept? | Two complete candidate schedules, each with its finish, movement cost and after-hours count. | If one option violates a boundary, name the affected occurrence and let the reader compare the remaining feasible plan. |
| Day agenda with an inline insert | What does this change around the commitment I already know? | One chronological column with an open 45-minute interval expanded in place. Confirm the first session, then choose the second. | Show 45 minutes remaining after the first reservation. |
| Constraint and change ledger | What exactly changes if I apply this? | Compact before/after rows grouped by changed day with a width-proportional session strip. Apply the reviewed changes together. | If a calendar source changes during review, mark the stale row and offer to recompute it. |

## Calendar evidence in illustrative art

The artwork can explain the decision. A printed strip can represent a workday, cut lines can mark real interruptions, and the size of an open section can correspond to the selected task. Keep exact times and controls as real text outside a decorative crop. For an abstract scheduling-rule illustration, distinguish recurring outlines, a proposed insertion and a pinned item through line style and glyphs as well as hue. For review, show measured versus estimated values with separate marks, specify the window, and reveal the underlying sessions.

## Numerical examples for screens

- A 09:00–17:00 workday contains eight hours. With a 45-minute lunch, two hours of meetings and 30 minutes of buffers, 4 h 45 min remain. A 5 h 30 min task queue exceeds capacity by 45 min.
- A two-hour drafting task can use Tue 10:00–10:45 and Wed 09:00–10:15. Removing Wednesday's reservation leaves 75 minutes unscheduled.
- A 30-minute meeting with 10 minutes of prep and 15 minutes of recovery needs 55 minutes. A free half-hour can fit the call only when the two neighboring margins are also available.
- A six-hour weekly focus goal with four 75-minute sessions scheduled has five hours reserved. A 60-minute opening meets the remaining goal. Two 30-minute openings work only if the minimum session is at most 30 minutes.
- For a review of 18 tasks, 12 have timers, 4 have manual entries and 2 have no time record. Show the coverage of 16/18 alongside totals. Show the missing records as unknown.

## Recommended study-planning alternatives

These selections prioritize the decision a returning Lemma student is likely to make first. Each alternate serves a different workflow or screen size. The 65 alternatives retain their own local state.

| Concept | Recommended default | Why it fits | When another variant is stronger |
|---|---|---|---|
| 15 | A · Dock and drop | The task tray and Monday schedule keep estimates, commitments and residual openings together. Both dragging and the Place task button reserve the exact duration. | B, Opening first, suits a phone user who already knows which opening they want to fill. |
| 16 | B · Working sheet | Choosing or removing a task immediately updates the remaining two-hour allowance. The fixed 15:00 session stays in the calculation. | A, Guided journal, gives a first-time planner a separate capacity check before saving. |
| 17 | A · Tracing paper | The fixed and proposed time layers share a clock scale. Moving the proof and pinning it make a tentative reservation easy to distinguish from a commitment. | C, Before and after, makes a good confirmation when a previously pinned session is moving. |
| 18 | C · Sequence ribbon | The sequence shows when each task starts inside the reserved hour. Reordering a step updates subsequent times, while overfilling prevents reservation. | B, Minute ledger, is faster when the only question is whether the estimates fit. |
| 19 | E · Piece by piece | An adjustable divider redistributes a fixed two hours between two dated sessions. Both time intervals update together before the pair is reserved. | C, Plan comparison, gives someone with little time to edit two complete feasible schedules. |
| 20 | A · Week canvas | The seven-day bars expose the current distribution and remaining target. A half-hour adjustment changes both the chosen day and weekly balance. | E, Allocation queue, surfaces the least-filled days when the user wants a next placement. |
| 21 | A · Effort account | Existing work, optional costs and the personal allowance remain independently legible. Changing the allowance or adding a task exposes an overload immediately. | B, Day rhythm, is stronger when effort clustering during the day matters more than the total. |
| 22 | A · Weekly footprint | The week preview and occurrence list show exactly where protection will land. The applied receipt and individual locks let the user verify and preserve specific appointments. | C, Protection ledger, puts occurrence locking first for a user editing an existing rule. |
| 23 | C · Recovery note | A saved proof note preserves where to resume, alongside the completed 20 minutes and the 30-minute replacement. This connects the time decision to the interrupted work. | B, Recovery options, is faster when the immediate decision is whether to finish today or tomorrow. |
| 24 | B · Problem sheet | A live timer and a short proof checklist let the student track both elapsed time and the current mathematical step without leaving the session. | A, Desk clock, reduces the interface when the task is already understood. |
| 25 | B · Carryover ledger | Each unfinished task has its own destination control, with live totals and an explicit close action. A reviewer can correct an earlier choice before closing. | A, Evening desk, reduces the phone decision to one task at a time. |
| 26 | A · Paired measures | Paired bars expose the direction and size of each timing difference, and the missing record stays visible. The next estimate can be updated from a matched record. | D, Calibration plot, suits a reader looking for a systematic overestimate or underestimate across observations. |
| 27 | E · Rehearsal route | Each dated milestone opens its study prompt and leads toward the fixed Friday exam. Switching cadence changes the sequence while preserving 100 preparation minutes. | A, Practice calendar, makes spacing across weekdays easiest to inspect before reserving the plan. |
