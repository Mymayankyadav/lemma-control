# Choosing a calendar direction

## Recommendation

Keep a spatial calendar as Lemma’s everyday home, with a task placement tray that appears when the user is planning. Pair direct manipulation with precise date and time controls. Give larger changes—recurrence, a week of focus reservations, a schedule repair or shared availability—a visible preview and a clear commit action.

The recommended route selects one implementation for each of the 40 decisions. It is a coherent starting point for product discussion, not a proposal to ship 200 competing interfaces. The other four implementations remain useful alternatives for different devices, levels of familiarity and decision complexity. The complete selection and reasoning are in `RECOMMENDED-ROUTE.json` and in each concept’s rationale panel.

## How the research changed the design

### Keep time proportional when placement matters

Google Calendar’s documented creation and keyboard flows establish a useful expectation: entering from a date or a free slot should retain that context. Fantastical documents moving an event body and adjusting either edge. Lemma’s day, week and manipulation concepts consequently keep event geometry, exact endpoints, duration and the proposed destination visible together. Moving a block preserves its length; resizing changes one endpoint. A person can also tap an event and enter its time without dragging. [Google creation](https://support.google.com/calendar/answer/72143?hl=en) · [Google shortcuts](https://support.google.com/calendar/answer/37034?hl=en) · [Fantastical editing](https://flexibits.com/fantastical/help/editing-events-and-tasks)

The default choices are 01A Time marks, 03A Weekly grid, 07A Paint time, 08A Ghost and drop, and 09A Edge handles. The alternatives deliberately change the decision surface: an agenda opening, a relative shift, typed endpoints, a duration control or a before/after comparison. The phone grid uses a deliberate hold for dragging so that a normal swipe can scroll. The tap and keyboard routes are part of the interaction design, following the distinction between a dragging action and a single-pointer alternative in WCAG guidance. [Dragging movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements) · [Morgen mobile interaction](https://www.morgen.so/guides/morgen-on-ios-android)

Date-only events have their own treatment: an all-day strip, inclusive dates in the editor, and an exclusive stored end date. A nonblocking reading period stays visible without consuming every timed opening. This follows the calendar-date semantics documented for iCalendar events. [iCalendar event dates](https://datatracker.ietf.org/doc/html/rfc5545#section-3.6.1)

### Show the difference between an intention and a reservation

Sunsama distinguishes a projected task from a pinned calendar session. Akiflow’s time slots distinguish the outer reservation from the tasks inside it. Morgen supports multiple working sessions for one task. Those patterns inform three separate Lemma decisions: a provisional timebox, a group of short tasks inside one reserved hour, and a long task split over multiple dates. They are separate concepts because they answer different questions about ownership and capacity. [Sunsama timeboxing](https://help.sunsama.com/docs/usage-guides/timeboxing/) · [Akiflow time slots](https://product.akiflow.com/en/help/articles/3089241-time-slots) · [Morgen multi-session tasks](https://www.morgen.so/guides/schedule-tasks-for-multiple-sessions)

17A Tracing paper makes the proposed block visibly provisional. 18C Sequence ribbon exposes the relative length and order of tasks inside one hour. 19E Piece by piece changes two session lengths together while retaining the two-hour total. Exact minute accounting matters here: placing 25 minutes into a 50-minute opening leaves another 25 minutes; releasing neighboring allocations can reunite the opening. A visually plausible but numerically false schedule would undermine the product.

### Make rule changes inspectable before they affect the week

Google Calendar’s recurring-event scopes distinguish one occurrence, the selected and following occurrences, and the series. Reclaim documents a weekly focus goal, scheduling hours, minimum block size and individual locks. These patterns call for two levels of control: a rule that generates placements and a particular date that can differ from it. [Google recurrence](https://support.google.com/calendar/answer/37115?hl=en) · [Reclaim focus](https://help.reclaim.ai/en/articles/17125004-focus-time-agent-overview-protect-deep-work)

12D Term planner puts actual dates and individually excluded sessions on a term calendar. 13B Series timeline shows the old and new time for each affected occurrence. 22A Weekly footprint makes focus reservations visible before applying a weekly target, then exposes each occurrence’s lock. Their supporting lists provide exact dates when the visual overview is too compressed to answer a detailed question.

### Keep the study work close to the calendar decision

Lemma already connects time with Real Analysis, Topology, Linear Algebra and a checkpoint such as CP4 Compactness. The new screens carry that context into planning and execution. 14B Study dossier joins the event to its task and checkpoint; 23C Recovery note preserves the unfinished reasoning after an interruption; 24B Problem sheet joins a live interval to a short proof checklist. 27E Rehearsal route connects dated preparation sessions to a fixed exam.

These are product-specific design judgments. The calendar research supports the interaction patterns, while the source deck supports Lemma’s study vocabulary and visual theme. The concepts do not assume that a timer can measure understanding or that a self-rated effort allowance is a medical assessment.

### Give collaboration a concrete consequence preview

Outlook’s attendee rows, Google’s shared availability and Notion Calendar’s distinction between details and busy-only blocking informed the shared scheduling concepts. A time candidate needs the identity of the person who is unavailable. A privacy choice needs to show what another person can actually see. A booking rule needs to distinguish a selected opening from a saved reservation. [Outlook Scheduling Assistant](https://support.microsoft.com/en-us/outlook/use-the-scheduling-assistant-and-room-finder-for-meetings-in-outlook) · [Google guest availability](https://support.google.com/calendar/answer/6294878?hl=en) · [Notion blocking](https://www.notion.com/help/blocking)

28D Before and after shows the effect of repairing Tuesday’s 45-minute overlap. 29B Compatible openings groups feasible choices by attendance. 30A Group ballot compares responses by person and time; 30E provides a one-option-at-a-time phone alternative. 34D Partner preview separates the owner’s view from a partner’s permission. 38C Time check puts an invitation beside the commitments it would overlap.

32B Workday overlap is the recommended time-zone comparison because it shows local working hours, not just clock values. 32D is preferable when the user needs a particular date or a daylight-saving boundary. The date is part of the displayed result whenever a zone crosses midnight. 33B Leave-by strip separates travel, arrival buffer and the event’s own start. [Notion time zones](https://www.notion.com/help/availability-blocking-and-time-zones) · [Google time zones](https://support.google.com/calendar/answer/37064?hl=en)

## Visual system and layout decisions

The source’s Warm Paper background, Berry accent, Newsreader headings, Instrument Sans interface type and Lemma mark remain the anchor. Calendar categories add restrained green, amber, blue and violet. Status is also expressed in words, outlines, markers and patterns so color is not the only distinction.

The original SVG still lifes use calendars, notebooks, rulers, clocks, globes, envelopes, maps and study objects. They share the app’s pigment families. Operational diagrams—time strips, recurrence timelines, task distributions and workday comparisons—remain tied to data and sit alongside real text labels. Decoration is secondary to the schedule.

Layouts follow the task. Browsing gives the calendar most of the available width. Editing earns an inspector when the schedule and the editor need to stay visible together. A ledger occupies the full content area when comparison is the main action. A focused phone decision becomes one vertical flow. Wide matrices and week surfaces retain intentional horizontal scrolling with a visible cue rather than shrinking all labels into unreadable cells.

The five alternatives for a concept are defined by their interaction and information structure. A color change alone is not treated as a variant. Every alternative has its own name, layout description, rationale and tradeoff in `CONCEPTS.json`.

## From concept to implementation

Use the recommended route to agree on each decision surface first. Then reconcile the selected concepts into one production navigation model, event model and permission system. The prototype deliberately allows independent alternatives to retain their own local state so that testing one does not corrupt another.

The production work should preserve the tested behavior while connecting it to real event IDs, provider sync, recurrence exceptions, optimistic updates, durable Undo rules, invitations, booking publication and background notifications. Define which calendar owns a block and which service can change it. Preserve task identity when a session is moved or split. Recheck availability at commit time. These requirements follow from the proposed interactions; the deck itself makes local previews and does not perform those external operations.

The included verification report describes actual browser checks and their limits. It is not a claim of certification, cross-browser completeness or usability validation with real participants.
