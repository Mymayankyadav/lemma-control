# Lemma V9.4

Open **lemma-design-review-v9.4.html** for the complete interactive review. It contains its fonts, screen sources, styles, illustrations and narration. On a phone, download this HTML and open it in a browser; the complete deck is the appropriate file for the phone workflow shown in the supplied captures.

V9.4 restores the Tutor writing surface, corrects the oversized Today capture icon, and returns Calendar to its original V9 time-grid, Month and Agenda layouts. Calendar supports moving and resizing blocks, native date/time editing, cancellation and Undo. The Money dates panel and its controls are removed.

## What changed

### Tutor and entry controls

The active checkpoint uses the original single writing card. The extra visible “Your answer” caption and inner bordered rectangle have been removed; “Your answer” remains its accessible name. The original editing node and toolbar controls are retained. The keyboard action focuses the editor, and the placeholder updates after typing, clearing and restoring a draft. Saving retains native paragraph boundaries and whitespace; further edits clear the stale saved confirmation. Begin session now opens the active checkpoint on the matching device.

The same style collision was corrected in Reader and Mail searches, Calendar and exam time fields, and the card Front/Back text areas. Existing component borders own the field appearance. Keyboard focus uses the outer field, with a fallback for environments that do not support the relevant selector.

### Today and shared layout

“Add something” uses an 18 × 18px icon inside a 44px minimum-height target. Its separate illustration keeps its original 100 × 90px area. The empty state is labelled **Today · Empty** in the deck catalogue, avoiding its previous collision with first-use setup.

Capture and its task, time-block, card and thought forms use the canonical Today background. Pad keeps its original H1 and reading anchor in the existing header and removes the duplicate title row. Counted Inbox actions have enough space for both the icon and number. A drawing preview is confined to its existing thumbnail. The tablet header and Browser search-row repairs address their measured control overhangs.

### Calendar

The source of the restored layout is the original V9 HTML recovered from the same Drive folder. Day retains its hourly ruler and original study presentation. Week has three day columns on phone and seven on tablet and desktop. Month retains the logged-study tint and academic due marks. Agenda retains its dated records and overlap choices.

Blocks can be dragged to another time or another visible day, and resized from the lower edge. A quick swipe scrolls the grid; a long press begins moving a block. Tapping the block exposes the existing date/time editor as a direct alternative. Keyboard movement uses Alt + arrow keys; Alt + Shift + Up/Down resizes. Escape cancels a move and closes the date chooser while preserving the deck view.

Short events keep their real time extent. A separate move handle is omitted when it cannot fit inside that extent. The full-size time-block list provides readable labels and an editor target. Midnight is supported as the exclusive 24:00 end of a same-day block. Overlapping blocks have separate lanes. Moving preserves duration, and resizing keeps the start time; both retain the block’s status, notes and other metadata.

Calendar changes and deletion records are shared across the three device presentations and Today. Undo tickets remain associated with the device view that made the change and refuse to overwrite a newer edit to the same record. Original suggestions, study glyphs and academic due marks are retained, with markers updated when the displayed month changes.

## Coverage and measurement

The collection contains **943 device frames**: **339 phone, 302 tablet and 302 desktop** variants, representing **343 screen families**. The ZIP includes all **1,886 day/night frame files**, their styles, the frame atlas, editable build source, **102 SVG asset files**, eight existing narration recordings and their scripts/notices.

The review combines the supplied Android screenshots, the complete original and current source corpus, an independent CSS cascade calculation, embedded-font measurements and execution of the actual event handlers. The per-frame space ledger records viewport dimensions, header/footer reservations, main and scroll bounds, fields, illustration sizes and unresolved intrinsic dimensions.

| Reported component at a 390px internal width | V9.3 | V9.4 |
| --- | ---: | ---: |
| Today capture icon viewport | 100 × 90px | 18 × 18px |
| Today capture target minimum height | 36px | 44px |
| Tutor card width | 358px | 366px |
| Tutor editor right edge relative to card | 7px outside | 17px inside |
| Tutor editor inner border | 1px each side | 0px |

These are CSS-pixel calculations from the effective declarations. The observed Android Tutor overhang is approximately 8–9 screenshot pixels, consistent with the calculated 7 CSS pixels at the captured viewer scale. Source measurements and screenshot measurements are identified separately in the detailed reports.

**Validation limit:** these checks do not constitute a new pixel-rendered browser or physical Android test. Native keyboard presentation, physical touch behavior, browser painting and screen-reader speech have not been independently observed in this pass. The reports distinguish executed event logic, declared geometry and the supplied screenshot observations.

## Files in the ZIP

| Path | Purpose |
| --- | --- |
| `lemma-design-review-v9.4.html` | Complete interactive deck, including embedded assets. |
| `frames/index.html` | Fit-to-window selector for the static day/night frame atlas. |
| `frames/day/`, `frames/night/` | One standalone source snapshot for every device frame and appearance. |
| `frames/styles/` | Shared styles, fonts and font notices used by the frame files. |
| `source-v9.4/` | The restoration modules and reproducible builder with the two frozen source inputs. |
| `assets/` | Existing editable SVG artwork. |
| `narration/` | Existing recordings, practice scripts and synthesis notices. |
| `design/` | The input, Calendar and layout review notes. |
| `verification/` | Release-specific reports, measurements, checksums and evidence index. |
| `references/` | The two supplied Android captures used to reproduce the defects. |
| `SHA256SUMS.txt` | Checksums for every packaged file except this checksum list itself. |

The frame atlas is a static source export. Use the complete deck for interactions. The prototypes operate on local review data; they do not edit a connected calendar, bank account or production repository.

## Rebuild

Python 3.12 and its standard library are sufficient to rebuild the complete deck:

```bash
python source-v9.4/build.py --output rebuilt-v9.4.html
```

The builder checks both frozen input hashes, asserts each legacy integration point exactly once, embeds the current module bytes and writes a build manifest. The packaged source is rebuilt and compared with the delivered HTML before release.

The structural/event checks additionally use Node and Python dependencies listed in `source-v9.4/qa/requirements.txt`. The independent CSS auditor uses `postcss-selector-parser`; the JavaScript scope audit uses Acorn. Their versions are specified in `source-v9.4/qa/package.json`. The original before-state reports are retained as historical evidence; current results identify the final standalone SHA-256.

## Detailed evidence

The [input review](design/inputs-review.md), [Calendar review](design/calendar-restoration.md) and [layout review](design/layout-review.md) explain the decisions, source measurements and limitations. [Release validation](verification/release-validation.json) binds the final checks to the delivered HTML. [The space ledger](verification/layout_space.csv) lists each device frame in both appearances; the accompanying risk review explains intentionally scrollable or decorative elements. [The evidence index](verification/evidence-index.json) records a checksum for every selected report.
