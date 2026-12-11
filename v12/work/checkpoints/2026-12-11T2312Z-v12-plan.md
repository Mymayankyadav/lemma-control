# Lemma v12: plan for downstream coding agents

This package is the v12 redesign as full mockup frames. Treat the frames as the source of truth
for layout and the spec (`v12-spec.md`) as the source of truth for the chrome: the app bar, the
rows under it, the bottom navigation, the rail, sheets, the logo, tokens, type, icons and artwork.

## 1. What is in the package

In the v12 Drive folder:

| Item | What |
|---|---|
| `v12-spec.md` | header, navigation and design-language spec (the one header spec and one navigation spec) |
| `v12-plan.md` | this plan |
| `v12-consistency-audit.md`, `.csv` | what was checked on every frame, the results (per frame and mode in the CSV), and what was fixed |
| `v12-coverage.csv` | every v9.4 screen mapped to its v12 frames (phone, tablet, desktop; night uses the same ids), superseded calendar views and the calendar v10 picks |
| `previews/` | ten key-screen boards (full size) and two contact sheets per section (phone day and night; tablet and desktop) |
| `previews/all-png/v12-png-part-*.tar.xz` | every frame rendered to PNG at 1x, day and night (`png/day/<id>.png`, `png/night/<id>.png`) |
| `package/v12-full-part-*.tar.xz` | the full package below; every part is a complete archive, extract them all into one folder |

Inside the package (`v12/`):

| Path | What |
|---|---|
| `frames/day/*.html`, `frames/night/*.html` | every v12 frame, one static HTML file each (phone, tablet, desktop) |
| `frames/styles/` | v9.4 and calendar v10 styles (viewport units rewritten) and `v12.css` (the v12 shell) |
| `frames/assets/art/` | the catalogue scenes used by v12 artwork placements |
| `frames/index.html` | browsable index of all frames by section |
| `docs/` | the spec, this plan, the audit and the coverage sheet |
| `tools/` | the generator, map, audit, render and packing scripts (section 5) |
| `data/` | the map, the generator jobs, the generator report and the audit results |

Frame ids keep the v9.4 ids (suffix `-phone`, `-ipad`, `-web`) so you can diff a v12 frame against
its v9.4 source. In v9.4 a few screens have tablet and desktop frames under another id than the phone
frame (for example the browser toolbar is `v9-b01-toolbar-phone` but `native-toolbar-ipad` and
`native-toolbar-web`); `v12-coverage.csv` lists every screen with all its frame ids. The `<html>`
element names the device (`phone`, `tablet`, `desktop`), mode, tier, navigation kind and stack.

## 2. How to build from a frame

1. Build the shell once, from the spec, as shared components:
   - `AppBar` with four tiers (hub, detail, focus, sheet) and the phone / large-screen sizes.
   - `TabRow` (one style), `Chips`, `CalendarStrip`, `BrowserRow`.
   - `BottomNav` (phone; app and browser kinds), `Omnibox`, `Rail` (80 and 240), `CaptureButton`.
   - `Sheet` (phone bottom sheet with grabber; dialog on tablet and desktop) and `FullHeightSheet`.
   - `Mark` and `Lockup`.
2. For each screen, read the frame's `<html>` attributes and `header.v12-appbar` to choose the
   tier, title, parent line and actions; read `nav.v12-nav` / `nav.v12-rail` for the current hub.
3. Build the page body from `.v12-viewport`. Ignore everything marked `data-v12-retired`,
   `data-v12-hidden` or `data-v12-art="removed|blanked"`: that is old chrome or old decoration
   kept only for traceability.
4. Artwork: only `img.v12-art` inside `[data-v12-art="slot"]`, at its size class (hero 240,
   empty 180, accent 108), behind the Show artwork setting.

## 3. Rules that must not drift

- One bar per screen, at the top, before any picture (the picture-header fix).
- One mark per screen: hub bar on phone, rail on tablet and desktop. No mark in content.
- Bottom navigation order Today, Study, Calendar, Life, Progress; exactly one current item.
- Detail bars: Back, title, parent line, at most two actions, never Inbox.
- Focus bars: Close, centred title and step line, at most one action.
- One tab row per screen, with exactly one current tab; filters below it are chips. A row with
  nothing current is not shown. A tab row that opens a page sits directly under the bar.
- Money: sections and the views inside them show the Money bar and the section tab row; pages below
  Money (accounts, entries, plans, receipts, settings) are detail screens with their own title,
  parent Money and no tab row. Same on every device.
- Calendar Schedule views share one control strip.
- Sheets and dialogs: one scrim per screen (the v12 scrim, under the sheet); the sheet is the top layer,
  above the bars and the navigation. On desktop the Lemma bar is a dialog over the current hub.
- Browser web views: focus bar (Close, page title and domain, Site information) and the browser
  toolbar in the navigation band.
- Chrome icons only from the v12 set, 22 px; targets 44; chrome text 12 px or more.
- Day and night have the same structure.

## 4. Suggested order of work

1. Tokens, fonts and icons (spec sections 1 to 4).
2. Mark, app bar tiers and sheet head (5, 6, 9); verify against `today-after`, `money-overview`,
   `review-done`, `settings-appearance`, `capture-task`, `tutor-checkpoint` frames.
3. Bottom navigation, Capture, rail, browser band (8); verify against `native-find`, `native-history`,
   `atlas-list` on all three devices.
4. Tab row, chips, calendar strip (7); verify against `cal10-01` to `cal10-07`, `paths`, `life-mail`.
5. Screens by section, using `v12-coverage.csv` as the checklist.
6. Artwork placements and the Show artwork setting (10).
7. Run the same checks as `v12-consistency-audit.md` on the built app (the audit script in
   `tools/v12_audit.js` runs in any browser page that uses the v12 class names).

## 5. Rebuilding the frames (tools in the package)

The frames are generated, not hand-edited. To change the shell for every frame, change the
generator and run it again; never patch single frame files. Paths below: `<src>` is the `v12/source`
folder of the `assets-v12` branch, `<data>` holds the map, jobs and reports, `<frames>` is the output
`frames/` folder. Run the commands from `tools/`; run Python with `-I`.

| Step | Command | Output |
|---|---|---|
| Copy the v9.4 and calendar v10 styles and `v12.css` | `python3 -I prep_styles.py <src> <frames>/styles v12.css` | `frames/styles/` |
| Map every v9.4 frame and calendar v10 pick to a tier, title, actions, navigation, sheet and art | `python3 -I v12_map.py <src> <data>` (reads `<data>/../dl/cal-picks.txt` and `<data>/oldheaders.json`) | `<data>/map.json` |
| Build one job per frame and mode (chrome from `v12_chrome.py`, icons from `v12_icons.py`); copies the scenes | `python3 -I build_jobs.py <src> <data> <frames> [id filter...]` | `<data>/jobs-transform.json`, `frames/assets/art/` |
| Run the transform in Chromium | `node transform.mjs <data>/jobs-transform.json v12_transform.js <report.jsonl> <frames>/styles` | `frames/day`, `frames/night`, the generator report |
| Audit every output frame | `python3 -I audit_jobs.py <data>/jobs-transform.json <audit-jobs.json> [id filter...]`, then `node evalrun.mjs <audit-jobs.json> v12_audit.js <audit.jsonl>` | per-frame check results |
| Write the audit report | `python3 -I audit_report.py <audit.jsonl> <report.jsonl>[,<report.jsonl>...] v12-consistency-audit.md v12-consistency-audit.csv [v12-fixes.md]` | the audit report and CSV |
| Write the coverage sheet and the frame index | `python3 -I coverage.py <data> <frames> v12-coverage.csv`, `python3 -I index_page.py <data> <frames>` | `v12-coverage.csv`, `frames/index.html` |
| Render PNGs | `python3 -I mkjobs_render.py <frames> <png> <render-jobs.json> 1 [id filter...]`, `node render.mjs <render-jobs.json>`, `python3 -I quantize.py <png>` | `<png>/day`, `<png>/night` |
| Boards and contact sheets | `python3 -I keys_manifest.py <png> <v9.4 png> keys.json`, `python3 -I keys.py keys.json <previews>`, `python3 -I contact.py <data>/map.json <png> <previews>` | `previews/` |
| Pack | `python3 -I pack.py <stage> v12 <out> v12-full` (parts of at most 7 MB, each a complete archive) | `v12-full-part-NN-of-NN.tar.xz` |

The Node scripts expect `playwright-core` and `@sparticuz/chromium` under `/tmp/work/tools/node_modules`
(change the `createRequire` path to use another location). Source frames come from the
`assets-v12` branch (`v12/source/v9.4/frames`, `v12/source/calendar-v10`), commit 3c3eb76.
`artscan.py` lists elements marked as decoration that hold text (a quick check after changing the art rules).

## 6. Known limits of the mockups

- Page content is the v9.4 content inside the v12 shell; v9.4 page typography (some 10 to 11 px
  meta text) is reported in the audit as an observation, not changed.
- Frames are static: menus, sheets and states are separate frames, not interactions (transitions are
  switched off in `v12.css`).
- The tablet browser keeps the browser's own library sidebar inside the page (v11 rule: the browser
  keeps its own toolbar); the app rail sits to its left.
