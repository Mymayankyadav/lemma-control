# Layout and space review

The supplied phone screenshots establish two V9.3 defects. The Today action glyph takes the size of the calendar illustration. The Tutor editor paints a second control border and extends beyond its writing card. The repaired source gives the glyph an 18 × 18 px box and leaves the editor inside one card with 17 px of clearance on both sides.

## The supplied screenshots

Each JPEG is 692 × 1536 pixels. The visible 390 × 844 device interior spans approximately x 111–580 and y 405–1418 in the image. Independent axis scales are 1.203 and 1.200 screenshot pixels per source CSS pixel. The browser toolbar and review controls sit outside this calibration. Edges in the compressed image carry about one screenshot pixel of uncertainty.

| Signal | V9.3 screenshot | V9.3 source calculation | V9.4 source calculation |
| --- | --- | --- | --- |
| Today plus, painted ink | 66.5 × 66.7 px | 66.56 × 66.56 px | 13.31 × 13.31 px |
| Today action SVG viewport | Painted ink measured separately | 100 × 90 px | 18 × 18 px |
| Tutor outer card | 357.6 × 115.0 px | 358 × 115.55 px | 366 × 98.4 px |
| Tutor editor width | 347.6 px | 348 px | 332 px |
| Tutor editor right edge | 6.65 px beyond card | 7 px beyond card | 17 px inside card |
| Status and app header | Divider at approximately 91.7 px | 36 + 56 = 92 px | 36 + 56 = 92 px |

The Today screenshot matches the contents of the original `today-empty-phone` route. Its V9.3 catalogue title duplicated `today-first-use-phone`, which contains a different card. The Tutor screenshot matches the Compactness conversation on `tutor-reading-phone`. Tests locate the glyph under the empty-card action and the editable surface inside the writing card so a catalogue caption change cannot hide a regression.

The plus path spans 16 units in a 24-unit viewBox and uses a 1.75-unit round stroke. Fitting it into 100 × 90 px gives (16 + 1.75) × 90 ÷ 24 = 66.56 px of ink. The thresholded screenshot component is 80 × 80 JPEG pixels. The corrected 18 px square uses the same path. The separate illustration continues to use 100 × 90 px and the action target has a minimum height of 44 px.

The original Tutor card starts at source x 12 px, from a 16 px page inset and a −4 px composer margin. Its 1 px outer border, 4 px field inset, 12 px editor margin and 348 px editor place the right edge at 365 px relative to the 358 px card. The restored native editor stretches to the remaining track width and keeps both 12 px margins. The visible outer surface supplies its border.

## Tutor space by device

Active checkpoint and exam Tutor use the same restored composer. Widths are declaration-based border-box calculations in CSS pixels. Height budgets assume an empty editor and a single tool row.

| Device | Card width | Editor width | Right clearance | Card minimum height | Composer minimum height |
| --- | --- | --- | --- | --- | --- |
| Phone 390 × 844 | 358 → 366 | 348 → 332 | -7 → 17 | 115.55 → 98.4 | 125.55 → 108.4 |
| iPad 1180 × 820 | 1116 → 1116 | 1106 → 1082 | -7 → 17 | 115.55 → 98.4 | 125.55 → 108.4 |
| Desktop 1280 × 800 | 1216 → 1216 | 1206 → 1182 | -7 → 17 | 115.55 → 98.4 | 125.55 → 108.4 |

For the active phone Tutor, 36 px of status chrome and 18 px of gesture space leave 790 px. The 56 px header leaves 734 px. At the empty composer minimum, the remaining shared conversation area grows from 608.45 to 625.6 px. This budget includes the conversation progress indicator and transcript. Typing additional lines can expand the composer.

## Other component boundaries

- The Pad and Pad Library use the original focusable H1 in the sticky header. All six device frames retain its anchor ID, tab index and original navigation actions.
- Counted Inbox buttons now fit their 22 px glyph, 2 px gap and 24 px count in a 48 px action target. The header audit measures the parent row, its other actions and embedded font text advances.
- The iPad detail and immersive header’s 56 px outer height now leaves room for its 44 px control after the top inset, 4 px lower padding and 1 px divider. The affected original header placed the centered control 1.5 px past its lower edge.
- The Browser tab-search filter reserves 52 px for a 48 px input and its two 2 px edges. The marked receipt preview places its annotation in the original 274 × 36 px content row.

## Calendar space

Calendar restores the original day and week rulers. The scrolling time plane preserves each block’s real duration. Short marks retain a named, full-size alternate-list action with the same date and exact start and end times.

| Week view | Day tracks | Ruler width | Each day track | Scroll height ceiling | 24-hour time plane |
| --- | --- | --- | --- | --- | --- |
| Phone | 3 | 358 | 104.93 | 542 | 1152 |
| iPad | 7 | 482 | 61.54 | 495 | 1152 |
| Desktop | 7 | 582 | 75.83 | 475 | 1152 |

The week ruler uses 48 px per hour and the day ruler uses 96 px per hour. All 166 exported day/week block instances across the two appearances match their time coordinates and a named alternate-list button. The native details summary exposes the list on demand.

The Month header includes a brand mark, date picker, view picker, Search and a counted Inbox action. The visually hidden H1 takes zero flow width. The compact controls preserve visible labels and 44 px minimum heights. The figures below use the shipped 14 px Instrument Sans at weight 600 and the longest applicable English label.

| Viewport | Inner row | Month label | Month slack | Day label | Day slack |
| --- | --- | --- | --- | --- | --- |
| 320 | 288 | Sept 2000 | 4.09 | Wed 30 Sept | 7.39 |
| 383 | 351 | Sept 2000 | 67.09 | Wed 30 Sept | 70.39 |
| 384 | 352 | Sept 2000 | 6.09 | Wed 30 Sept | 9.39 |
| 390 | 358 | Sept 2000 | 12.09 | Wed 30 Sept | 15.39 |

## Static atlas

The separate source-export atlas keeps the iframe at its native dimensions and scales its slot to the canvas. Its fit function was executed against 36 combinations of native frame dimensions and available canvas sizes. When only the 16 px of canvas padding remains, the scale reaches zero. It recovers when the canvas grows. At 320 px viewport width the selection row gives the screen selector 115.74 px, leaving 12.69 px beyond its label advance. The displayed screen name can truncate while the native selector retains each full option.

## Catalogue coverage and limits

The ledger covers 943 device frames in 343 families. It contains 1,886 day/night rows. The 339 phone frames use 390 × 844 px and the 302 iPad frames use 1180 × 820 px. Of the 302 desktop frames, 301 use 1280 × 800 px and one uses 1180 × 820 px. Every row records the loaded geometry stylesheets, shell bands, content regions, explicit scroll limits, overlays, editable fields and artwork. Additional header probes cover narrower phone widths and the compact-header breakpoint.

Workspace phone screens reserve 92 px below their work area. A 64 px dock at a 20 px bottom inset leaves an 8 px content-to-dock gap at that minimum height. The native review-answer context instead reserves 90 px for its task footer and gesture band. The phone Browser’s 131 px toolbar includes its safe inset. The ledger computes each applicable arrangement from the frame’s own declarations.

The remaining border-pair signals describe sheet or panel outlines surrounding independent labelled inputs. The drawing toolstrip uses a single horizontally scrolling row. The focused-study emblem is intentionally centered at 520 px with 15% opacity and is hidden from the accessibility tree. On the phone it extends 65 px beyond each side. The skip links move into view on keyboard focus.

The explicit-boundary pass examined 45,868 control instances. Among the 1,886 rows, 1,622 include a normal-flow main height, 1,568 include an intrinsic scroll viewport height, 558 include an intrinsic footer height and 24 have an unresolved header stack height. These categories can overlap. Their exact pixel heights depend on browser layout.

The source audit resolves stylesheet ordering, CSS layers and importance, selectors, logical dimensions, attributes, inline declarations, inherited variables and layout-dependent queries wherever the element box determines the answer. Blank dimensions in the ledger indicate intrinsic sizing or unresolved placement. Content ceilings leave room for normal flow, scrollbars and text wrapping. The two supplied before screenshots are the pixel observations. The release measurements calculate geometry without a native browser rendering, device keyboard, hardware touch session or after screenshot.

- [Complete per-frame space ledger](../verification/layout_space.csv)
- [Source-bound summary and remaining intrinsic dimensions](../verification/layout_summary.json)
- [Exact component regression measurements](../verification/layout_regressions.json)
- [Screenshot measurements and image coordinates](../verification/layout_screenshots.json)
- [Calendar ruler and alternate-list checks](../verification/layout_calendar_bounds.json)
- [Date labels and responsive header budgets](../verification/layout_date_widths.json)
- [Geometry selector inventory](../verification/layout_selector_inventory.csv)
- [Reviewed nested-surface and overflow signals](../verification/layout_risk_review.csv)
- [Vertical hit boxes and signed-margin checks](../verification/layout_extent_summary.json)
- [Static atlas sizing and header budget](../verification/layout_atlas.json)

To replay this audit from the unpacked ZIP, run the following command from its root. The shipped V9.3 comparison fixture includes the original declaration rows, the twelve original Pad header DOMs, their hashes and the V9.3 source hash. The replay uses the shipped final frame files and supplied screenshots.

```bash
python source-v9.4/qa/layout_replay.py . layout-replay-output
```

The final Tutor save change preserves native paragraph boundaries. A byte-by-byte comparison confirmed that the earlier measured release and the delivered release contain identical static frames, linked styles, font assets and atlas. The final source index supplies the release checksum shown below. [Layout-input equivalence proof](../verification/layout_release_equivalence.json)

Release SHA-256 `56c3d716198e9e5dff2e7d6332b7342cf9922aaf1bef61b1a38dc13514e1fbc5`.
