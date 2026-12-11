# Lemma Calendar V10

## Open the review

Download `lemma-calendar-design-review-v10.html` and open it in a current desktop browser. The HTML contains the interactive review, fonts, styles, artwork and the original source screens. It does not require a server. Drive’s file preview may show a download action instead of running the interactive HTML.

If you downloaded the complete ZIP, extract it first. Open the main HTML for the interactive review, or `frames/index.html` for the visual atlas. Keep the `frames` folder together: its standalone pages share local assets.

## What is included

| Deliverable | Contents |
| --- | --- |
| Main HTML deck | 40 concepts, five alternatives each, phone/tablet/desktop presentations, the original review controls and all 943 supplied source device frames |
| `calendar-v10-overview.png` | A visual overview of four selected screens from the final deck |
| `frames/index.html` | Searchable visual atlas with concept, device, appearance and variant filters, including the recommended direction |
| `frames/day` and `frames/night` | 1,200 interactive standalone pages: 200 variants × three devices × two appearances |
| `CONCEPTS.json` | The 40 concepts and all 200 named implementations, with layout, rationale, tradeoff and official research sources |
| `SCREEN-COVERAGE.csv` | 600 concept/variant/device records with routes and review dimensions |
| `RECOMMENDED-ROUTE.json` | One selected implementation per concept and a reason for each selection |
| `research` | Competitor research, source-path mapping, fixture data, interaction notes and the decision guide |
| `artwork` | Editable SVG assets extracted from the authored illustrations, with a visual index |
| `source-v10` | Editable JavaScript/CSS, the build and export scripts, and the exact original HTML input needed to rebuild |
| `verification` | Browser evidence, check summaries, source-preservation results and the limitations of the review |

## A useful first review

1. Open the main deck. The first screen is **01A Day plan / Time marks** on desktop.
2. Open **40 concepts**, then **Review recommended 40**. Next and Previous follow the selected direction for each concept. The footer identifies the route.
3. Use **A–E** to try another implementation. Selecting a different direction returns navigation to the full 200-variant sequence.
4. Use **Compare all five variants** to see five read-only live previews with their layout, rationale and tradeoff. **Explore variant** opens the chosen implementation.
5. Switch **Phone, Tablet or Desktop** to inspect the same concept and variant. Use the appearance controls to inspect the source palettes.
6. Open the **Design rationale** panel for the selected idea, its recommendation, its tradeoff and the official research links.
7. Use **Reset this demo** to restore the current alternative. On a narrow viewer, this action is also available inside the concept index.

The atlas is the fastest way to scan all 200 alternatives. Search for a feature such as “recurring,” “buffer,” “task” or “time zone.” Choose **Variant → Recommended** to show only the 40 selected directions. Each card links to the full deck and to a standalone page.

## Try the actual interactions

| Journey | What to try |
| --- | --- |
| Create, move and resize | In 07A drag an empty interval; in 08A drag the event; in 09A drag either endpoint. Inspect the proposed time and save. The typed controls offer a precise alternative. |
| Phone drag behavior | A short swipe scrolls. Hold the event or blank interval deliberately to arm manipulation. Resize handles respond directly. Escape, cancellation or an invalid release restores the prior placement. |
| All-day and multi-day | In 07C create a date-only range, choose whether it is Free or Busy, and inspect the day/week strip and month marker. Details uses inclusive dates while storage retains an exclusive end date. |
| Recurrence | In 12D inspect the term’s dates and exclude an occurrence. In 13B change the scope and inspect which dates receive the replacement. |
| Place a task | In 15A choose a task and an opening, then place it. The remaining opening reflects the task’s exact duration. Undo restores the original availability. |
| Group and split work | In 18C fill Tuesday’s one-hour window, reorder its tasks and inspect capacity, then reserve the hour. In 19E adjust the divider and inspect the pair of dated sessions. |
| Focus protection | In 22A set the weekly target, review the proposed dates, apply the rule and lock an occurrence. |
| Focus and recovery | In 23C preserve a resume note and choose a recovery window. In 24B run, pause and finish a local focus interval while marking proof steps. |
| Shared scheduling | In 28D compare a conflict repair; in 30A enter a sample ballot; in 31B reserve and release a local booking preview. |
| Time zones and privacy | In 32D compare a specific date across zones. In 34D change access and inspect the partner’s view. |
| Invitation and reminders | In 38C inspect overlap and suggest another time. In 39 change the reminder timing and delivery preview. |

## Keyboard controls

Click inside a concept screen before using its shortcuts. Single-letter shortcuts are inactive while typing in a field.

| Key | Action |
| --- | --- |
| D / W / M / A | Day / Week / Month / Agenda |
| C | Create a block |
| / | Search the calendar |
| Ctrl or Command + K | Focus calendar search |
| Ctrl or Command + Z | Undo the last reversible local change outside a text field |
| Escape | Close a dialog or cancel an active drag |
| ? | Open the concept shortcut guide |
| Arrow keys, Home, End, Page Up/Down | Navigate supported date grids |
| [ / ] in the outer review | Previous / next review screen |

The outer review also retains the source deck’s own help and zoom controls.

## Data and prototype scope

The demo retains the supplied app’s week of **9–15 November 2026** in **Asia/Kolkata**. It is intentionally a stable design fixture. The examples retain the original study block and Tuesday conflict and add illustrative commitments across the week. The reference calendar commitments and deadlines are documented in `research/calendar-fixtures.json`; task inbox estimates live in the planning module.

Alternative implementations have independent in-memory demo state. Switching device in the main deck preserves the current alternative’s state. Refreshing the file starts a fresh session; Reset restores the active alternative. The core calendar views carry their selected date through view changes. Standalone pages start their own local session.

These are interactive design concepts. Provider connections, invitations, shared bookings, imports, notification delivery and automatic planning are local previews. The deck does not send messages, publish a booking page, or modify a live calendar. The source’s 943 frames remain available as supplied; the verification report distinguishes their preservation from testing the new calendar work.

## Editing and rebuilding

Start with `source-v10/CONTRACT.md`. The shared foundation owns theme, shell, controls, local state and navigation. `core`, `planning` and `connections` each register their own concepts and variants. The build extends the exact source HTML and checks its SHA-256 before writing output.

From the extracted package root, run:

```sh
python source-v10/build.py
```

Python 3 and Node.js are required. The build uses their standard libraries. To regenerate the standalone pages and atlas after capturing fresh screenshots, install Pillow in your Python environment and run:

```sh
python source-v10/export.py --screenshots /absolute/path/to/screenshots
```

The screenshot naming convention is `01-a-phone-day.png` through `40-e-web-night.png`; tablet uses `ipad`. Export checks that the screen modules still match the last build. See `verification/REVIEW-NOTES.md` for the browser setup and check scope.
