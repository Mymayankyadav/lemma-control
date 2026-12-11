# v12 coverage check (Control)

Independent check of the final v12 package by Control, 11 December 2026, against `v12/source` (v9.4 `organisation.json`: 343 families, 943 frames; calendar v10 `RECOMMENDED-ROUTE.json`: 40 picks x 3 devices). Script: `v12/tools/coverage-check.py`. Per-frame results: `control-coverage-check.csv`.

Package checked: `v12/frames`, `v12/png`, `v12/docs`, `v12/data`, `v12/previews` (4,381 files).

| Expected frames | v9.4 | calendar v10 picks | day frame | night frame | day render | night render | covered by a note | gaps |
|---|---|---|---|---|---|---|---|---|
| 1063 | 943 | 120 | 1039 | 1039 | 1039 | 1039 | 24 | 0 |

## By section

| Section | Families | Expected frames | v12 frames (day and night, each with renders) | Covered by a note |
|---|---:|---:|---:|---:|
| Today | 22 | 62 | 41 | 21 |
| Study | 42 | 126 | 123 | 3 |
| Analytics | 12 | 36 | 36 | 0 |
| Money | 67 | 201 | 201 | 0 |
| Reader | 29 | 87 | 87 | 0 |
| Life | 25 | 55 | 55 | 0 |
| Mindfulness | 8 | 24 | 24 | 0 |
| Browser | 65 | 180 | 180 | 0 |
| Security | 7 | 21 | 21 | 0 |
| Connections | 6 | 18 | 18 | 0 |
| Settings and Appearance | 23 | 69 | 69 | 0 |
| Components | 8 | 24 | 24 | 0 |
| New suggested features | 2 | 6 | 6 | 0 |
| Companion | 15 | 21 | 21 | 0 |
| Mini browser | 7 | 7 | 7 | 0 |
| Lemma bar | 5 | 6 | 6 | 0 |
| Calendar | 40 | 120 | 120 | 0 |
| **Total** | 383 | 1063 | 1039 | 24 |

## Gaps (no v12 frame and no note)

None.

## Frames covered by a note instead of a frame

- `calendar-phone`: Calendar view superseded by the v10 recommended pick cal10-01-day-plan-a (v11 calendar re-pick).
- `calendar-ipad`: Calendar view superseded by the v10 recommended pick cal10-01-day-plan-a (v11 calendar re-pick).
- `calendar-web`: Calendar view superseded by the v10 recommended pick cal10-01-day-plan-a (v11 calendar re-pick).
- `calendar-week-phone`: Calendar view superseded by the v10 recommended pick cal10-03-week-board-a (v11 calendar re-pick).
- `calendar-week-ipad`: Calendar view superseded by the v10 recommended pick cal10-03-week-board-a (v11 calendar re-pick).
- `calendar-week-web`: Calendar view superseded by the v10 recommended pick cal10-03-week-board-a (v11 calendar re-pick).
- `calendar-month-phone`: Calendar view superseded by the v10 recommended pick cal10-04-month-overview-a (v11 calendar re-pick).
- `calendar-month-ipad`: Calendar view superseded by the v10 recommended pick cal10-04-month-overview-a (v11 calendar re-pick).
- `calendar-month-web`: Calendar view superseded by the v10 recommended pick cal10-04-month-overview-a (v11 calendar re-pick).
- `calendar-agenda-phone`: Calendar view superseded by the v10 recommended pick cal10-05-agenda-c (v11 calendar re-pick).
- `calendar-agenda-ipad`: Calendar view superseded by the v10 recommended pick cal10-05-agenda-c (v11 calendar re-pick).
- `calendar-agenda-web`: Calendar view superseded by the v10 recommended pick cal10-05-agenda-c (v11 calendar re-pick).
- `calendar-block-delete-phone`: Calendar view superseded by the v10 recommended pick cal10-11-delete-undo-a (v11 calendar re-pick).
- `calendar-block-delete-ipad`: Calendar view superseded by the v10 recommended pick cal10-11-delete-undo-a (v11 calendar re-pick).
- `calendar-block-delete-web`: Calendar view superseded by the v10 recommended pick cal10-11-delete-undo-a (v11 calendar re-pick).
- `calendar-block-detail-phone`: Calendar view superseded by the v10 recommended pick cal10-14-block-details-b (v11 calendar re-pick).
- `calendar-block-detail-ipad`: Calendar view superseded by the v10 recommended pick cal10-14-block-details-b (v11 calendar re-pick).
- `calendar-block-detail-web`: Calendar view superseded by the v10 recommended pick cal10-14-block-details-b (v11 calendar re-pick).
- `calendar-block-new-phone`: Calendar view superseded by the v10 recommended pick cal10-07-create-block-a (v11 calendar re-pick).
- `calendar-block-new-ipad`: Calendar view superseded by the v10 recommended pick cal10-07-create-block-a (v11 calendar re-pick).
- `calendar-block-new-web`: Calendar view superseded by the v10 recommended pick cal10-07-create-block-a (v11 calendar re-pick).
- `calendar-planner-phone`: Calendar view superseded by the v10 recommended pick cal10-16-morning-planning-b (v11 calendar re-pick).
- `calendar-planner-ipad`: Calendar view superseded by the v10 recommended pick cal10-16-morning-planning-b (v11 calendar re-pick).
- `calendar-planner-web`: Calendar view superseded by the v10 recommended pick cal10-16-morning-planning-b (v11 calendar re-pick).

## Renders

1039 of 1063 expected frames have a day render, 1039 a night render.

## Links

Every relative reference in the frames and their stylesheets resolves.

In-app route links (not files, fine in mockups): 100 distinct, for example `/settings`, `/proposals`, `/review/run`, `/`, `/read`, `/log`.

No external (network) references.

## Documents

- spec (header, navigation, design language): `docs/v12-spec.md`
- plan for coding agents: `docs/v12-plan.md`
- consistency audit: `docs/v12-consistency-audit.csv`, `docs/v12-consistency-audit.md`
- fixes log: `docs/v12-fixes.md`
- coverage sheet: `data/v12-coverage-checklist.csv`, `docs/v12-coverage.csv`
- frame index page: `frames/index.html`
- readme: **missing**

## Other frames in the package (not in the expected list)

0: 

## Files over 50 MB

None.

## Artwork

14 catalogue scenes are used, in 54 frames (day; night uses the same scenes), all from `frames/assets/art/` (copies of `v12/source/artwork`). Placements follow spec section 10: welcome, sign-in and first use; empty states; the free day (cal10-40); end of a round or session; milestones. Every other v9.4 decorative picture was removed on purpose.

| Scene | Frames |
|---|---|
| `L0001` | `today-first-use`, `welcome` |
| `L0009` | `components-empty` |
| `L0058` | `reader-empty` |
| `L0124` | `review-done`, `review-round-complete` |
| `L0321` | `today-empty` |
| `L0325` | `close-day` |
| `L0348` | `cal10-40-empty-calendar-a` |
| `L0449` | `money-unavailable` |
| `L0643` | `native-ask-pins-empty`, `native-history-empty` |
| `L0851` | `sign-in` |
| `L0870` | `not-found` |
| `L0883` | `components-error`, `today-error` |
| `L0950` | `v92-mindful-reflection` |
| `L0975` | `v92-goals-milestones` |

## Icons

The chrome uses one v12 icon set (spec section 4: 24-unit grid, stroke 2, `currentColor`; 37 names). 29 of them appear in the frames. The 1,000 Lemma icons (`v12/source/icons/`, guide by section) are **not used** in the v12 frames: the helper started before the icon guide was committed. Using them in page bodies (section cards, empty states, feature rows) is a follow-up, not a gap in coverage.

## Consistency audit

`docs/v12-consistency-audit.md`: 2,078 frames loaded in Chromium and measured against the spec (header, picture-header rule, rows, navigation, sheets, artwork, accessibility, tokens): every frame passes every check; 0 failed to load. Screen tiers (day): detail 755, focus 144, hub 135, sheet 5. Navigation (day): app 677, browser 96, none 266.

## Follow-ups (not coverage gaps)

- **Renders are 1x.** `png/` holds every frame at 1x (256-colour PNG). For pixel work, render at 2x from the frames (`tools/render.mjs`, or `v12/tools/render-frames.mjs`).
- **The 1,000 Lemma icons** are not used yet (see Icons).
- **24 v9.4 calendar frames** are superseded by calendar v10 picks (listed above); build the picks, not the old views.
