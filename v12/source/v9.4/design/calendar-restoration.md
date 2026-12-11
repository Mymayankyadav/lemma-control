# Calendar

V9.4 opens the original V9 Calendar on phone, iPad and web. An event’s vertical position shows its start time and its height shows its duration. The original day and week rulers, week strip, month legend, desktop date navigator, agenda and editor sheets supply the layout.

## Source comparison

The original standalone V9 HTML has SHA-256 `00d1b29d161b019c8dc223ecfc522c4aea2f3599b16edcbd4e7b902e91bc4de4`. All 24 expanded Calendar source bodies in the delivered standalone match this file byte for byte. The original Calendar stylesheet has SHA-256 `46e1ef1a0f2e16ad14c445bae2eda74607533cfff3befdf85980d9395751dfc5`. V9.4 skips the V9.3 Calendar replacement and applies its changes to the original elements.

| View or sheet | Retained content | V9.4 behavior |
| --- | --- | --- |
| Day | Week strip, hour gutter, current-time line, study and busy blocks, suggested study times | Click an empty time to start a block. Drag a block vertically or drag its lower edge to change its end. |
| Week | Three date columns on phone, seven on wider devices, logged study and overlapping appointments | Move across dates and times on a 24-hour ruler. Select a date heading to open Day. |
| Month | Six-week grid, selected-day details, original study-minute shading, planned-study glyphs and academic due markers | Select a date or an adjacent-month cell. Keyboard arrows follow calendar dates, including across month and year boundaries. |
| Agenda | Two weeks of dated groups, overdue tasks, academic deadlines, study history and empty-day groups | Open a record to edit it. Add a block to an empty day or choose how to count an overlap. |
| New, detail and delete sheets | Original title, kind, date, times, duration presets, study links and delete confirmation | The native editor accepts 24:00 as the end of a day. Existing metadata survives title and schedule changes. |
| Study planner | Original suggestions, planning horizon, checkboxes, date and time controls | Save selected blocks to the shared schedule. The Add all control on the grid also accepts the visible suggestions together with one Undo. |

The archived Calendar contains the panel labelled “Money calendar” and the control “Show money dates”. V9.4 removes both. The main Money destination remains accessible from the app shell.

## Moving a block

- Drag an editable study or busy block with a mouse or pen. On touch, hold it briefly before dragging. A quick vertical swipe on an event scrolls the ruler.
- The preview shows the destination date and time before release. Dropping within a visible date column commits the change. Escape, pointer cancellation or release outside the time grid keeps the previous time.
- Drag the lower edge to resize. The grid snaps to quarter hours. Moving a block preserves its duration, including a duration that is not a multiple of 15 minutes. The end of the day is 24:00.
- Open the block with a tap or Enter to edit its date and times directly. Alt with the arrow keys moves the focused block. Alt with Shift and Up or Down adjusts its end.
- The time-block list below each ruler provides full-sized targets with names and times for very short or closely spaced events. Logged study opens the log.
- Changes stay in the review session. Day, Week, Month, Agenda and Today read the same schedule across device previews. A Calendar Undo belongs to the device that made the change. For the same record, a later edit takes precedence over an older Undo.

## Verification

The interaction suite mounts real V9 source bodies and runs the shipped Calendar and form handlers against a structural DOM. The pointer tests supply explicit viewport and grid rectangles. They cover scrolling, snapping, cancellation, date boundaries, duration preservation, original editor save/delete, captured and planned blocks, shared records, accessible alternatives and Undo. Source markup, declared styles and event behavior were checked. Browser-rendered pixels and physical touch hardware were unavailable.

To reproduce the Calendar checks, run these commands from the unpacked `Lemma-V9.4` directory. The checks use Python with lxml and Node with Acorn. Node 24.22.3 includes the required parser. Dependencies for other installations are listed in `source-v9.4/qa/`.

```bash
python source-v9.4/qa/calendar-source.py lemma-design-review-v9.4.html
node source-v9.4/qa/calendar-runtime-scope.cjs lemma-design-review-v9.4.html
node source-v9.4/qa/calendar-interactions.cjs lemma-design-review-v9.4.html
python source-v9.4/qa/calendar-snapshots.py lemma-design-review-v9.4.html .
```

Google Calendar Help describes creating an event by selecting an empty time on the calendar grid. The W3C dragging guidance requires a single-pointer alternative. The native block editor provides that alternative here. [Google Calendar Help](https://support.google.com/calendar/answer/72143) · [W3C guidance on dragging movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements)
