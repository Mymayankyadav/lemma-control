# Calendar paths and scope

## Source of truth

The starting point is the supplied `lemma-v9.3-complete-2026-12-10.zip`, specifically its self-contained `Lemma-V9.3/lemma-design-review-v9.3.html` and packed frame manifest. The input HTML SHA-256 is `fff06e07ad959cefad8089a6c396445edef86dbbc583abb5f54729968610eb1c`.

The source contains 943 device frames. Eight distinct screen families have the canonical `/calendar` route. The new exploration adds 40 concepts with five alternatives each and three device presentations, while retaining the source frames in the same viewer. A concept route describes a proposed destination; it is not a claim that a new backend route exists in the current product.

## Existing calendar families → concept coverage

| Source family | Source fixture or purpose | New concepts |
| --- | --- | --- |
| `calendar` | `/calendar?view=day&date=2026-11-09` | 01 Day plan, 02 Rolling three days, 06 Jump to date |
| `calendar-week` | `/calendar?view=week&date=2026-11-09` | 03 Week board; 20 Weekly objective allocation; 22 Protect recurring focus |
| `calendar-month` | `/calendar?view=month&date=2026-11-09` | 04 Month overview; 06 Jump to date; 27 Exam study cadence |
| `calendar-agenda` | `/calendar?view=agenda&date=2026-11-09` | 05 Agenda; 36 Calendar search |
| `calendar-block-new` | `/calendar?view=day&date=2026-11-09&new=block` | 07 Create a time block; 12 Repeat pattern |
| `calendar-block-detail` | Day view with an `edit` identifier | 08 Move a block; 09 Resize duration; 10 Duplicate a block; 13 Recurring edit scope; 14 Block details |
| `calendar-block-delete` | Day view with an `edit` identifier | 11 Delete and undo |
| `calendar-planner` | `/calendar?view=day&date=2026-11-09&plan=1` | 15 Task inbox placement; 16 Morning planning; 17 Provisional timeboxing; 18 Batch study slot; 19 Split a long task; 21 Energy budget; 23 Replan after interruption |

## Adjacent paths that matter to a calendar journey

| Existing source path or family | Why it is relevant | New concept |
| --- | --- | --- |
| `/tasks` | Unscheduled work needs a placement action without losing task identity. | 15, 17, 18, 19 |
| Capture → Time block | A short creation flow needs a clear transition into the schedule. | 07 |
| `/week` | Weekly study goals need an allocation view. | 20, 22, 27 |
| `/log` | Actual work should feed future estimates. | 26 |
| `/focus`, running and paused states | A scheduled session needs an active execution state and return path. | 24 |
| `/today/close` | Incomplete work needs a deliberate carryover decision. | 25 |
| Settings → Planning, Weekly study capacity, Study goal | Working hours and effort limits affect what fits. | 20, 21, 22, 37 |
| Settings → Integrations | Calendar ownership, permission and freshness affect confidence. | 34, 35 |
| Settings → Reminders | Alerts must have a visible rule and delivery preview. | 39 |

`source-calendar-paths.json` contains the exact selected manifest records, including route aliases. The original focus-running fixture is `/` and the paused fixture is `/?quick=1`; the canonical route remains `/focus`. Those differences are preserved as source evidence rather than silently normalized.

## Deliberate extensions

The following concepts broaden the calendar beyond the eight existing calendar families: conflict repair (28), shared availability (29), scheduling polls (30), booking windows (31), time-zone comparison (32), travel and buffers (33), calendar sharing (34), sync recovery (35), search (36), preferences (37), RSVP (38), reminders (39) and first use (40). They are plausible new calendar paths, researched against the documented behavior of established products. The concept notes identify sources and describe the design tradeoff for each implementation.

## Content and visual continuity

The deck retains the source demo week of 9–15 November 2026 and its Asia/Kolkata time zone. The main study block is Monday 15:00–15:50, “Solve analysis problems,” in Real Analysis. Tuesday’s conflict is the 15:00–16:00 “Other commitment” and the 15:15–16:00 “Project meeting”: a 45-minute overlap. The study domain continues through Topology, Linear Algebra and CP4 Compactness.

The source Warm Paper and Berry palette, Lemma mark, Newsreader headings and Instrument Sans interface typography anchor the new work. Existing alternative palettes are mapped to the same semantic roles. Illustrations are original inline vectors; they depict calendars, instruments, study materials, journeys and scheduling consequences with berry, peach, teal, amber and periwinkle accents.

## What a variant changes

A variant changes the main decision surface or the order of interaction: for example, an hour grid versus a ranked list of openings, a drag handle versus an endpoint form, a recurrence rule builder versus a date-selection calendar, or a room-and-people matrix versus a candidate ballot. A color or heading change alone does not count as a different variant. Each alternative has its own name, layout description, idea and tradeoff in `CONCEPTS.json` and in the viewer’s rationale panel.

## Prototype boundary

The new screens demonstrate local interaction state. They do not connect to live Google, Outlook, Apple or Lemma accounts. A provider connection, booking publication, invitation send or automatic scheduling action is presented as a draft or preview. Variant state is isolated so a reviewer can compare different approaches without one variant changing another. The supplied source frames remain independently reviewable.

This is a design exploration and implementation reference, not a production migration. Production work would still need the app’s event model, recurrence exception handling, permission checks, calendar-provider contracts, background jobs and platform accessibility validation.
