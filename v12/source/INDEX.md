# Lemma v12 source: index

Branch `assets-v12`, folder `v12/source/`. Prepared by Control on 11 December 2026 for the v12 redesign: the v9.4 screens in v9.4's own organisation, the calendar v10 recommended route, the full artwork collection, and the v11 plan and screens for reference. Paths below are relative to `v12/source/`.

Sources, downloaded in full from the Owner's Drive links: `lemma-v9.4-complete-2026-12-10.zip` (100.5 MB), `lemma-artwork-1000.zip` (23.0 MB), `lemma-calendar-v10-complete-2026-12-10.zip` (51.9 MB). v11: lemma-control `assets-v11` (`v11/`) and `main` (`plan/v11/`, `specs/V11-*.md`). Added from the same Drive folder: `lemma-expansion-2000.zip` (21.0 MB; 1,000 more scenes and 1,000 icons). Sample data only: no real accounts or people.

## Folders

| Path | What it holds |
| --- | --- |
| `v12-coverage-checklist.csv` | One row per v9.4 screen family (343 rows), with empty v12 columns to fill in. The check of the v12 Drive folder uses it. |
| `index.json` | This index as data: sections, families, frames, renders, calendar concepts and variants, artwork. |
| `v9.4/frames/day/`, `v9.4/frames/night/` | All 943 v9.4 device frames as standalone HTML, both appearances (1886 files). They share `v9.4/frames/styles/` (fonts are embedded). |
| `v9.4/frames/index.html` | The v9.4 frame atlas, grouped by section: the organisation scheme. |
| `v9.4/organisation.json` | Sections in atlas order, each with its families, their frames, renders and kind. |
| `v9.4/renders/<section>/` | 1282 renders: every frame in day (phone at 2x, 780 × 1688; tablet 1180 × 820 and web 1280 × 800 at 1x) and every phone frame at night. WebP; phone renders are lossless. |
| `v9.4/sheets/` | Contact sheets, phone, day: 12 families a sheet, by section. |
| `v9.4/lemma-design-review-v9.4.html` | The complete interactive v9.4 deck (23.9 MB, one file). |
| `v9.4/assets/` | v9.4's 102 editable SVG assets (inherited v9.2 and v9.3). |
| `v9.4/design/`, `v9.4/verification/` | v9.4's design notes (inputs, calendar restoration, layout) and its reports, including the per-frame space ledger `verification/layout_space.csv`. |
| `v9.4/narration/`, `v9.4/references/`, `v9.4/source-v9.4/` | Mindfulness narration audio and scripts, the two Android captures, the v9.4 build modules (without the two 23 MB frozen inputs, which stay in the Drive zip). |
| `calendar-v10/` | The calendar v10 package: `RECOMMENDED-ROUTE.md`, `CONCEPTS.json` (40 concepts × 5 variants), all 1,200 variant pages, all 1,200 thumbnails, research, artwork, verification and the interactive deck (24.7 MB). |
| `calendar-v10/recommended/` | Renders of the 40 recommended picks (phone day and night at 2x, tablet and web day) and four contact sheets. |
| `artwork/` | The artwork collection: all 1,000 SVGs in 40 collections (`artwork/artwork/<collection>/`), `manifest.json` with alt text, `screen-coverage.json` (suggested art for each of the 343 v9.4 families), the gallery, the atlas PDF and the docs. |
| `expansion-2000/` | The artwork expansion: 1,000 more scenes (L1001 to L2000) and 1,000 compact icons (I0001 to I1000) in `scenes/<collection>/` and `icons/<collection>/`, with screen pairings (`START-HERE.md`, `placement-picks.json`), manifests, the gallery, the atlas PDF and QA. |
| `icons/` | A guide to the 1,000 icons (from `lemma-icons-1000.zip`, the same files as `expansion-2000/icons/`): contact sheets of every icon on the day and night page, which collections suit which section (`icons-by-section.csv`), and how to use them. |
| `v11/` | v11 for reference: `plan/` (plan, result summary, Control notes), `screens/` (16 PNGs), `lemma-mark.svg`, `specs/` (V11-01 to V11-09). |

**Open a frame:** open it straight from disk in a browser, or serve the folder (for example `npx serve v12/source`, then `/v9.4/frames/day/money-overview-phone.html` or the atlas `/v9.4/frames/index.html`). Keep each `frames/` folder whole: pages load `../styles/` (and calendar pages `../scripts/calendar.js`). A frame's render has the same name: `v9.4/frames/day/<frame>.html` ↔ `v9.4/renders/<section>/<frame>-day.webp`.

**Fetch only part of the branch:**

```sh
git clone --filter=blob:none --no-checkout --single-branch -b assets-v12 https://github.com/Mymayankyadav/lemma-control lc-v12
cd lc-v12 && git sparse-checkout set v12/source/v9.4/renders v12/source/v9.4/sheets v12/source/calendar-v10/recommended v12/source/v11 && git checkout
```

## Counts

| Item | Count |
| --- | ---: |
| v9.4 sections | 16 |
| v9.4 screen families | 343 (252 screen, 57 state, 25 sample, 9 kit) |
| v9.4 device frames | 943 (phone 339, tablet 302, web 302) × day and night |
| v9.4 renders | 1282 |
| Calendar v10 concepts, variants, pages | 40, 200, 1,200 |
| Artwork SVGs, collections | 1000, 40 |
| Expansion scenes, icons, collections | 1,000, 1,000, 80 |
| v11 screens | 16 |

## Coverage checklist for v12

Every v9.4 screen family is in scope for v12. `kind` only orders the work:

- **screen**: a page or surface of its own. Phone, plus tablet and web where v9.4 has them, day and night.
- **state**: the same page in another state (empty, loading, error, the result of an action, running or paused).
- **sample**: the same layout with other sample content (another book, mail, provider or fixture).
- **kit**: component sheets (Components, Component kit).

The v12 Drive folder is checked against `v12-coverage-checklist.csv`: a family counts as covered when v12 has a mockup of it (or names, in the last column, the v12 screen that covers it).

## Where each area is

| Area | v9.4 sections and families |
| --- | --- |
| Money | [Money](#04-money-money) (67 families); also `life-money` in Life and `v9-s02-money-answer` in Lemma bar |
| Browser | [Browser](#08-browser-browser) (65); [Companion](#14-companion-companion), [Mini browser](#15-mini-browser-mini-browser), [Lemma bar](#16-lemma-bar-lemma-bar); `life-web`, `life-web-collection` in Life |
| Today | [Today](#01-today-today) (22, with Calendar's main views and Capture) |
| Study | [Study](#02-study-study) (42) |
| Calendar | [Calendar](#calendar) below: v9.4 families in Today and Study, the v10 route, v11 C1 to C5 |
| Life | [Life](#06-life-life) (25) |
| Reader | [Reader](#05-reader-reader) (29) |
| Companion | [Companion](#14-companion-companion) (15) |
| Settings | [Settings and Appearance](#11-settings-and-appearance-settings-and-appearance) (23), [Security](#09-security-security) (7), [Connections](#10-connections-connections) (6) |
| The rest | [Analytics](#03-analytics-analytics) (12), [Mindfulness](#07-mindfulness-mindfulness) (8), [Components](#12-components-components) (8), [New suggested features](#13-new-suggested-features-new-suggested-features) (2), [Mini browser](#15-mini-browser-mini-browser) (7), [Lemma bar](#16-lemma-bar-lemma-bar) (5) |

## v9.4 screens by section

In the order of the v9.4 atlas (`v9.4/frames/index.html`). Each row is one screen family. Links open the day renders; `night` is the phone at night. The HTML frame for a render has the same name in `v9.4/frames/day/` or `v9.4/frames/night/`. Art: suggested artwork IDs from `artwork/screen-coverage.json`.

| # | Section | Families | Screen / state / sample / kit | Frames | Sheets |
| --- | --- | ---: | --- | ---: | --- |
| 01 | [Today](#01-today-today) | 22 | 17 / 5 / 0 / 0 | 62 | [1](v9.4/sheets/01-today-phone-day-1.jpg), [2](v9.4/sheets/01-today-phone-day-2.jpg) |
| 02 | [Study](#02-study-study) | 42 | 35 / 7 / 0 / 0 | 126 | [1](v9.4/sheets/02-study-phone-day-1.jpg), [2](v9.4/sheets/02-study-phone-day-2.jpg), [3](v9.4/sheets/02-study-phone-day-3.jpg), [4](v9.4/sheets/02-study-phone-day-4.jpg) |
| 03 | [Analytics](#03-analytics-analytics) | 12 | 12 / 0 / 0 / 0 | 36 | [1](v9.4/sheets/03-analytics-phone-day.jpg) |
| 04 | [Money](#04-money-money) | 67 | 50 / 13 / 4 / 0 | 201 | [1](v9.4/sheets/04-money-phone-day-1.jpg), [2](v9.4/sheets/04-money-phone-day-2.jpg), [3](v9.4/sheets/04-money-phone-day-3.jpg), [4](v9.4/sheets/04-money-phone-day-4.jpg), [5](v9.4/sheets/04-money-phone-day-5.jpg), [6](v9.4/sheets/04-money-phone-day-6.jpg) |
| 05 | [Reader](#05-reader-reader) | 29 | 15 / 5 / 9 / 0 | 87 | [1](v9.4/sheets/05-reader-phone-day-1.jpg), [2](v9.4/sheets/05-reader-phone-day-2.jpg), [3](v9.4/sheets/05-reader-phone-day-3.jpg) |
| 06 | [Life](#06-life-life) | 25 | 16 / 7 / 2 / 0 | 55 | [1](v9.4/sheets/06-life-phone-day-1.jpg), [2](v9.4/sheets/06-life-phone-day-2.jpg), [3](v9.4/sheets/06-life-phone-day-3.jpg) |
| 07 | [Mindfulness](#07-mindfulness-mindfulness) | 8 | 7 / 1 / 0 / 0 | 24 | [1](v9.4/sheets/07-mindfulness-phone-day.jpg) |
| 08 | [Browser](#08-browser-browser) | 65 | 46 / 13 / 6 / 0 | 180 | [1](v9.4/sheets/08-browser-phone-day-1.jpg), [2](v9.4/sheets/08-browser-phone-day-2.jpg), [3](v9.4/sheets/08-browser-phone-day-3.jpg), [4](v9.4/sheets/08-browser-phone-day-4.jpg), [5](v9.4/sheets/08-browser-phone-day-5.jpg), [6](v9.4/sheets/08-browser-phone-day-6.jpg) |
| 09 | [Security](#09-security-security) | 7 | 3 / 2 / 2 / 0 | 21 | [1](v9.4/sheets/09-security-phone-day.jpg) |
| 10 | [Connections](#10-connections-connections) | 6 | 5 / 1 / 0 / 0 | 18 | [1](v9.4/sheets/10-connections-phone-day.jpg) |
| 11 | [Settings and Appearance](#11-settings-and-appearance-settings-and-appearance) | 23 | 19 / 1 / 2 / 1 | 69 | [1](v9.4/sheets/11-settings-and-appearance-phone-day-1.jpg), [2](v9.4/sheets/11-settings-and-appearance-phone-day-2.jpg) |
| 12 | [Components](#12-components-components) | 8 | 0 / 0 / 0 / 8 | 24 | [1](v9.4/sheets/12-components-phone-day.jpg) |
| 13 | [New suggested features](#13-new-suggested-features-new-suggested-features) | 2 | 2 / 0 / 0 / 0 | 6 | [1](v9.4/sheets/13-new-suggested-features-phone-day.jpg) |
| 14 | [Companion](#14-companion-companion) | 15 | 13 / 2 / 0 / 0 | 21 | [1](v9.4/sheets/14-companion-phone-day-1.jpg), [2](v9.4/sheets/14-companion-phone-day-2.jpg) |
| 15 | [Mini browser](#15-mini-browser-mini-browser) | 7 | 7 / 0 / 0 / 0 | 7 | [1](v9.4/sheets/15-mini-browser-phone-day.jpg) |
| 16 | [Lemma bar](#16-lemma-bar-lemma-bar) | 5 | 5 / 0 / 0 / 0 | 6 | [1](v9.4/sheets/16-lemma-bar-phone-day.jpg) |

### 01-today Today

22 families. Renders: `v9.4/renders/01-today/`. Sheets: [01-today-phone-day-1.jpg](v9.4/sheets/01-today-phone-day-1.jpg), [01-today-phone-day-2.jpg](v9.4/sheets/01-today-phone-day-2.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `today-after` | Today · Overview | screen | [phone](v9.4/renders/01-today/today-after-phone-day.webp) · [tablet](v9.4/renders/01-today/today-after-ipad-day.webp) · [web](v9.4/renders/01-today/today-after-web-day.webp) · [night](v9.4/renders/01-today/today-after-phone-night.webp) | L0301 L0321 |
| `calendar` | Calendar | screen | [phone](v9.4/renders/01-today/calendar-phone-day.webp) · [tablet](v9.4/renders/01-today/calendar-ipad-day.webp) · [web](v9.4/renders/01-today/calendar-web-day.webp) · [night](v9.4/renders/01-today/calendar-phone-night.webp) | L0326 L0337 |
| `tasks` | Tasks | screen | [phone](v9.4/renders/01-today/tasks-phone-day.webp) · [tablet](v9.4/renders/01-today/tasks-ipad-day.webp) · [web](v9.4/renders/01-today/tasks-web-day.webp) · [night](v9.4/renders/01-today/tasks-phone-night.webp) | L0360 L0371 |
| `close-day` | Close the day | screen | [phone](v9.4/renders/01-today/close-day-phone-day.webp) · [tablet](v9.4/renders/01-today/close-day-ipad-day.webp) · [web](v9.4/renders/01-today/close-day-web-day.webp) · [night](v9.4/renders/01-today/close-day-phone-night.webp) | L0308 L0325 |
| `today-first-use` | Today · first use | state | [phone](v9.4/renders/01-today/today-first-use-phone-day.webp) · [tablet](v9.4/renders/01-today/today-first-use-ipad-day.webp) · [web](v9.4/renders/01-today/today-first-use-web-day.webp) · [night](v9.4/renders/01-today/today-first-use-phone-night.webp) | L0305 L0313 |
| `today-capture` | Capture menu | screen | [phone](v9.4/renders/01-today/today-capture-phone-day.webp) · [tablet](v9.4/renders/01-today/today-capture-ipad-day.webp) · [web](v9.4/renders/01-today/today-capture-web-day.webp) · [night](v9.4/renders/01-today/today-capture-phone-night.webp) | L0375 L0365 |
| `calendar-week` | Calendar · Week | screen | [phone](v9.4/renders/01-today/calendar-week-phone-day.webp) · [tablet](v9.4/renders/01-today/calendar-week-ipad-day.webp) · [web](v9.4/renders/01-today/calendar-week-web-day.webp) · [night](v9.4/renders/01-today/calendar-week-phone-night.webp) | L0326 L0328 L0335 |
| `calendar-month` | Calendar · Month | screen | [phone](v9.4/renders/01-today/calendar-month-phone-day.webp) · [tablet](v9.4/renders/01-today/calendar-month-ipad-day.webp) · [web](v9.4/renders/01-today/calendar-month-web-day.webp) · [night](v9.4/renders/01-today/calendar-month-phone-night.webp) | L0330 L0342 |
| `calendar-agenda` | Calendar · Agenda | screen | [phone](v9.4/renders/01-today/calendar-agenda-phone-day.webp) · [tablet](v9.4/renders/01-today/calendar-agenda-ipad-day.webp) · [web](v9.4/renders/01-today/calendar-agenda-web-day.webp) · [night](v9.4/renders/01-today/calendar-agenda-phone-night.webp) | L0329 L0349 |
| `today-morning-brief` | Morning brief | screen | [phone](v9.4/renders/01-today/today-morning-brief-phone-day.webp) · [tablet](v9.4/renders/01-today/today-morning-brief-ipad-day.webp) · [web](v9.4/renders/01-today/today-morning-brief-web-day.webp) · [night](v9.4/renders/01-today/today-morning-brief-phone-night.webp) | L0301 L0302 |
| `capture-task` | Capture · Task | screen | [phone](v9.4/renders/01-today/capture-task-phone-day.webp) · [tablet](v9.4/renders/01-today/capture-task-ipad-day.webp) · [web](v9.4/renders/01-today/capture-task-web-day.webp) · [night](v9.4/renders/01-today/capture-task-phone-night.webp) | L0354 L0372 |
| `capture-block` | Capture · Time block | screen | [phone](v9.4/renders/01-today/capture-block-phone-day.webp) · [tablet](v9.4/renders/01-today/capture-block-ipad-day.webp) · [web](v9.4/renders/01-today/capture-block-web-day.webp) · [night](v9.4/renders/01-today/capture-block-phone-night.webp) | L0362 L0373 |
| `capture-card` | Capture · Card | screen | [phone](v9.4/renders/01-today/capture-card-phone-day.webp) · [tablet](v9.4/renders/01-today/capture-card-ipad-day.webp) · [web](v9.4/renders/01-today/capture-card-web-day.webp) · [night](v9.4/renders/01-today/capture-card-phone-night.webp) | L0355 L0369 |
| `capture-thought` | Capture · Thought | screen | [phone](v9.4/renders/01-today/capture-thought-phone-day.webp) · [tablet](v9.4/renders/01-today/capture-thought-ipad-day.webp) · [web](v9.4/renders/01-today/capture-thought-web-day.webp) · [night](v9.4/renders/01-today/capture-thought-phone-night.webp) | L0351 L0357 |
| `today-empty` | Today · Empty | state | [phone](v9.4/renders/01-today/today-empty-phone-day.webp) · [tablet](v9.4/renders/01-today/today-empty-ipad-day.webp) · [web](v9.4/renders/01-today/today-empty-web-day.webp) · [night](v9.4/renders/01-today/today-empty-phone-night.webp) | L0305 L0320 |
| `today-connected` | Today · waiting for you | state | [phone](v9.4/renders/01-today/today-connected-phone-day.webp) · [night](v9.4/renders/01-today/today-connected-phone-night.webp) | L0314 L0324 |
| `today-loading` | Today · Loading | state | [phone](v9.4/renders/01-today/today-loading-phone-day.webp) · [tablet](v9.4/renders/01-today/today-loading-ipad-day.webp) · [web](v9.4/renders/01-today/today-loading-web-day.webp) · [night](v9.4/renders/01-today/today-loading-phone-night.webp) | L0309 |
| `today-error` | Today · Recovery | state | [phone](v9.4/renders/01-today/today-error-phone-day.webp) · [tablet](v9.4/renders/01-today/today-error-ipad-day.webp) · [web](v9.4/renders/01-today/today-error-web-day.webp) · [night](v9.4/renders/01-today/today-error-phone-night.webp) | L0321 L0325 |
| `calendar-block-delete` | Calendar · Delete time block | screen | [phone](v9.4/renders/01-today/calendar-block-delete-phone-day.webp) · [tablet](v9.4/renders/01-today/calendar-block-delete-ipad-day.webp) · [web](v9.4/renders/01-today/calendar-block-delete-web-day.webp) · [night](v9.4/renders/01-today/calendar-block-delete-phone-night.webp) | L0337 L0350 |
| `calendar-block-detail` | Calendar · Edit time block | screen | [phone](v9.4/renders/01-today/calendar-block-detail-phone-day.webp) · [tablet](v9.4/renders/01-today/calendar-block-detail-ipad-day.webp) · [web](v9.4/renders/01-today/calendar-block-detail-web-day.webp) · [night](v9.4/renders/01-today/calendar-block-detail-phone-night.webp) | L0341 L0344 |
| `calendar-block-new` | Calendar · New time block | screen | [phone](v9.4/renders/01-today/calendar-block-new-phone-day.webp) · [tablet](v9.4/renders/01-today/calendar-block-new-ipad-day.webp) · [web](v9.4/renders/01-today/calendar-block-new-web-day.webp) · [night](v9.4/renders/01-today/calendar-block-new-phone-night.webp) | L0334 L0339 |
| `v9-s06-today-bar` | Today · Needs you | screen | [phone](v9.4/renders/01-today/v9-s06-today-bar-phone-day.webp) · [night](v9.4/renders/01-today/v9-s06-today-bar-phone-night.webp) | L0314 L0321 |

### 02-study Study

42 families. Renders: `v9.4/renders/02-study/`. Sheets: [02-study-phone-day-1.jpg](v9.4/sheets/02-study-phone-day-1.jpg), [02-study-phone-day-2.jpg](v9.4/sheets/02-study-phone-day-2.jpg), [02-study-phone-day-3.jpg](v9.4/sheets/02-study-phone-day-3.jpg), [02-study-phone-day-4.jpg](v9.4/sheets/02-study-phone-day-4.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `navigation-after` | Study workspace | screen | [phone](v9.4/renders/02-study/navigation-after-phone-day.webp) · [tablet](v9.4/renders/02-study/navigation-after-ipad-day.webp) · [web](v9.4/renders/02-study/navigation-after-web-day.webp) · [night](v9.4/renders/02-study/navigation-after-phone-night.webp) | L0001 L0008 L0101 |
| `review` | Review | screen | [phone](v9.4/renders/02-study/review-phone-day.webp) · [tablet](v9.4/renders/02-study/review-ipad-day.webp) · [web](v9.4/renders/02-study/review-web-day.webp) · [night](v9.4/renders/02-study/review-phone-night.webp) | L0008 L0103 L0121 |
| `paths` | Paths | screen | [phone](v9.4/renders/02-study/paths-phone-day.webp) · [tablet](v9.4/renders/02-study/paths-ipad-day.webp) · [web](v9.4/renders/02-study/paths-web-day.webp) · [night](v9.4/renders/02-study/paths-phone-night.webp) | L0026 L0031 L0049 |
| `inbox` | Inbox | screen | [phone](v9.4/renders/02-study/inbox-phone-day.webp) · [tablet](v9.4/renders/02-study/inbox-ipad-day.webp) · [web](v9.4/renders/02-study/inbox-web-day.webp) · [night](v9.4/renders/02-study/inbox-phone-night.webp) | L0009 L0092 L0232 |
| `path-new` | New path | screen | [phone](v9.4/renders/02-study/path-new-phone-day.webp) · [tablet](v9.4/renders/02-study/path-new-ipad-day.webp) · [web](v9.4/renders/02-study/path-new-web-day.webp) · [night](v9.4/renders/02-study/path-new-phone-night.webp) | L0026 L0034 L0040 |
| `path` | Path | screen | [phone](v9.4/renders/02-study/path-phone-day.webp) · [tablet](v9.4/renders/02-study/path-ipad-day.webp) · [web](v9.4/renders/02-study/path-web-day.webp) · [night](v9.4/renders/02-study/path-phone-night.webp) | L0023 L0037 L0231 |
| `checkpoint` | Checkpoint | screen | [phone](v9.4/renders/02-study/checkpoint-phone-day.webp) · [tablet](v9.4/renders/02-study/checkpoint-ipad-day.webp) · [web](v9.4/renders/02-study/checkpoint-web-day.webp) · [night](v9.4/renders/02-study/checkpoint-phone-night.webp) | L0182 L0231 L0232 |
| `session` | Session record | screen | [phone](v9.4/renders/02-study/session-phone-day.webp) · [tablet](v9.4/renders/02-study/session-ipad-day.webp) · [web](v9.4/renders/02-study/session-web-day.webp) · [night](v9.4/renders/02-study/session-phone-night.webp) | L0024 L0175 L0198 |
| `proposal` | Plan proposal | screen | [phone](v9.4/renders/02-study/proposal-phone-day.webp) · [tablet](v9.4/renders/02-study/proposal-ipad-day.webp) · [web](v9.4/renders/02-study/proposal-web-day.webp) · [night](v9.4/renders/02-study/proposal-phone-night.webp) | L0033 L0037 L0231 |
| `review-run` | Review round | screen | [phone](v9.4/renders/02-study/review-run-phone-day.webp) · [tablet](v9.4/renders/02-study/review-run-ipad-day.webp) · [web](v9.4/renders/02-study/review-run-web-day.webp) · [night](v9.4/renders/02-study/review-run-phone-night.webp) | L0118 L0123 |
| `review-done` | Review complete | state | [phone](v9.4/renders/02-study/review-done-phone-day.webp) · [tablet](v9.4/renders/02-study/review-done-ipad-day.webp) · [web](v9.4/renders/02-study/review-done-web-day.webp) · [night](v9.4/renders/02-study/review-done-phone-night.webp) | L0123 L0124 |
| `cards` | Cards | screen | [phone](v9.4/renders/02-study/cards-phone-day.webp) · [tablet](v9.4/renders/02-study/cards-ipad-day.webp) · [web](v9.4/renders/02-study/cards-web-day.webp) · [night](v9.4/renders/02-study/cards-phone-night.webp) | L0101 L0111 L0259 |
| `card` | Card | screen | [phone](v9.4/renders/02-study/card-phone-day.webp) · [tablet](v9.4/renders/02-study/card-ipad-day.webp) · [web](v9.4/renders/02-study/card-web-day.webp) · [night](v9.4/renders/02-study/card-phone-night.webp) | L0102 L0278 |
| `atlas` | Atlas | screen | [phone](v9.4/renders/02-study/atlas-phone-day.webp) · [tablet](v9.4/renders/02-study/atlas-ipad-day.webp) · [web](v9.4/renders/02-study/atlas-web-day.webp) · [night](v9.4/renders/02-study/atlas-phone-night.webp) | L0013 L0235 L0254 |
| `week` | Week | screen | [phone](v9.4/renders/02-study/week-phone-day.webp) · [tablet](v9.4/renders/02-study/week-ipad-day.webp) · [web](v9.4/renders/02-study/week-web-day.webp) · [night](v9.4/renders/02-study/week-phone-night.webp) | L0007 L0012 |
| `time-log` | Time log | screen | [phone](v9.4/renders/02-study/time-log-phone-day.webp) · [tablet](v9.4/renders/02-study/time-log-ipad-day.webp) · [web](v9.4/renders/02-study/time-log-web-day.webp) · [night](v9.4/renders/02-study/time-log-phone-night.webp) | L0012 L0024 |
| `practice` | Practice | screen | [phone](v9.4/renders/02-study/practice-phone-day.webp) · [tablet](v9.4/renders/02-study/practice-ipad-day.webp) · [web](v9.4/renders/02-study/practice-web-day.webp) · [night](v9.4/renders/02-study/practice-phone-night.webp) | L0252 L0255 L0259 |
| `tutor-checkpoint` | Checkpoint tutor | screen | [phone](v9.4/renders/02-study/tutor-checkpoint-phone-day.webp) · [tablet](v9.4/renders/02-study/tutor-checkpoint-ipad-day.webp) · [web](v9.4/renders/02-study/tutor-checkpoint-web-day.webp) · [night](v9.4/renders/02-study/tutor-checkpoint-phone-night.webp) | L0151 L0155 L0232 |
| `focus` | Focus | screen | [phone](v9.4/renders/02-study/focus-phone-day.webp) · [tablet](v9.4/renders/02-study/focus-ipad-day.webp) · [web](v9.4/renders/02-study/focus-web-day.webp) · [night](v9.4/renders/02-study/focus-phone-night.webp) | L0001 L0014 |
| `welcome` | Welcome | screen | [phone](v9.4/renders/02-study/welcome-phone-day.webp) · [tablet](v9.4/renders/02-study/welcome-ipad-day.webp) · [web](v9.4/renders/02-study/welcome-web-day.webp) · [night](v9.4/renders/02-study/welcome-phone-night.webp) | L0151 L0153 L0025 |
| `pad` | Offline Pad | screen | [phone](v9.4/renders/02-study/pad-phone-day.webp) · [tablet](v9.4/renders/02-study/pad-ipad-day.webp) · [web](v9.4/renders/02-study/pad-web-day.webp) · [night](v9.4/renders/02-study/pad-phone-night.webp) | L0005 L0021 L0158 |
| `focus-running` | Focus · running | state | [phone](v9.4/renders/02-study/focus-running-phone-day.webp) · [tablet](v9.4/renders/02-study/focus-running-ipad-day.webp) · [web](v9.4/renders/02-study/focus-running-web-day.webp) · [night](v9.4/renders/02-study/focus-running-phone-night.webp) | L0008 L0012 |
| `review-round` | Review · active round | screen | [phone](v9.4/renders/02-study/review-round-phone-day.webp) · [tablet](v9.4/renders/02-study/review-round-ipad-day.webp) · [web](v9.4/renders/02-study/review-round-web-day.webp) · [night](v9.4/renders/02-study/review-round-phone-night.webp) | L0105 L0109 L0278 |
| `review-round-complete` | Review · completed round | state | [phone](v9.4/renders/02-study/review-round-complete-phone-day.webp) · [tablet](v9.4/renders/02-study/review-round-complete-ipad-day.webp) · [web](v9.4/renders/02-study/review-round-complete-web-day.webp) · [night](v9.4/renders/02-study/review-round-complete-phone-night.webp) | L0122 L0124 |
| `proposal-compare` | Compare whole plan | screen | [phone](v9.4/renders/02-study/proposal-compare-phone-day.webp) · [tablet](v9.4/renders/02-study/proposal-compare-ipad-day.webp) · [web](v9.4/renders/02-study/proposal-compare-web-day.webp) · [night](v9.4/renders/02-study/proposal-compare-phone-night.webp) | L0018 L0033 L0089 |
| `calendar-planner` | Calendar · Planner | screen | [phone](v9.4/renders/02-study/calendar-planner-phone-day.webp) · [tablet](v9.4/renders/02-study/calendar-planner-ipad-day.webp) · [web](v9.4/renders/02-study/calendar-planner-web-day.webp) · [night](v9.4/renders/02-study/calendar-planner-phone-night.webp) | L0007 L0184 |
| `atlas-list` | Atlas · list | screen | [phone](v9.4/renders/02-study/atlas-list-phone-day.webp) · [tablet](v9.4/renders/02-study/atlas-list-ipad-day.webp) · [web](v9.4/renders/02-study/atlas-list-web-day.webp) · [night](v9.4/renders/02-study/atlas-list-phone-night.webp) | L0013 L0235 L0282 |
| `path-sessions` | Path · Sessions | screen | [phone](v9.4/renders/02-study/path-sessions-phone-day.webp) · [tablet](v9.4/renders/02-study/path-sessions-ipad-day.webp) · [web](v9.4/renders/02-study/path-sessions-web-day.webp) · [night](v9.4/renders/02-study/path-sessions-phone-night.webp) | L0024 L0092 L0175 |
| `path-sources` | Path · Sources | screen | [phone](v9.4/renders/02-study/path-sources-phone-day.webp) · [tablet](v9.4/renders/02-study/path-sources-ipad-day.webp) · [web](v9.4/renders/02-study/path-sources-web-day.webp) · [night](v9.4/renders/02-study/path-sources-phone-night.webp) | L0011 L0016 L0186 |
| `path-cards` | Path · Cards | screen | [phone](v9.4/renders/02-study/path-cards-phone-day.webp) · [tablet](v9.4/renders/02-study/path-cards-ipad-day.webp) · [web](v9.4/renders/02-study/path-cards-web-day.webp) · [night](v9.4/renders/02-study/path-cards-phone-night.webp) | L0106 L0111 L0121 |
| `path-exam` | Path · Exam | screen | [phone](v9.4/renders/02-study/path-exam-phone-day.webp) · [tablet](v9.4/renders/02-study/path-exam-ipad-day.webp) · [web](v9.4/renders/02-study/path-exam-web-day.webp) · [night](v9.4/renders/02-study/path-exam-phone-night.webp) | L0179 L0185 L0191 |
| `inbox-plans` | Inbox · Plans | screen | [phone](v9.4/renders/02-study/inbox-plans-phone-day.webp) · [tablet](v9.4/renders/02-study/inbox-plans-ipad-day.webp) · [web](v9.4/renders/02-study/inbox-plans-web-day.webp) · [night](v9.4/renders/02-study/inbox-plans-phone-night.webp) | L0009 L0033 L0231 |
| `progress-learning` | Progress · Learning | screen | [phone](v9.4/renders/02-study/progress-learning-phone-day.webp) · [tablet](v9.4/renders/02-study/progress-learning-ipad-day.webp) · [web](v9.4/renders/02-study/progress-learning-web-day.webp) · [night](v9.4/renders/02-study/progress-learning-phone-night.webp) | L0050 L0200 L0117 |
| `pad-library` | Pad · library | screen | [phone](v9.4/renders/02-study/pad-library-phone-day.webp) · [tablet](v9.4/renders/02-study/pad-library-ipad-day.webp) · [web](v9.4/renders/02-study/pad-library-web-day.webp) · [night](v9.4/renders/02-study/pad-library-phone-night.webp) | L0021 L0087 L0100 |
| `path-exam-countdown` | Exam sitting and prep ledger | screen | [phone](v9.4/renders/02-study/path-exam-countdown-phone-day.webp) · [tablet](v9.4/renders/02-study/path-exam-countdown-ipad-day.webp) · [web](v9.4/renders/02-study/path-exam-countdown-web-day.webp) · [night](v9.4/renders/02-study/path-exam-countdown-phone-night.webp) | L0177 L0179 L0180 |
| `path-exam-setup` | Prepare for an exam | screen | [phone](v9.4/renders/02-study/path-exam-setup-phone-day.webp) · [tablet](v9.4/renders/02-study/path-exam-setup-ipad-day.webp) · [web](v9.4/renders/02-study/path-exam-setup-web-day.webp) · [night](v9.4/renders/02-study/path-exam-setup-phone-night.webp) | L0176 L0178 L0184 |
| `today-exam-countdown` | Today · exam countdown | state | [phone](v9.4/renders/02-study/today-exam-countdown-phone-day.webp) · [tablet](v9.4/renders/02-study/today-exam-countdown-ipad-day.webp) · [web](v9.4/renders/02-study/today-exam-countdown-web-day.webp) · [night](v9.4/renders/02-study/today-exam-countdown-phone-night.webp) | L0177 L0188 L0193 |
| `tutor-exam` | Tutor · Exam prep | screen | [phone](v9.4/renders/02-study/tutor-exam-phone-day.webp) · [tablet](v9.4/renders/02-study/tutor-exam-ipad-day.webp) · [web](v9.4/renders/02-study/tutor-exam-web-day.webp) · [night](v9.4/renders/02-study/tutor-exam-phone-night.webp) | L0183 L0190 L0252 |
| `tutor-reading` | Tutor · Active checkpoint session | screen | [phone](v9.4/renders/02-study/tutor-reading-phone-day.webp) · [tablet](v9.4/renders/02-study/tutor-reading-ipad-day.webp) · [web](v9.4/renders/02-study/tutor-reading-web-day.webp) · [night](v9.4/renders/02-study/tutor-reading-phone-night.webp) | L0152 L0155 L0167 |
| `review-answer` | Review · Answer revealed | state | [phone](v9.4/renders/02-study/review-answer-phone-day.webp) · [tablet](v9.4/renders/02-study/review-answer-ipad-day.webp) · [web](v9.4/renders/02-study/review-answer-web-day.webp) · [night](v9.4/renders/02-study/review-answer-phone-night.webp) | L0102 L0110 L0278 |
| `review-scratch` | Review · Scratch paper open | state | [phone](v9.4/renders/02-study/review-scratch-phone-day.webp) · [tablet](v9.4/renders/02-study/review-scratch-ipad-day.webp) · [web](v9.4/renders/02-study/review-scratch-web-day.webp) · [night](v9.4/renders/02-study/review-scratch-phone-night.webp) | L0109 L0158 L0183 |
| `focus-paused` | Focus · Paused | state | [phone](v9.4/renders/02-study/focus-paused-phone-day.webp) · [tablet](v9.4/renders/02-study/focus-paused-ipad-day.webp) · [web](v9.4/renders/02-study/focus-paused-web-day.webp) · [night](v9.4/renders/02-study/focus-paused-phone-night.webp) | L0014 L0045 |

### 03-analytics Analytics

12 families. Renders: `v9.4/renders/03-analytics/`. Sheets: [03-analytics-phone-day.jpg](v9.4/sheets/03-analytics-phone-day.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `progress` | Analytics | screen | [phone](v9.4/renders/03-analytics/progress-phone-day.webp) · [tablet](v9.4/renders/03-analytics/progress-ipad-day.webp) · [web](v9.4/renders/03-analytics/progress-web-day.webp) · [night](v9.4/renders/03-analytics/progress-phone-night.webp) | L0401 L0404 L0405 |
| `v92-goals-overview` | Goals & habits | screen | [phone](v9.4/renders/03-analytics/v92-goals-overview-phone-day.webp) · [tablet](v9.4/renders/03-analytics/v92-goals-overview-ipad-day.webp) · [web](v9.4/renders/03-analytics/v92-goals-overview-web-day.webp) · [night](v9.4/renders/03-analytics/v92-goals-overview-phone-night.webp) | L0376 L0380 |
| `v92-goals-new` | Create a goal | screen | [phone](v9.4/renders/03-analytics/v92-goals-new-phone-day.webp) · [tablet](v9.4/renders/03-analytics/v92-goals-new-ipad-day.webp) · [web](v9.4/renders/03-analytics/v92-goals-new-web-day.webp) · [night](v9.4/renders/03-analytics/v92-goals-new-phone-night.webp) | L0384 L0388 |
| `v92-goals-detail` | Goal detail | screen | [phone](v9.4/renders/03-analytics/v92-goals-detail-phone-day.webp) · [tablet](v9.4/renders/03-analytics/v92-goals-detail-ipad-day.webp) · [web](v9.4/renders/03-analytics/v92-goals-detail-web-day.webp) · [night](v9.4/renders/03-analytics/v92-goals-detail-phone-night.webp) | L0379 L0389 |
| `v92-goals-edit` | Edit a goal | screen | [phone](v9.4/renders/03-analytics/v92-goals-edit-phone-day.webp) · [tablet](v9.4/renders/03-analytics/v92-goals-edit-ipad-day.webp) · [web](v9.4/renders/03-analytics/v92-goals-edit-web-day.webp) · [night](v9.4/renders/03-analytics/v92-goals-edit-phone-night.webp) | L0388 |
| `v92-goals-plan` | Practice plan | screen | [phone](v9.4/renders/03-analytics/v92-goals-plan-phone-day.webp) · [tablet](v9.4/renders/03-analytics/v92-goals-plan-ipad-day.webp) · [web](v9.4/renders/03-analytics/v92-goals-plan-web-day.webp) · [night](v9.4/renders/03-analytics/v92-goals-plan-phone-night.webp) | L0378 L0386 L0392 |
| `v92-goals-log` | Log practice | screen | [phone](v9.4/renders/03-analytics/v92-goals-log-phone-day.webp) · [tablet](v9.4/renders/03-analytics/v92-goals-log-ipad-day.webp) · [web](v9.4/renders/03-analytics/v92-goals-log-web-day.webp) · [night](v9.4/renders/03-analytics/v92-goals-log-phone-night.webp) | L0382 L0383 L0387 |
| `v92-goals-history` | Activity log | screen | [phone](v9.4/renders/03-analytics/v92-goals-history-phone-day.webp) · [tablet](v9.4/renders/03-analytics/v92-goals-history-ipad-day.webp) · [web](v9.4/renders/03-analytics/v92-goals-history-web-day.webp) · [night](v9.4/renders/03-analytics/v92-goals-history-phone-night.webp) | L0387 L0390 |
| `v92-goals-sources` | Tracking source | screen | [phone](v9.4/renders/03-analytics/v92-goals-sources-phone-day.webp) · [tablet](v9.4/renders/03-analytics/v92-goals-sources-ipad-day.webp) · [web](v9.4/renders/03-analytics/v92-goals-sources-web-day.webp) · [night](v9.4/renders/03-analytics/v92-goals-sources-phone-night.webp) | L0391 L0397 |
| `v92-goals-review` | Weekly reflection | screen | [phone](v9.4/renders/03-analytics/v92-goals-review-phone-day.webp) · [tablet](v9.4/renders/03-analytics/v92-goals-review-ipad-day.webp) · [web](v9.4/renders/03-analytics/v92-goals-review-web-day.webp) · [night](v9.4/renders/03-analytics/v92-goals-review-phone-night.webp) | L0395 L0400 |
| `v92-goals-milestones` | Milestones | screen | [phone](v9.4/renders/03-analytics/v92-goals-milestones-phone-day.webp) · [tablet](v9.4/renders/03-analytics/v92-goals-milestones-ipad-day.webp) · [web](v9.4/renders/03-analytics/v92-goals-milestones-web-day.webp) · [night](v9.4/renders/03-analytics/v92-goals-milestones-phone-night.webp) | L0379 L0398 L0399 |
| `v92-goals-manage` | Manage goal | screen | [phone](v9.4/renders/03-analytics/v92-goals-manage-phone-day.webp) · [tablet](v9.4/renders/03-analytics/v92-goals-manage-ipad-day.webp) · [web](v9.4/renders/03-analytics/v92-goals-manage-web-day.webp) · [night](v9.4/renders/03-analytics/v92-goals-manage-phone-night.webp) | L0397 L0400 |

### 04-money Money

67 families. Renders: `v9.4/renders/04-money/`. Sheets: [04-money-phone-day-1.jpg](v9.4/sheets/04-money-phone-day-1.jpg), [04-money-phone-day-2.jpg](v9.4/sheets/04-money-phone-day-2.jpg), [04-money-phone-day-3.jpg](v9.4/sheets/04-money-phone-day-3.jpg), [04-money-phone-day-4.jpg](v9.4/sheets/04-money-phone-day-4.jpg), [04-money-phone-day-5.jpg](v9.4/sheets/04-money-phone-day-5.jpg), [04-money-phone-day-6.jpg](v9.4/sheets/04-money-phone-day-6.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `money-overview` | Money | screen | [phone](v9.4/renders/04-money/money-overview-phone-day.webp) · [tablet](v9.4/renders/04-money/money-overview-ipad-day.webp) · [web](v9.4/renders/04-money/money-overview-web-day.webp) · [night](v9.4/renders/04-money/money-overview-phone-night.webp) | L0431 L0526 |
| `money-unavailable` | Money view unavailable | state | [phone](v9.4/renders/04-money/money-unavailable-phone-day.webp) · [tablet](v9.4/renders/04-money/money-unavailable-ipad-day.webp) · [web](v9.4/renders/04-money/money-unavailable-web-day.webp) · [night](v9.4/renders/04-money/money-unavailable-phone-night.webp) | L0449 |
| `money-ask` | Ask Lemma | screen | [phone](v9.4/renders/04-money/money-ask-phone-day.webp) · [tablet](v9.4/renders/04-money/money-ask-ipad-day.webp) · [web](v9.4/renders/04-money/money-ask-web-day.webp) · [night](v9.4/renders/04-money/money-ask-phone-night.webp) | L0528 L0543 |
| `money-accounts` | Accounts | screen | [phone](v9.4/renders/04-money/money-accounts-phone-day.webp) · [tablet](v9.4/renders/04-money/money-accounts-ipad-day.webp) · [web](v9.4/renders/04-money/money-accounts-web-day.webp) · [night](v9.4/renders/04-money/money-accounts-phone-night.webp) | L0426 L0450 |
| `money-account-new` | Add account | screen | [phone](v9.4/renders/04-money/money-account-new-phone-day.webp) · [tablet](v9.4/renders/04-money/money-account-new-ipad-day.webp) · [web](v9.4/renders/04-money/money-account-new-web-day.webp) · [night](v9.4/renders/04-money/money-account-new-phone-night.webp) | L0426 L0427 L0435 |
| `money-account` | Account | screen | [phone](v9.4/renders/04-money/money-account-phone-day.webp) · [tablet](v9.4/renders/04-money/money-account-ipad-day.webp) · [web](v9.4/renders/04-money/money-account-web-day.webp) · [night](v9.4/renders/04-money/money-account-phone-night.webp) | L0438 L0447 |
| `money-forecast` | Forecast | screen | [phone](v9.4/renders/04-money/money-forecast-phone-day.webp) · [tablet](v9.4/renders/04-money/money-forecast-ipad-day.webp) · [web](v9.4/renders/04-money/money-forecast-web-day.webp) · [night](v9.4/renders/04-money/money-forecast-phone-night.webp) | L0526 L0531 L0537 |
| `money-spend` | Spend | screen | [phone](v9.4/renders/04-money/money-spend-phone-day.webp) · [tablet](v9.4/renders/04-money/money-spend-ipad-day.webp) · [web](v9.4/renders/04-money/money-spend-web-day.webp) · [night](v9.4/renders/04-money/money-spend-phone-night.webp) | L0476 L0489 |
| `money-review` | Spend · To check | screen | [phone](v9.4/renders/04-money/money-review-phone-day.webp) · [tablet](v9.4/renders/04-money/money-review-ipad-day.webp) · [web](v9.4/renders/04-money/money-review-web-day.webp) · [night](v9.4/renders/04-money/money-review-phone-night.webp) | L0484 L0488 L0491 |
| `money-budgets` | Spend · Budgets | screen | [phone](v9.4/renders/04-money/money-budgets-phone-day.webp) · [tablet](v9.4/renders/04-money/money-budgets-ipad-day.webp) · [web](v9.4/renders/04-money/money-budgets-web-day.webp) · [night](v9.4/renders/04-money/money-budgets-phone-night.webp) | L0451 L0457 L0461 |
| `money-bills` | Spend · Bills | screen | [phone](v9.4/renders/04-money/money-bills-phone-day.webp) · [tablet](v9.4/renders/04-money/money-bills-ipad-day.webp) · [web](v9.4/renders/04-money/money-bills-web-day.webp) · [night](v9.4/renders/04-money/money-bills-phone-night.webp) | L0475 L0452 L0466 |
| `money-rules` | Money rules | screen | [phone](v9.4/renders/04-money/money-rules-phone-day.webp) · [tablet](v9.4/renders/04-money/money-rules-ipad-day.webp) · [web](v9.4/renders/04-money/money-rules-web-day.webp) · [night](v9.4/renders/04-money/money-rules-phone-night.webp) | L0458 L0537 |
| `money-log` | Log money | screen | [phone](v9.4/renders/04-money/money-log-phone-day.webp) · [tablet](v9.4/renders/04-money/money-log-ipad-day.webp) · [web](v9.4/renders/04-money/money-log-web-day.webp) · [night](v9.4/renders/04-money/money-log-phone-night.webp) | L0483 L0489 |
| `money-entry` | Entry | screen | [phone](v9.4/renders/04-money/money-entry-phone-day.webp) · [tablet](v9.4/renders/04-money/money-entry-ipad-day.webp) · [web](v9.4/renders/04-money/money-entry-web-day.webp) · [night](v9.4/renders/04-money/money-entry-phone-night.webp) | L0484 L0496 |
| `money-entry-replace` | Replace entry | screen | [phone](v9.4/renders/04-money/money-entry-replace-phone-day.webp) · [tablet](v9.4/renders/04-money/money-entry-replace-ipad-day.webp) · [web](v9.4/renders/04-money/money-entry-replace-web-day.webp) · [night](v9.4/renders/04-money/money-entry-replace-phone-night.webp) | L0487 L0499 |
| `money-settings` | Money settings | screen | [phone](v9.4/renders/04-money/money-settings-phone-day.webp) · [tablet](v9.4/renders/04-money/money-settings-ipad-day.webp) · [web](v9.4/renders/04-money/money-settings-web-day.webp) · [night](v9.4/renders/04-money/money-settings-phone-night.webp) | L0429 L0526 L0594 |
| `money-import` | Import | screen | [phone](v9.4/renders/04-money/money-import-phone-day.webp) · [tablet](v9.4/renders/04-money/money-import-ipad-day.webp) · [web](v9.4/renders/04-money/money-import-web-day.webp) · [night](v9.4/renders/04-money/money-import-phone-night.webp) | L0479 L0497 |
| `money-receipt` | Receipt | screen | [phone](v9.4/renders/04-money/money-receipt-phone-day.webp) · [tablet](v9.4/renders/04-money/money-receipt-ipad-day.webp) · [web](v9.4/renders/04-money/money-receipt-web-day.webp) · [night](v9.4/renders/04-money/money-receipt-phone-night.webp) | L0476 L0478 L0486 |
| `money-statement` | Statement proof | screen | [phone](v9.4/renders/04-money/money-statement-phone-day.webp) · [tablet](v9.4/renders/04-money/money-statement-ipad-day.webp) · [web](v9.4/renders/04-money/money-statement-web-day.webp) · [night](v9.4/renders/04-money/money-statement-phone-night.webp) | L0485 L0491 |
| `money-decisions` | Decisions | screen | [phone](v9.4/renders/04-money/money-decisions-phone-day.webp) · [tablet](v9.4/renders/04-money/money-decisions-ipad-day.webp) · [web](v9.4/renders/04-money/money-decisions-web-day.webp) · [night](v9.4/renders/04-money/money-decisions-phone-night.webp) | L0543 L0550 |
| `money-wishlist` | Decisions · Wishlist | screen | [phone](v9.4/renders/04-money/money-wishlist-phone-day.webp) · [tablet](v9.4/renders/04-money/money-wishlist-ipad-day.webp) · [web](v9.4/renders/04-money/money-wishlist-web-day.webp) · [night](v9.4/renders/04-money/money-wishlist-phone-night.webp) | L0530 L0534 L0542 |
| `money-experiments` | Decisions · Experiments | screen | [phone](v9.4/renders/04-money/money-experiments-phone-day.webp) · [tablet](v9.4/renders/04-money/money-experiments-ipad-day.webp) · [web](v9.4/renders/04-money/money-experiments-web-day.webp) · [night](v9.4/renders/04-money/money-experiments-phone-night.webp) | L0529 L0535 L0539 |
| `money-decision` | Decision | screen | [phone](v9.4/renders/04-money/money-decision-phone-day.webp) · [tablet](v9.4/renders/04-money/money-decision-ipad-day.webp) · [web](v9.4/renders/04-money/money-decision-web-day.webp) · [night](v9.4/renders/04-money/money-decision-phone-night.webp) | L0527 L0538 |
| `money-payment` | UPI handoff | screen | [phone](v9.4/renders/04-money/money-payment-phone-day.webp) · [tablet](v9.4/renders/04-money/money-payment-ipad-day.webp) · [web](v9.4/renders/04-money/money-payment-web-day.webp) · [night](v9.4/renders/04-money/money-payment-phone-night.webp) | L0576 L0592 |
| `money-supply-new` | Track a supply | screen | [phone](v9.4/renders/04-money/money-supply-new-phone-day.webp) · [tablet](v9.4/renders/04-money/money-supply-new-ipad-day.webp) · [web](v9.4/renders/04-money/money-supply-new-web-day.webp) · [night](v9.4/renders/04-money/money-supply-new-phone-night.webp) | L0552 L0554 L0570 |
| `money-supplies` | Stock | screen | [phone](v9.4/renders/04-money/money-supplies-phone-day.webp) · [tablet](v9.4/renders/04-money/money-supplies-ipad-day.webp) · [web](v9.4/renders/04-money/money-supplies-web-day.webp) · [night](v9.4/renders/04-money/money-supplies-phone-night.webp) | L0551 L0570 L0575 |
| `money-shopping-list` | Stock · Shopping list | screen | [phone](v9.4/renders/04-money/money-shopping-list-phone-day.webp) · [tablet](v9.4/renders/04-money/money-shopping-list-ipad-day.webp) · [web](v9.4/renders/04-money/money-shopping-list-web-day.webp) · [night](v9.4/renders/04-money/money-shopping-list-phone-night.webp) | L0558 L0559 L0571 |
| `money-use-first` | Stock · Use first | screen | [phone](v9.4/renders/04-money/money-use-first-phone-day.webp) · [tablet](v9.4/renders/04-money/money-use-first-ipad-day.webp) · [web](v9.4/renders/04-money/money-use-first-web-day.webp) · [night](v9.4/renders/04-money/money-use-first-phone-night.webp) | L0573 L0563 L0553 |
| `money-supply` | Supply | screen | [phone](v9.4/renders/04-money/money-supply-phone-day.webp) · [tablet](v9.4/renders/04-money/money-supply-ipad-day.webp) · [web](v9.4/renders/04-money/money-supply-web-day.webp) · [night](v9.4/renders/04-money/money-supply-phone-night.webp) | L0552 L0566 |
| `money-invest` | Invest · Portfolio | screen | [phone](v9.4/renders/04-money/money-invest-phone-day.webp) · [tablet](v9.4/renders/04-money/money-invest-ipad-day.webp) · [web](v9.4/renders/04-money/money-invest-web-day.webp) · [night](v9.4/renders/04-money/money-invest-phone-night.webp) | L0503 L0508 L0525 |
| `money-look-through` | Invest · What you own | screen | [phone](v9.4/renders/04-money/money-look-through-phone-day.webp) · [tablet](v9.4/renders/04-money/money-look-through-ipad-day.webp) · [web](v9.4/renders/04-money/money-look-through-web-day.webp) · [night](v9.4/renders/04-money/money-look-through-phone-night.webp) | L0503 L0504 |
| `money-goals` | Invest · Goals | screen | [phone](v9.4/renders/04-money/money-goals-phone-day.webp) · [tablet](v9.4/renders/04-money/money-goals-ipad-day.webp) · [web](v9.4/renders/04-money/money-goals-web-day.webp) · [night](v9.4/renders/04-money/money-goals-phone-night.webp) | L0509 L0515 |
| `money-rebalance` | Invest · Rebalance | screen | [phone](v9.4/renders/04-money/money-rebalance-phone-day.webp) · [tablet](v9.4/renders/04-money/money-rebalance-ipad-day.webp) · [web](v9.4/renders/04-money/money-rebalance-web-day.webp) · [night](v9.4/renders/04-money/money-rebalance-phone-night.webp) | L0507 L0516 L0520 |
| `money-tax` | Invest · Tax | screen | [phone](v9.4/renders/04-money/money-tax-phone-day.webp) · [tablet](v9.4/renders/04-money/money-tax-ipad-day.webp) · [web](v9.4/renders/04-money/money-tax-web-day.webp) · [night](v9.4/renders/04-money/money-tax-phone-night.webp) | L0510 L0519 |
| `money-holding-new` | Add holding | screen | [phone](v9.4/renders/04-money/money-holding-new-phone-day.webp) · [tablet](v9.4/renders/04-money/money-holding-new-ipad-day.webp) · [web](v9.4/renders/04-money/money-holding-new-web-day.webp) · [night](v9.4/renders/04-money/money-holding-new-phone-night.webp) | L0501 L0524 |
| `money-invest-import` | Import investments | screen | [phone](v9.4/renders/04-money/money-invest-import-phone-day.webp) · [tablet](v9.4/renders/04-money/money-invest-import-ipad-day.webp) · [web](v9.4/renders/04-money/money-invest-import-web-day.webp) · [night](v9.4/renders/04-money/money-invest-import-phone-night.webp) | L0513 |
| `money-kite` | Sync Kite | screen | [phone](v9.4/renders/04-money/money-kite-phone-day.webp) · [tablet](v9.4/renders/04-money/money-kite-ipad-day.webp) · [web](v9.4/renders/04-money/money-kite-web-day.webp) · [night](v9.4/renders/04-money/money-kite-phone-night.webp) | L0505 L0584 |
| `money-plans` | Investment plans | screen | [phone](v9.4/renders/04-money/money-plans-phone-day.webp) · [tablet](v9.4/renders/04-money/money-plans-ipad-day.webp) · [web](v9.4/renders/04-money/money-plans-web-day.webp) · [night](v9.4/renders/04-money/money-plans-phone-night.webp) | L0506 L0514 L0525 |
| `money-plan-new` | Draft Kite orders | screen | [phone](v9.4/renders/04-money/money-plan-new-phone-day.webp) · [tablet](v9.4/renders/04-money/money-plan-new-ipad-day.webp) · [web](v9.4/renders/04-money/money-plan-new-web-day.webp) · [night](v9.4/renders/04-money/money-plan-new-phone-night.webp) | L0506 |
| `money-plan` | Investment plan | screen | [phone](v9.4/renders/04-money/money-plan-phone-day.webp) · [tablet](v9.4/renders/04-money/money-plan-ipad-day.webp) · [web](v9.4/renders/04-money/money-plan-web-day.webp) · [night](v9.4/renders/04-money/money-plan-phone-night.webp) | L0514 L0516 |
| `money-kite-basket` | Kite basket | screen | [phone](v9.4/renders/04-money/money-kite-basket-phone-day.webp) · [tablet](v9.4/renders/04-money/money-kite-basket-ipad-day.webp) · [web](v9.4/renders/04-money/money-kite-basket-web-day.webp) · [night](v9.4/renders/04-money/money-kite-basket-phone-night.webp) | L0517 L0591 |
| `money-holding` | Holding | screen | [phone](v9.4/renders/04-money/money-holding-phone-day.webp) · [tablet](v9.4/renders/04-money/money-holding-ipad-day.webp) · [web](v9.4/renders/04-money/money-holding-web-day.webp) · [night](v9.4/renders/04-money/money-holding-phone-night.webp) | L0501 L0511 L0521 |
| `money-goal` | Goal | screen | [phone](v9.4/renders/04-money/money-goal-phone-day.webp) · [tablet](v9.4/renders/04-money/money-goal-ipad-day.webp) · [web](v9.4/renders/04-money/money-goal-web-day.webp) · [night](v9.4/renders/04-money/money-goal-phone-night.webp) | L0509 L0522 |
| `money-connections` | Chat connections | screen | [phone](v9.4/renders/04-money/money-connections-phone-day.webp) · [tablet](v9.4/renders/04-money/money-connections-ipad-day.webp) · [web](v9.4/renders/04-money/money-connections-web-day.webp) · [night](v9.4/renders/04-money/money-connections-phone-night.webp) | L0578 L0586 L0598 |
| `money-proposal` | Money proposal | screen | [phone](v9.4/renders/04-money/money-proposal-phone-day.webp) · [tablet](v9.4/renders/04-money/money-proposal-ipad-day.webp) · [web](v9.4/renders/04-money/money-proposal-web-day.webp) · [night](v9.4/renders/04-money/money-proposal-phone-night.webp) | L0579 L0595 |
| `money-executions` | Handoff history | screen | [phone](v9.4/renders/04-money/money-executions-phone-day.webp) · [tablet](v9.4/renders/04-money/money-executions-ipad-day.webp) · [web](v9.4/renders/04-money/money-executions-web-day.webp) · [night](v9.4/renders/04-money/money-executions-phone-night.webp) | L0585 L0589 L0600 |
| `money-execution` | Handoff | screen | [phone](v9.4/renders/04-money/money-execution-phone-day.webp) · [tablet](v9.4/renders/04-money/money-execution-ipad-day.webp) · [web](v9.4/renders/04-money/money-execution-web-day.webp) · [night](v9.4/renders/04-money/money-execution-phone-night.webp) | L0576 L0589 L0596 |
| `money-payees` | Saved payees | screen | [phone](v9.4/renders/04-money/money-payees-phone-day.webp) · [tablet](v9.4/renders/04-money/money-payees-ipad-day.webp) · [web](v9.4/renders/04-money/money-payees-web-day.webp) · [night](v9.4/renders/04-money/money-payees-phone-night.webp) | L0577 L0583 L0592 |
| `money-share` | Shared file | screen | [phone](v9.4/renders/04-money/money-share-phone-day.webp) · [tablet](v9.4/renders/04-money/money-share-ipad-day.webp) · [web](v9.4/renders/04-money/money-share-web-day.webp) · [night](v9.4/renders/04-money/money-share-phone-night.webp) | L0580 L0587 L0597 |
| `money-decision-fixture` | Decision · sample travel comparison | sample | [phone](v9.4/renders/04-money/money-decision-fixture-phone-day.webp) · [tablet](v9.4/renders/04-money/money-decision-fixture-ipad-day.webp) · [web](v9.4/renders/04-money/money-decision-fixture-web-day.webp) · [night](v9.4/renders/04-money/money-decision-fixture-phone-night.webp) | L0528 L0533 L0540 |
| `money-statement-fixture` | Statement proof · sample import | sample | [phone](v9.4/renders/04-money/money-statement-fixture-phone-day.webp) · [tablet](v9.4/renders/04-money/money-statement-fixture-ipad-day.webp) · [web](v9.4/renders/04-money/money-statement-fixture-web-day.webp) · [night](v9.4/renders/04-money/money-statement-fixture-phone-night.webp) | L0485 L0491 |
| `money-supply-history` | Supply · sample history | sample | [phone](v9.4/renders/04-money/money-supply-history-phone-day.webp) · [tablet](v9.4/renders/04-money/money-supply-history-ipad-day.webp) · [web](v9.4/renders/04-money/money-supply-history-web-day.webp) · [night](v9.4/renders/04-money/money-supply-history-phone-night.webp) | L0552 L0566 L0569 |
| `money-plan-fixture` | Investment plan · sample draft | sample | [phone](v9.4/renders/04-money/money-plan-fixture-phone-day.webp) · [tablet](v9.4/renders/04-money/money-plan-fixture-ipad-day.webp) · [web](v9.4/renders/04-money/money-plan-fixture-web-day.webp) · [night](v9.4/renders/04-money/money-plan-fixture-phone-night.webp) | L0506 L0514 |
| `money-inbox` | Money Inbox | screen | [phone](v9.4/renders/04-money/money-inbox-phone-day.webp) · [tablet](v9.4/renders/04-money/money-inbox-ipad-day.webp) · [web](v9.4/renders/04-money/money-inbox-web-day.webp) · [night](v9.4/renders/04-money/money-inbox-phone-night.webp) | L0579 L0514 L0595 |
| `money-account-created` | Review account setup | state | [phone](v9.4/renders/04-money/money-account-created-phone-day.webp) · [tablet](v9.4/renders/04-money/money-account-created-ipad-day.webp) · [web](v9.4/renders/04-money/money-account-created-web-day.webp) · [night](v9.4/renders/04-money/money-account-created-phone-night.webp) | L0433 L0438 |
| `money-entry-created` | Chai entry preview | state | [phone](v9.4/renders/04-money/money-entry-created-phone-day.webp) · [tablet](v9.4/renders/04-money/money-entry-created-ipad-day.webp) · [web](v9.4/renders/04-money/money-entry-created-web-day.webp) · [night](v9.4/renders/04-money/money-entry-created-phone-night.webp) | L0529 L0539 |
| `money-entry-corrected` | Stationery correction | state | [phone](v9.4/renders/04-money/money-entry-corrected-phone-day.webp) · [tablet](v9.4/renders/04-money/money-entry-corrected-ipad-day.webp) · [web](v9.4/renders/04-money/money-entry-corrected-web-day.webp) · [night](v9.4/renders/04-money/money-entry-corrected-phone-night.webp) | L0487 L0499 |
| `money-receipt-verified` | Receipt total verified | state | [phone](v9.4/renders/04-money/money-receipt-verified-phone-day.webp) · [tablet](v9.4/renders/04-money/money-receipt-verified-ipad-day.webp) · [web](v9.4/renders/04-money/money-receipt-verified-web-day.webp) · [night](v9.4/renders/04-money/money-receipt-verified-phone-night.webp) | L0476 L0495 |
| `money-statement-commit` | One statement duplicate | state | [phone](v9.4/renders/04-money/money-statement-commit-phone-day.webp) · [tablet](v9.4/renders/04-money/money-statement-commit-ipad-day.webp) · [web](v9.4/renders/04-money/money-statement-commit-web-day.webp) · [night](v9.4/renders/04-money/money-statement-commit-phone-night.webp) | L0491 L0490 L0497 |
| `money-supply-created` | Review the Milk record | state | [phone](v9.4/renders/04-money/money-supply-created-phone-day.webp) · [tablet](v9.4/renders/04-money/money-supply-created-ipad-day.webp) · [web](v9.4/renders/04-money/money-supply-created-web-day.webp) · [night](v9.4/renders/04-money/money-supply-created-phone-night.webp) | L0552 L0569 |
| `money-holding-created` | Nifty 50 holding preview | state | [phone](v9.4/renders/04-money/money-holding-created-phone-day.webp) · [tablet](v9.4/renders/04-money/money-holding-created-ipad-day.webp) · [web](v9.4/renders/04-money/money-holding-created-web-day.webp) · [night](v9.4/renders/04-money/money-holding-created-phone-night.webp) | L0501 L0521 |
| `money-invest-import-preview` | One holding to review | state | [phone](v9.4/renders/04-money/money-invest-import-preview-phone-day.webp) · [tablet](v9.4/renders/04-money/money-invest-import-preview-ipad-day.webp) · [web](v9.4/renders/04-money/money-invest-import-preview-web-day.webp) · [night](v9.4/renders/04-money/money-invest-import-preview-phone-night.webp) | L0504 L0513 |
| `money-kite-connected` | Review Kite access | state | [phone](v9.4/renders/04-money/money-kite-connected-phone-day.webp) · [tablet](v9.4/renders/04-money/money-kite-connected-ipad-day.webp) · [web](v9.4/renders/04-money/money-kite-connected-web-day.webp) · [night](v9.4/renders/04-money/money-kite-connected-phone-night.webp) | L0505 L0584 |
| `money-chat-permissions` | Review Money chat permissions | state | [phone](v9.4/renders/04-money/money-chat-permissions-phone-day.webp) · [tablet](v9.4/renders/04-money/money-chat-permissions-ipad-day.webp) · [web](v9.4/renders/04-money/money-chat-permissions-web-day.webp) · [night](v9.4/renders/04-money/money-chat-permissions-phone-night.webp) | L0578 L0594 L0598 |
| `money-proposal-reviewed` | Review the Metro fare impact | state | [phone](v9.4/renders/04-money/money-proposal-reviewed-phone-day.webp) · [tablet](v9.4/renders/04-money/money-proposal-reviewed-ipad-day.webp) · [web](v9.4/renders/04-money/money-proposal-reviewed-web-day.webp) · [night](v9.4/renders/04-money/money-proposal-reviewed-phone-night.webp) | L0579 L0595 |
| `money-v7-cash-check` | Check a purchase | screen | [phone](v9.4/renders/04-money/money-v7-cash-check-phone-day.webp) · [tablet](v9.4/renders/04-money/money-v7-cash-check-ipad-day.webp) · [web](v9.4/renders/04-money/money-v7-cash-check-web-day.webp) · [night](v9.4/renders/04-money/money-v7-cash-check-phone-night.webp) | L0531 L0537 L0538 |
| `money-v7-supply-check` | Milk stock check | state | [phone](v9.4/renders/04-money/money-v7-supply-check-phone-day.webp) · [tablet](v9.4/renders/04-money/money-v7-supply-check-ipad-day.webp) · [web](v9.4/renders/04-money/money-v7-supply-check-web-day.webp) · [night](v9.4/renders/04-money/money-v7-supply-check-phone-night.webp) | L0552 L0566 L0574 |

### 05-reader Reader

29 families. Renders: `v9.4/renders/05-reader/`. Sheets: [05-reader-phone-day-1.jpg](v9.4/sheets/05-reader-phone-day-1.jpg), [05-reader-phone-day-2.jpg](v9.4/sheets/05-reader-phone-day-2.jpg), [05-reader-phone-day-3.jpg](v9.4/sheets/05-reader-phone-day-3.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `reader-library` | Library | screen | [phone](v9.4/renders/05-reader/reader-library-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-library-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-library-web-day.webp) · [night](v9.4/renders/05-reader/reader-library-phone-night.webp) | L0051 L0052 L0070 |
| `reader` | Reader | screen | [phone](v9.4/renders/05-reader/reader-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-web-day.webp) · [night](v9.4/renders/05-reader/reader-phone-night.webp) | L0055 L0067 L0231 |
| `source-reader` | Path source · Reader | screen | [phone](v9.4/renders/05-reader/source-reader-phone-day.webp) · [tablet](v9.4/renders/05-reader/source-reader-ipad-day.webp) · [web](v9.4/renders/05-reader/source-reader-web-day.webp) · [night](v9.4/renders/05-reader/source-reader-phone-night.webp) | L0053 L0075 L0186 |
| `source-manager` | Path source · Manage sources | screen | [phone](v9.4/renders/05-reader/source-manager-phone-day.webp) · [tablet](v9.4/renders/05-reader/source-manager-ipad-day.webp) · [web](v9.4/renders/05-reader/source-manager-web-day.webp) · [night](v9.4/renders/05-reader/source-manager-phone-night.webp) | L0011 L0057 L0075 |
| `reader-crash-plan` | Reader · Crash plan | screen | [phone](v9.4/renders/05-reader/reader-crash-plan-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-crash-plan-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-crash-plan-web-day.webp) · [night](v9.4/renders/05-reader/reader-crash-plan-phone-night.webp) | L0062 L0177 L0219 |
| `reader-explained` | Reader · Explained | screen | [phone](v9.4/renders/05-reader/reader-explained-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-explained-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-explained-web-day.webp) · [night](v9.4/renders/05-reader/reader-explained-phone-night.webp) | L0061 L0065 L0220 |
| `reader-reading` | Reader · Original | screen | [phone](v9.4/renders/05-reader/reader-reading-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-reading-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-reading-web-day.webp) · [night](v9.4/renders/05-reader/reader-reading-phone-night.webp) | L0054 L0061 L0220 |
| `reader-tools` | Reader · Search book | screen | [phone](v9.4/renders/05-reader/reader-tools-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-tools-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-tools-web-day.webp) · [night](v9.4/renders/05-reader/reader-tools-phone-night.webp) | L0060 L0093 |
| `reader-original-pdf` | Reader · original PDF text | screen | [phone](v9.4/renders/05-reader/reader-original-pdf-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-original-pdf-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-original-pdf-web-day.webp) · [night](v9.4/renders/05-reader/reader-original-pdf-phone-night.webp) | L0053 L0055 L0231 |
| `reader-import` | Reader · Add material | screen | [phone](v9.4/renders/05-reader/reader-import-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-import-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-import-web-day.webp) · [night](v9.4/renders/05-reader/reader-import-phone-night.webp) | L0057 L0059 |
| `reader-empty` | Library · Empty | state | [phone](v9.4/renders/05-reader/reader-empty-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-empty-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-empty-web-day.webp) · [night](v9.4/renders/05-reader/reader-empty-phone-night.webp) | L0058 |
| `reader-source-pending` | Reader · Prepare reading material | state | [phone](v9.4/renders/05-reader/reader-source-pending-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-source-pending-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-source-pending-web-day.webp) · [night](v9.4/renders/05-reader/reader-source-pending-phone-night.webp) | L0059 L0072 |
| `reader-marks` | Reader · Marks | screen | [phone](v9.4/renders/05-reader/reader-marks-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-marks-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-marks-web-day.webp) · [night](v9.4/renders/05-reader/reader-marks-phone-night.webp) | L0063 L0076 L0081 |
| `reader-topology-marks` | Topology notes · Marks | sample | [phone](v9.4/renders/05-reader/reader-topology-marks-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-topology-marks-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-topology-marks-web-day.webp) · [night](v9.4/renders/05-reader/reader-topology-marks-phone-night.webp) | L0063 L0067 L0078 |
| `reader-topology-tools` | Topology notes · Search | sample | [phone](v9.4/renders/05-reader/reader-topology-tools-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-topology-tools-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-topology-tools-web-day.webp) · [night](v9.4/renders/05-reader/reader-topology-tools-phone-night.webp) | L0060 L0066 L0093 |
| `reader-previous` | Reader · Cauchy’s theorem | sample | [phone](v9.4/renders/05-reader/reader-previous-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-previous-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-previous-web-day.webp) · [night](v9.4/renders/05-reader/reader-previous-phone-night.webp) | L0054 L0064 |
| `reader-next` | Reader · Counting turns | sample | [phone](v9.4/renders/05-reader/reader-next-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-next-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-next-web-day.webp) · [night](v9.4/renders/05-reader/reader-next-phone-night.webp) | L0065 L0219 |
| `reader-topology-previous` | Reader · Open covers | sample | [phone](v9.4/renders/05-reader/reader-topology-previous-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-topology-previous-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-topology-previous-web-day.webp) · [night](v9.4/renders/05-reader/reader-topology-previous-phone-night.webp) | L0055 L0231 L0250 |
| `reader-topology-next` | Reader · Finite subcover argument | sample | [phone](v9.4/renders/05-reader/reader-topology-next-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-topology-next-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-topology-next-web-day.webp) · [night](v9.4/renders/05-reader/reader-topology-next-phone-night.webp) | L0066 L0067 L0231 |
| `reader-contents` | Reader · Chapter contents | screen | [phone](v9.4/renders/05-reader/reader-contents-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-contents-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-contents-web-day.webp) · [night](v9.4/renders/05-reader/reader-contents-phone-night.webp) | L0056 L0064 L0065 |
| `reader-topology-contents` | Topology notes · Contents | sample | [phone](v9.4/renders/05-reader/reader-topology-contents-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-topology-contents-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-topology-contents-web-day.webp) · [night](v9.4/renders/05-reader/reader-topology-contents-phone-night.webp) | L0055 L0056 L0067 |
| `reader-ask` | Reader · Ask about the winding number | screen | [phone](v9.4/renders/05-reader/reader-ask-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-ask-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-ask-web-day.webp) · [night](v9.4/renders/05-reader/reader-ask-phone-night.webp) | L0068 L0220 |
| `reader-ask-reply` | Reader · Winding number example explanation | state | [phone](v9.4/renders/05-reader/reader-ask-reply-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-ask-reply-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-ask-reply-web-day.webp) · [night](v9.4/renders/05-reader/reader-ask-reply-phone-night.webp) | L0069 L0220 |
| `reader-topology-ask` | Topology notes · Ask about compactness | sample | [phone](v9.4/renders/05-reader/reader-topology-ask-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-topology-ask-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-topology-ask-web-day.webp) · [night](v9.4/renders/05-reader/reader-topology-ask-phone-night.webp) | L0068 L0155 L0231 |
| `reader-topology-ask-reply` | Reader · Compactness example explanation | sample | [phone](v9.4/renders/05-reader/reader-topology-ask-reply-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-topology-ask-reply-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-topology-ask-reply-web-day.webp) · [night](v9.4/renders/05-reader/reader-topology-ask-reply-phone-night.webp) | L0067 L0155 L0231 |
| `reader-plan-new` | Reader · New crash plan | screen | [phone](v9.4/renders/05-reader/reader-plan-new-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-plan-new-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-plan-new-web-day.webp) · [night](v9.4/renders/05-reader/reader-plan-new-phone-night.webp) | L0062 L0184 |
| `reader-plan-checked` | Reader · Quick check complete | state | [phone](v9.4/renders/05-reader/reader-plan-checked-phone-day.webp) · [tablet](v9.4/renders/05-reader/reader-plan-checked-ipad-day.webp) · [web](v9.4/renders/05-reader/reader-plan-checked-web-day.webp) · [night](v9.4/renders/05-reader/reader-plan-checked-phone-night.webp) | L0073 L0124 L0219 |
| `source-edit` | Source · Edit prepared page | screen | [phone](v9.4/renders/05-reader/source-edit-phone-day.webp) · [tablet](v9.4/renders/05-reader/source-edit-ipad-day.webp) · [web](v9.4/renders/05-reader/source-edit-web-day.webp) · [night](v9.4/renders/05-reader/source-edit-phone-night.webp) | L0072 L0079 L0084 |
| `source-checked` | Source · Page checked | state | [phone](v9.4/renders/05-reader/source-checked-phone-day.webp) · [tablet](v9.4/renders/05-reader/source-checked-ipad-day.webp) · [web](v9.4/renders/05-reader/source-checked-web-day.webp) · [night](v9.4/renders/05-reader/source-checked-phone-night.webp) | L0073 L0083 L0194 |

### 06-life Life

25 families. Renders: `v9.4/renders/06-life/`. Sheets: [06-life-phone-day-1.jpg](v9.4/sheets/06-life-phone-day-1.jpg), [06-life-phone-day-2.jpg](v9.4/sheets/06-life-phone-day-2.jpg), [06-life-phone-day-3.jpg](v9.4/sheets/06-life-phone-day-3.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `life` | Life · Activity | screen | [phone](v9.4/renders/06-life/life-phone-day.webp) · [tablet](v9.4/renders/06-life/life-ipad-day.webp) · [web](v9.4/renders/06-life/life-web-day.webp) · [night](v9.4/renders/06-life/life-phone-night.webp) | L0775 L0758 |
| `life-web` | Web | screen | [phone](v9.4/renders/06-life/life-web-phone-day.webp) · [tablet](v9.4/renders/06-life/life-web-ipad-day.webp) · [web](v9.4/renders/06-life/life-web-web-day.webp) · [night](v9.4/renders/06-life/life-web-phone-night.webp) | L0657 L0822 |
| `life-memory` | Memory | screen | [phone](v9.4/renders/06-life/life-memory-phone-day.webp) · [tablet](v9.4/renders/06-life/life-memory-ipad-day.webp) · [web](v9.4/renders/06-life/life-memory-web-day.webp) · [night](v9.4/renders/06-life/life-memory-phone-night.webp) | L0784 L0778 |
| `life-mail` | Life · Mail | screen | [phone](v9.4/renders/06-life/life-mail-phone-day.webp) · [tablet](v9.4/renders/06-life/life-mail-ipad-day.webp) · [web](v9.4/renders/06-life/life-mail-web-day.webp) · [night](v9.4/renders/06-life/life-mail-phone-night.webp) | L0751 L0758 L0766 |
| `life-money` | Life · Money | screen | [phone](v9.4/renders/06-life/life-money-phone-day.webp) · [tablet](v9.4/renders/06-life/life-money-ipad-day.webp) · [web](v9.4/renders/06-life/life-money-web-day.webp) · [night](v9.4/renders/06-life/life-money-phone-night.webp) | L0452 L0453 |
| `life-progress` | Life progress | screen | [phone](v9.4/renders/06-life/life-progress-phone-day.webp) · [tablet](v9.4/renders/06-life/life-progress-ipad-day.webp) · [web](v9.4/renders/06-life/life-progress-web-day.webp) · [night](v9.4/renders/06-life/life-progress-phone-night.webp) | L0401 L0777 |
| `life-weekly` | Weekly review | screen | [phone](v9.4/renders/06-life/life-weekly-phone-day.webp) · [tablet](v9.4/renders/06-life/life-weekly-ipad-day.webp) · [web](v9.4/renders/06-life/life-weekly-web-day.webp) · [night](v9.4/renders/06-life/life-weekly-phone-night.webp) | L0777 L0775 L0793 |
| `life-today-hidden` | Today · Hide Life on Today | state | [phone](v9.4/renders/06-life/life-today-hidden-phone-day.webp) · [tablet](v9.4/renders/06-life/life-today-hidden-ipad-day.webp) · [web](v9.4/renders/06-life/life-today-hidden-web-day.webp) · [night](v9.4/renders/06-life/life-today-hidden-phone-night.webp) | L0899 L0876 |
| `native-phone-data` | Phone data | screen | [phone](v9.4/renders/06-life/native-phone-data-phone-day.webp) · [night](v9.4/renders/06-life/native-phone-data-phone-night.webp) | L0808 L0801 |
| `native-health-connect` | Health Connect | screen | [phone](v9.4/renders/06-life/native-health-connect-phone-day.webp) · [night](v9.4/renders/06-life/native-health-connect-phone-night.webp) | L0809 L0808 |
| `native-health-privacy` | Health Connect privacy | screen | [phone](v9.4/renders/06-life/native-health-privacy-phone-day.webp) · [night](v9.4/renders/06-life/native-health-privacy-phone-night.webp) | L0715 L0707 |
| `native-screen-time` | Screen time | screen | [phone](v9.4/renders/06-life/native-screen-time-phone-day.webp) · [night](v9.4/renders/06-life/native-screen-time-phone-night.webp) | L0810 L0756 |
| `native-imsc-mail` | IMSc mail | screen | [phone](v9.4/renders/06-life/native-imsc-mail-phone-day.webp) · [night](v9.4/renders/06-life/native-imsc-mail-phone-night.webp) | L0754 L0764 |
| `native-imsc-login` | Connect IMSc mail | screen | [phone](v9.4/renders/06-life/native-imsc-login-phone-day.webp) · [night](v9.4/renders/06-life/native-imsc-login-phone-night.webp) | L0765 L0871 |
| `life-mail-seminar` | Mail · Algebraic topology seminar | screen | [phone](v9.4/renders/06-life/life-mail-seminar-phone-day.webp) · [tablet](v9.4/renders/06-life/life-mail-seminar-ipad-day.webp) · [web](v9.4/renders/06-life/life-mail-seminar-web-day.webp) · [night](v9.4/renders/06-life/life-mail-seminar-phone-night.webp) | L0751 L0755 L0767 |
| `life-mail-deadline` | Mail · Problem set 6 | sample | [phone](v9.4/renders/06-life/life-mail-deadline-phone-day.webp) · [tablet](v9.4/renders/06-life/life-mail-deadline-ipad-day.webp) · [web](v9.4/renders/06-life/life-mail-deadline-web-day.webp) · [night](v9.4/renders/06-life/life-mail-deadline-phone-night.webp) | L0752 L0762 L0773 |
| `life-mail-delivery` | Mail · Notebook delivery | sample | [phone](v9.4/renders/06-life/life-mail-delivery-phone-day.webp) · [tablet](v9.4/renders/06-life/life-mail-delivery-ipad-day.webp) · [web](v9.4/renders/06-life/life-mail-delivery-web-day.webp) · [night](v9.4/renders/06-life/life-mail-delivery-phone-night.webp) | L0753 L0769 L0774 |
| `life-web-collection` | Web · Analysis reading list | screen | [phone](v9.4/renders/06-life/life-web-collection-phone-day.webp) · [tablet](v9.4/renders/06-life/life-web-collection-ipad-day.webp) · [web](v9.4/renders/06-life/life-web-collection-web-day.webp) · [night](v9.4/renders/06-life/life-web-collection-phone-night.webp) | L0657 L0671 L0813 |
| `life-memory-edit` | Memory · Edit suggestion | screen | [phone](v9.4/renders/06-life/life-memory-edit-phone-day.webp) · [tablet](v9.4/renders/06-life/life-memory-edit-ipad-day.webp) · [web](v9.4/renders/06-life/life-memory-edit-web-day.webp) · [night](v9.4/renders/06-life/life-memory-edit-phone-night.webp) | L0780 L0799 |
| `life-memory-saved` | Memory · Kept | state | [phone](v9.4/renders/06-life/life-memory-saved-phone-day.webp) · [tablet](v9.4/renders/06-life/life-memory-saved-ipad-day.webp) · [web](v9.4/renders/06-life/life-memory-saved-web-day.webp) · [night](v9.4/renders/06-life/life-memory-saved-phone-night.webp) | L0778 L0784 L0791 |
| `life-memory-dismissed` | Memory · Dismissed | state | [phone](v9.4/renders/06-life/life-memory-dismissed-phone-day.webp) · [tablet](v9.4/renders/06-life/life-memory-dismissed-ipad-day.webp) · [web](v9.4/renders/06-life/life-memory-dismissed-web-day.webp) · [night](v9.4/renders/06-life/life-memory-dismissed-phone-night.webp) | L0782 L0787 |
| `native-health-access` | Health Connect · Review access | state | [phone](v9.4/renders/06-life/native-health-access-phone-day.webp) · [night](v9.4/renders/06-life/native-health-access-phone-night.webp) | L0707 L0809 |
| `native-health-enabled` | Health Connect · Enabled | state | [phone](v9.4/renders/06-life/native-health-enabled-phone-day.webp) · [night](v9.4/renders/06-life/native-health-enabled-phone-night.webp) | L0808 L0822 |
| `native-screen-time-enabled` | Screen time · Example access | state | [phone](v9.4/renders/06-life/native-screen-time-enabled-phone-day.webp) · [night](v9.4/renders/06-life/native-screen-time-enabled-phone-night.webp) | L0810 L0830 |
| `native-imsc-connected` | IMSc mail · Connected | state | [phone](v9.4/renders/06-life/native-imsc-connected-phone-day.webp) · [night](v9.4/renders/06-life/native-imsc-connected-phone-night.webp) | L0811 L0771 |

### 07-mindfulness Mindfulness

8 families. Renders: `v9.4/renders/07-mindfulness/`. Sheets: [07-mindfulness-phone-day.jpg](v9.4/sheets/07-mindfulness-phone-day.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `v92-mindful-library` | Mindful practice | screen | [phone](v9.4/renders/07-mindfulness/v92-mindful-library-phone-day.webp) · [tablet](v9.4/renders/07-mindfulness/v92-mindful-library-ipad-day.webp) · [web](v9.4/renders/07-mindfulness/v92-mindful-library-web-day.webp) · [night](v9.4/renders/07-mindfulness/v92-mindful-library-phone-night.webp) | L0926 L0932 L0943 |
| `v92-mindful-setup` | Prepare a practice | screen | [phone](v9.4/renders/07-mindfulness/v92-mindful-setup-phone-day.webp) · [tablet](v9.4/renders/07-mindfulness/v92-mindful-setup-ipad-day.webp) · [web](v9.4/renders/07-mindfulness/v92-mindful-setup-web-day.webp) · [night](v9.4/renders/07-mindfulness/v92-mindful-setup-phone-night.webp) | L0929 L0941 L0988 |
| `v92-mindful-narration` | Narration settings | screen | [phone](v9.4/renders/07-mindfulness/v92-mindful-narration-phone-day.webp) · [tablet](v9.4/renders/07-mindfulness/v92-mindful-narration-ipad-day.webp) · [web](v9.4/renders/07-mindfulness/v92-mindful-narration-web-day.webp) · [night](v9.4/renders/07-mindfulness/v92-mindful-narration-phone-night.webp) | L0931 L0945 L0946 |
| `v92-mindful-player` | Practice player | screen | [phone](v9.4/renders/07-mindfulness/v92-mindful-player-phone-day.webp) · [tablet](v9.4/renders/07-mindfulness/v92-mindful-player-ipad-day.webp) · [web](v9.4/renders/07-mindfulness/v92-mindful-player-web-day.webp) · [night](v9.4/renders/07-mindfulness/v92-mindful-player-phone-night.webp) | L0926 L0933 L0944 |
| `v92-mindful-paused` | Practice paused | state | [phone](v9.4/renders/07-mindfulness/v92-mindful-paused-phone-day.webp) · [tablet](v9.4/renders/07-mindfulness/v92-mindful-paused-ipad-day.webp) · [web](v9.4/renders/07-mindfulness/v92-mindful-paused-web-day.webp) · [night](v9.4/renders/07-mindfulness/v92-mindful-paused-phone-night.webp) | L0927 L0940 L0947 |
| `v92-mindful-transcript` | Session transcript | screen | [phone](v9.4/renders/07-mindfulness/v92-mindful-transcript-phone-day.webp) · [tablet](v9.4/renders/07-mindfulness/v92-mindful-transcript-ipad-day.webp) · [web](v9.4/renders/07-mindfulness/v92-mindful-transcript-web-day.webp) · [night](v9.4/renders/07-mindfulness/v92-mindful-transcript-phone-night.webp) | L0948 L0905 L0999 |
| `v92-mindful-reflection` | Session reflection | screen | [phone](v9.4/renders/07-mindfulness/v92-mindful-reflection-phone-day.webp) · [tablet](v9.4/renders/07-mindfulness/v92-mindful-reflection-ipad-day.webp) · [web](v9.4/renders/07-mindfulness/v92-mindful-reflection-web-day.webp) · [night](v9.4/renders/07-mindfulness/v92-mindful-reflection-phone-night.webp) | L0948 L0950 L1000 |
| `v92-mindful-history` | Practice history | screen | [phone](v9.4/renders/07-mindfulness/v92-mindful-history-phone-day.webp) · [tablet](v9.4/renders/07-mindfulness/v92-mindful-history-ipad-day.webp) · [web](v9.4/renders/07-mindfulness/v92-mindful-history-web-day.webp) · [night](v9.4/renders/07-mindfulness/v92-mindful-history-phone-night.webp) | L0938 L0949 L0955 |

### 08-browser Browser

65 families. Renders: `v9.4/renders/08-browser/`. Sheets: [08-browser-phone-day-1.jpg](v9.4/sheets/08-browser-phone-day-1.jpg), [08-browser-phone-day-2.jpg](v9.4/sheets/08-browser-phone-day-2.jpg), [08-browser-phone-day-3.jpg](v9.4/sheets/08-browser-phone-day-3.jpg), [08-browser-phone-day-4.jpg](v9.4/sheets/08-browser-phone-day-4.jpg), [08-browser-phone-day-5.jpg](v9.4/sheets/08-browser-phone-day-5.jpg), [08-browser-phone-day-6.jpg](v9.4/sheets/08-browser-phone-day-6.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `more` | More | screen | [phone](v9.4/renders/08-browser/more-phone-day.webp) · [tablet](v9.4/renders/08-browser/more-ipad-day.webp) · [web](v9.4/renders/08-browser/more-web-day.webp) · [night](v9.4/renders/08-browser/more-phone-night.webp) | L0625 L0647 |
| `browser-open-phone` | Browser · Open on phone | screen | [phone](v9.4/renders/08-browser/browser-open-phone-phone-day.webp) · [tablet](v9.4/renders/08-browser/browser-open-phone-ipad-day.webp) · [web](v9.4/renders/08-browser/browser-open-phone-web-day.webp) · [night](v9.4/renders/08-browser/browser-open-phone-phone-night.webp) | L0642 L0645 |
| `native-approval` | Approve a step | screen | [phone](v9.4/renders/08-browser/native-approval-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-approval-ipad-day.webp) · [web](v9.4/renders/08-browser/native-approval-web-day.webp) · [night](v9.4/renders/08-browser/native-approval-phone-night.webp) | L0703 |
| `native-payment` | Payment hand-over | screen | [phone](v9.4/renders/08-browser/native-payment-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-payment-ipad-day.webp) · [web](v9.4/renders/08-browser/native-payment-web-day.webp) · [night](v9.4/renders/08-browser/native-payment-phone-night.webp) | L0721 |
| `native-private-tabs` | Private tab tray | screen | [phone](v9.4/renders/08-browser/native-private-tabs-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-private-tabs-ipad-day.webp) · [web](v9.4/renders/08-browser/native-private-tabs-web-day.webp) · [night](v9.4/renders/08-browser/native-private-tabs-phone-night.webp) | L0710 L0629 |
| `native-find` | Find in page | screen | [phone](v9.4/renders/08-browser/native-find-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-find-ipad-day.webp) · [web](v9.4/renders/08-browser/native-find-web-day.webp) · [night](v9.4/renders/08-browser/native-find-phone-night.webp) | L0609 |
| `native-history` | Browser history | screen | [phone](v9.4/renders/08-browser/native-history-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-history-ipad-day.webp) · [web](v9.4/renders/08-browser/native-history-web-day.webp) · [night](v9.4/renders/08-browser/native-history-phone-night.webp) | L0622 L0641 |
| `native-bookmarks` | Browser bookmarks | screen | [phone](v9.4/renders/08-browser/native-bookmarks-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-bookmarks-ipad-day.webp) · [web](v9.4/renders/08-browser/native-bookmarks-web-day.webp) · [night](v9.4/renders/08-browser/native-bookmarks-phone-night.webp) | L0651 L0666 |
| `native-ask-answer` | Attached chat answer | screen | [phone](v9.4/renders/08-browser/native-ask-answer-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-ask-answer-ipad-day.webp) · [web](v9.4/renders/08-browser/native-ask-answer-web-day.webp) · [night](v9.4/renders/08-browser/native-ask-answer-phone-night.webp) | L0733 L0607 |
| `native-ask-pins` | Pinned answers | screen | [phone](v9.4/renders/08-browser/native-ask-pins-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-ask-pins-ipad-day.webp) · [web](v9.4/renders/08-browser/native-ask-pins-web-day.webp) · [night](v9.4/renders/08-browser/native-ask-pins-phone-night.webp) | L0735 L0748 |
| `native-browsing-memories` | Browsing memories | screen | [phone](v9.4/renders/08-browser/native-browsing-memories-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-browsing-memories-ipad-day.webp) · [web](v9.4/renders/08-browser/native-browsing-memories-web-day.webp) · [night](v9.4/renders/08-browser/native-browsing-memories-phone-night.webp) | L0786 L0779 |
| `native-memory-categories` | Memory categories | screen | [phone](v9.4/renders/08-browser/native-memory-categories-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-memory-categories-ipad-day.webp) · [web](v9.4/renders/08-browser/native-memory-categories-web-day.webp) · [night](v9.4/renders/08-browser/native-memory-categories-phone-night.webp) | L0783 L0789 |
| `native-memory-review` | Review a browsing memory | screen | [phone](v9.4/renders/08-browser/native-memory-review-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-memory-review-ipad-day.webp) · [web](v9.4/renders/08-browser/native-memory-review-web-day.webp) · [night](v9.4/renders/08-browser/native-memory-review-phone-night.webp) | L0786 L0779 |
| `native-drive-setup` | Let Claude drive | screen | [phone](v9.4/renders/08-browser/native-drive-setup-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-drive-setup-ipad-day.webp) · [web](v9.4/renders/08-browser/native-drive-setup-web-day.webp) · [night](v9.4/renders/08-browser/native-drive-setup-phone-night.webp) | L0749 L0738 |
| `native-drive-your-turn` | Your turn | screen | [phone](v9.4/renders/08-browser/native-drive-your-turn-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-drive-your-turn-ipad-day.webp) · [web](v9.4/renders/08-browser/native-drive-your-turn-web-day.webp) · [night](v9.4/renders/08-browser/native-drive-your-turn-phone-night.webp) | L0721 L0749 |
| `native-browser-fullscreen` | Browser full screen | screen | [phone](v9.4/renders/08-browser/native-browser-fullscreen-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-browser-fullscreen-ipad-day.webp) · [web](v9.4/renders/08-browser/native-browser-fullscreen-web-day.webp) · [night](v9.4/renders/08-browser/native-browser-fullscreen-phone-night.webp) | L0695 L0676 |
| `browser-handoff-sent` | Handoff preview for Pixel 8 | screen | [tablet](v9.4/renders/08-browser/browser-handoff-sent-ipad-day.webp) · [web](v9.4/renders/08-browser/browser-handoff-sent-web-day.webp) | L0645 L0642 |
| `native-search-results` | Search results | screen | [phone](v9.4/renders/08-browser/native-search-results-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-search-results-ipad-day.webp) · [web](v9.4/renders/08-browser/native-search-results-web-day.webp) · [night](v9.4/renders/08-browser/native-search-results-phone-night.webp) | L0602 L0612 |
| `native-private-home` | Private new tab | screen | [phone](v9.4/renders/08-browser/native-private-home-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-private-home-ipad-day.webp) · [web](v9.4/renders/08-browser/native-private-home-web-day.webp) · [night](v9.4/renders/08-browser/native-private-home-phone-night.webp) | L0701 L0703 |
| `native-private-search` | Private search | screen | [phone](v9.4/renders/08-browser/native-private-search-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-private-search-ipad-day.webp) · [web](v9.4/renders/08-browser/native-private-search-web-day.webp) · [night](v9.4/renders/08-browser/native-private-search-phone-night.webp) | L0716 |
| `native-private-results` | Private results | screen | [phone](v9.4/renders/08-browser/native-private-results-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-private-results-ipad-day.webp) · [web](v9.4/renders/08-browser/native-private-results-web-day.webp) · [night](v9.4/renders/08-browser/native-private-results-phone-night.webp) | L0716 L0602 |
| `native-private-article` | Private article | screen | [phone](v9.4/renders/08-browser/native-private-article-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-private-article-ipad-day.webp) · [web](v9.4/renders/08-browser/native-private-article-web-day.webp) · [night](v9.4/renders/08-browser/native-private-article-phone-night.webp) | L0706 L0796 |
| `native-private-menu` | Private browser menu | screen | [phone](v9.4/renders/08-browser/native-private-menu-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-private-menu-ipad-day.webp) · [web](v9.4/renders/08-browser/native-private-menu-web-day.webp) · [night](v9.4/renders/08-browser/native-private-menu-phone-night.webp) | L0710 |
| `native-download-preview` | Care sheet · PDF | screen | [phone](v9.4/renders/08-browser/native-download-preview-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-download-preview-ipad-day.webp) · [web](v9.4/renders/08-browser/native-download-preview-web-day.webp) · [night](v9.4/renders/08-browser/native-download-preview-phone-night.webp) | L0607 L0667 |
| `native-download-nursery` | Nursery catalogue · PDF | sample | [phone](v9.4/renders/08-browser/native-download-nursery-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-download-nursery-ipad-day.webp) · [web](v9.4/renders/08-browser/native-download-nursery-web-day.webp) · [night](v9.4/renders/08-browser/native-download-nursery-phone-night.webp) | L0679 L0655 |
| `native-bookmark-folder` | Bookmarks · Houseplants | screen | [phone](v9.4/renders/08-browser/native-bookmark-folder-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-bookmark-folder-ipad-day.webp) · [web](v9.4/renders/08-browser/native-bookmark-folder-web-day.webp) · [night](v9.4/renders/08-browser/native-bookmark-folder-phone-night.webp) | L0652 L0663 |
| `native-bookmark-reading` | Bookmarks · Reading list | screen | [phone](v9.4/renders/08-browser/native-bookmark-reading-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-bookmark-reading-ipad-day.webp) · [web](v9.4/renders/08-browser/native-bookmark-reading-web-day.webp) · [night](v9.4/renders/08-browser/native-bookmark-reading-phone-night.webp) | L0653 L0658 |
| `native-bookmark-edit` | Save bookmark | screen | [phone](v9.4/renders/08-browser/native-bookmark-edit-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-bookmark-edit-ipad-day.webp) · [web](v9.4/renders/08-browser/native-bookmark-edit-web-day.webp) · [night](v9.4/renders/08-browser/native-bookmark-edit-phone-night.webp) | L0654 |
| `native-bookmark-edit-nursery` | Edit bookmark | sample | [phone](v9.4/renders/08-browser/native-bookmark-edit-nursery-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-bookmark-edit-nursery-ipad-day.webp) · [web](v9.4/renders/08-browser/native-bookmark-edit-nursery-web-day.webp) · [night](v9.4/renders/08-browser/native-bookmark-edit-nursery-phone-night.webp) | L0655 L0662 |
| `native-bookmark-edit-care` | Edit bookmark | sample | [phone](v9.4/renders/08-browser/native-bookmark-edit-care-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-bookmark-edit-care-ipad-day.webp) · [web](v9.4/renders/08-browser/native-bookmark-edit-care-web-day.webp) · [night](v9.4/renders/08-browser/native-bookmark-edit-care-phone-night.webp) | L0656 L0607 |
| `native-history-empty` | History · Cleared | state | [phone](v9.4/renders/08-browser/native-history-empty-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-history-empty-ipad-day.webp) · [web](v9.4/renders/08-browser/native-history-empty-web-day.webp) · [night](v9.4/renders/08-browser/native-history-empty-phone-night.webp) | L0623 L0643 |
| `native-ask-chatgpt` | Ask ChatGPT | screen | [phone](v9.4/renders/08-browser/native-ask-chatgpt-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-ask-chatgpt-ipad-day.webp) · [web](v9.4/renders/08-browser/native-ask-chatgpt-web-day.webp) · [night](v9.4/renders/08-browser/native-ask-chatgpt-phone-night.webp) | L0727 L0733 |
| `native-ask-chatgpt-answer` | ChatGPT answer | state | [phone](v9.4/renders/08-browser/native-ask-chatgpt-answer-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-ask-chatgpt-answer-ipad-day.webp) · [web](v9.4/renders/08-browser/native-ask-chatgpt-answer-web-day.webp) · [night](v9.4/renders/08-browser/native-ask-chatgpt-answer-phone-night.webp) | L0607 L0733 |
| `native-ask-pinned` | Answer pinned | state | [phone](v9.4/renders/08-browser/native-ask-pinned-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-ask-pinned-ipad-day.webp) · [web](v9.4/renders/08-browser/native-ask-pinned-web-day.webp) · [night](v9.4/renders/08-browser/native-ask-pinned-phone-night.webp) | L0735 |
| `native-ask-chatgpt-pinned` | ChatGPT answer pinned | state | [phone](v9.4/renders/08-browser/native-ask-chatgpt-pinned-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-ask-chatgpt-pinned-ipad-day.webp) · [web](v9.4/renders/08-browser/native-ask-chatgpt-pinned-web-day.webp) · [night](v9.4/renders/08-browser/native-ask-chatgpt-pinned-phone-night.webp) | L0748 |
| `native-ask-pins-empty` | Pinned answers · Empty | state | [phone](v9.4/renders/08-browser/native-ask-pins-empty-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-ask-pins-empty-ipad-day.webp) · [web](v9.4/renders/08-browser/native-ask-pins-empty-web-day.webp) · [night](v9.4/renders/08-browser/native-ask-pins-empty-phone-night.webp) | L0854 L0643 |
| `native-memory-kept` | Browsing memory kept | state | [phone](v9.4/renders/08-browser/native-memory-kept-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-memory-kept-ipad-day.webp) · [web](v9.4/renders/08-browser/native-memory-kept-web-day.webp) · [night](v9.4/renders/08-browser/native-memory-kept-phone-night.webp) | L0776 L0785 |
| `native-memory-rejected` | Browsing suggestion removed | state | [phone](v9.4/renders/08-browser/native-memory-rejected-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-memory-rejected-ipad-day.webp) · [web](v9.4/renders/08-browser/native-memory-rejected-web-day.webp) · [night](v9.4/renders/08-browser/native-memory-rejected-phone-night.webp) | L0782 |
| `native-memory-saved` | Saved browsing memory | state | [phone](v9.4/renders/08-browser/native-memory-saved-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-memory-saved-ipad-day.webp) · [web](v9.4/renders/08-browser/native-memory-saved-web-day.webp) · [night](v9.4/renders/08-browser/native-memory-saved-phone-night.webp) | L0797 L0792 |
| `native-memory-orchid` | Saved orchid memory | sample | [phone](v9.4/renders/08-browser/native-memory-orchid-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-memory-orchid-ipad-day.webp) · [web](v9.4/renders/08-browser/native-memory-orchid-web-day.webp) · [night](v9.4/renders/08-browser/native-memory-orchid-phone-night.webp) | L0776 L0796 |
| `native-drive-tasks` | Drive tasks | screen | [phone](v9.4/renders/08-browser/native-drive-tasks-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-drive-tasks-ipad-day.webp) · [web](v9.4/renders/08-browser/native-drive-tasks-web-day.webp) · [night](v9.4/renders/08-browser/native-drive-tasks-phone-night.webp) | L0749 L0626 |
| `native-drive-nursery` | Claude found a match | state | [phone](v9.4/renders/08-browser/native-drive-nursery-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-drive-nursery-ipad-day.webp) · [web](v9.4/renders/08-browser/native-drive-nursery-web-day.webp) · [night](v9.4/renders/08-browser/native-drive-nursery-phone-night.webp) | L0612 L0662 |
| `native-drive-blocked` | Drive site blocked | state | [phone](v9.4/renders/08-browser/native-drive-blocked-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-drive-blocked-ipad-day.webp) · [web](v9.4/renders/08-browser/native-drive-blocked-web-day.webp) · [night](v9.4/renders/08-browser/native-drive-blocked-phone-night.webp) | L0703 L0880 |
| `native-drive-stopped` | Drive session stopped | state | [phone](v9.4/renders/08-browser/native-drive-stopped-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-drive-stopped-ipad-day.webp) · [web](v9.4/renders/08-browser/native-drive-stopped-web-day.webp) · [night](v9.4/renders/08-browser/native-drive-stopped-phone-night.webp) | L0724 L0749 |
| `native-payment-app` | Sample UPI payment | sample | [phone](v9.4/renders/08-browser/native-payment-app-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-payment-app-ipad-day.webp) · [web](v9.4/renders/08-browser/native-payment-app-web-day.webp) · [night](v9.4/renders/08-browser/native-payment-app-phone-night.webp) | L0721 |
| `native-drive-paid` | Sample order confirmed | state | [phone](v9.4/renders/08-browser/native-drive-paid-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-drive-paid-ipad-day.webp) · [web](v9.4/renders/08-browser/native-drive-paid-web-day.webp) · [night](v9.4/renders/08-browser/native-drive-paid-phone-night.webp) | L0662 L0612 |
| `native-order-confirmed` | Sample order confirmation | state | [phone](v9.4/renders/08-browser/native-order-confirmed-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-order-confirmed-ipad-day.webp) · [web](v9.4/renders/08-browser/native-order-confirmed-web-day.webp) · [night](v9.4/renders/08-browser/native-order-confirmed-phone-night.webp) | L0662 L0612 |
| `native-nursery` | Fieldwork Nursery | sample | [phone](v9.4/renders/08-browser/native-nursery-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-nursery-ipad-day.webp) · [web](v9.4/renders/08-browser/native-nursery-web-day.webp) · [night](v9.4/renders/08-browser/native-nursery-phone-night.webp) | L0612 L0662 |
| `native-browser-pip` | Picture-in-picture field film | screen | [phone](v9.4/renders/08-browser/native-browser-pip-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-browser-pip-ipad-day.webp) · [web](v9.4/renders/08-browser/native-browser-pip-web-day.webp) · [night](v9.4/renders/08-browser/native-browser-pip-phone-night.webp) | L0644 L0689 |
| `more-notebook` | Notebook | screen | [phone](v9.4/renders/08-browser/more-notebook-phone-day.webp) · [tablet](v9.4/renders/08-browser/more-notebook-ipad-day.webp) · [web](v9.4/renders/08-browser/more-notebook-web-day.webp) · [night](v9.4/renders/08-browser/more-notebook-phone-night.webp) | L0647 L0796 |
| `v9-b01-toolbar` | Browser page (frames `native-toolbar-ipad`, `native-toolbar-web`) | screen | [phone](v9.4/renders/08-browser/v9-b01-toolbar-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-toolbar-ipad-day.webp) · [web](v9.4/renders/08-browser/native-toolbar-web-day.webp) · [night](v9.4/renders/08-browser/v9-b01-toolbar-phone-night.webp) | L0617 L0602 |
| `v9-b02-omnibox` | Search or enter address (frames `native-address-ipad`, `native-address-web`) | screen | [phone](v9.4/renders/08-browser/v9-b02-omnibox-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-address-ipad-day.webp) · [web](v9.4/renders/08-browser/native-address-web-day.webp) · [night](v9.4/renders/08-browser/v9-b02-omnibox-phone-night.webp) | L0602 L0603 |
| `v9-b03-tab-switcher` | Tabs and groups (frames `native-personal-tabs-ipad`, `native-personal-tabs-web`) | screen | [phone](v9.4/renders/08-browser/v9-b03-tab-switcher-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-personal-tabs-ipad-day.webp) · [web](v9.4/renders/08-browser/native-personal-tabs-web-day.webp) · [night](v9.4/renders/08-browser/v9-b03-tab-switcher-phone-night.webp) | L0626 L0640 |
| `v9-b04-tab-list-search` | Search tabs | screen | [phone](v9.4/renders/08-browser/v9-b04-tab-list-search-phone-day.webp) · [night](v9.4/renders/08-browser/v9-b04-tab-list-search-phone-night.webp) | L0628 L0639 |
| `v9-b05-menu` | Browser menu (frames `native-browser-menu-ipad`, `native-browser-menu-web`) | screen | [phone](v9.4/renders/08-browser/v9-b05-menu-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-browser-menu-ipad-day.webp) · [web](v9.4/renders/08-browser/native-browser-menu-web-day.webp) · [night](v9.4/renders/08-browser/v9-b05-menu-phone-night.webp) | L0625 L0646 |
| `v9-b06-link-menu` | Link options | screen | [phone](v9.4/renders/08-browser/v9-b06-link-menu-phone-day.webp) · [night](v9.4/renders/08-browser/v9-b06-link-menu-phone-night.webp) | L0613 L0665 |
| `v9-b07-image-menu` | Image options | screen | [phone](v9.4/renders/08-browser/v9-b07-image-menu-phone-day.webp) · [night](v9.4/renders/08-browser/v9-b07-image-menu-phone-night.webp) | L0614 L0664 |
| `v9-b08-selection` | Text selection | screen | [phone](v9.4/renders/08-browser/v9-b08-selection-phone-day.webp) · [night](v9.4/renders/08-browser/v9-b08-selection-phone-night.webp) | L0615 L0729 |
| `v9-b09-translate` | Translate page | screen | [phone](v9.4/renders/08-browser/v9-b09-translate-phone-day.webp) · [night](v9.4/renders/08-browser/v9-b09-translate-phone-night.webp) | L0610 |
| `v9-b10-reader-listen` | Reader and Listen | screen | [phone](v9.4/renders/08-browser/v9-b10-reader-listen-phone-day.webp) · [night](v9.4/renders/08-browser/v9-b10-reader-listen-phone-night.webp) | L0611 L0688 |
| `v9-b11-site-info` | Site information (frames `native-site-info-ipad`, `native-site-info-web`) | screen | [phone](v9.4/renders/08-browser/v9-b11-site-info-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-site-info-ipad-day.webp) · [web](v9.4/renders/08-browser/native-site-info-web-day.webp) · [night](v9.4/renders/08-browser/v9-b11-site-info-phone-night.webp) | L0619 L0720 |
| `v9-b12-delete-data` | Delete browsing data (frames `native-history-clear-ipad`, `native-history-clear-web`) | screen | [phone](v9.4/renders/08-browser/v9-b12-delete-data-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-history-clear-ipad-day.webp) · [web](v9.4/renders/08-browser/native-history-clear-web-day.webp) · [night](v9.4/renders/08-browser/v9-b12-delete-data-phone-night.webp) | L0711 |
| `v9-b13-downloads` | Downloads (frames `native-downloads-ipad`, `native-downloads-web`) | screen | [phone](v9.4/renders/08-browser/v9-b13-downloads-phone-day.webp) · [tablet](v9.4/renders/08-browser/native-downloads-ipad-day.webp) · [web](v9.4/renders/08-browser/native-downloads-web-day.webp) · [night](v9.4/renders/08-browser/v9-b13-downloads-phone-night.webp) | L0676 L0684 L0690 |
| `v9-b14-settings-browser` | Browser settings | screen | [phone](v9.4/renders/08-browser/v9-b14-settings-browser-phone-day.webp) · [night](v9.4/renders/08-browser/v9-b14-settings-browser-phone-night.webp) | L0828 L0850 |
| `v9-b15-new-tab` | New tab (frames `life-browser-ipad`, `life-browser-web`) | screen | [phone](v9.4/renders/08-browser/v9-b15-new-tab-phone-day.webp) · [tablet](v9.4/renders/08-browser/life-browser-ipad-day.webp) · [web](v9.4/renders/08-browser/life-browser-web-day.webp) · [night](v9.4/renders/08-browser/v9-b15-new-tab-phone-night.webp) | L0601 L0625 |

### 09-security Security

7 families. Renders: `v9.4/renders/09-security/`. Sheets: [09-security-phone-day.jpg](v9.4/sheets/09-security-phone-day.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `settings-security` | Life security | screen | [phone](v9.4/renders/09-security/settings-security-phone-day.webp) · [tablet](v9.4/renders/09-security/settings-security-ipad-day.webp) · [web](v9.4/renders/09-security/settings-security-web-day.webp) · [night](v9.4/renders/09-security/settings-security-phone-night.webp) | L0705 L0720 |
| `sign-in` | Sign in | screen | [phone](v9.4/renders/09-security/sign-in-phone-day.webp) · [tablet](v9.4/renders/09-security/sign-in-ipad-day.webp) · [web](v9.4/renders/09-security/sign-in-web-day.webp) · [night](v9.4/renders/09-security/sign-in-phone-night.webp) | L0851 L0861 |
| `oauth-consent` | Authorization consent | screen | [phone](v9.4/renders/09-security/oauth-consent-phone-day.webp) · [tablet](v9.4/renders/09-security/oauth-consent-ipad-day.webp) · [web](v9.4/renders/09-security/oauth-consent-web-day.webp) · [night](v9.4/renders/09-security/oauth-consent-phone-night.webp) | L0878 L0898 |
| `settings-security-granted` | Security | state | [phone](v9.4/renders/09-security/settings-security-granted-phone-day.webp) · [tablet](v9.4/renders/09-security/settings-security-granted-ipad-day.webp) · [web](v9.4/renders/09-security/settings-security-granted-web-day.webp) · [night](v9.4/renders/09-security/settings-security-granted-phone-night.webp) | L0709 L0723 |
| `oauth-consent-ready` | Review Gmail access for Life Mail | sample | [phone](v9.4/renders/09-security/oauth-consent-ready-phone-day.webp) · [tablet](v9.4/renders/09-security/oauth-consent-ready-ipad-day.webp) · [web](v9.4/renders/09-security/oauth-consent-ready-web-day.webp) · [night](v9.4/renders/09-security/oauth-consent-ready-phone-night.webp) | L0719 L0816 |
| `oauth-consent-study` | Review Study tutor access | sample | [phone](v9.4/renders/09-security/oauth-consent-study-phone-day.webp) · [tablet](v9.4/renders/09-security/oauth-consent-study-ipad-day.webp) · [web](v9.4/renders/09-security/oauth-consent-study-web-day.webp) · [night](v9.4/renders/09-security/oauth-consent-study-phone-night.webp) | L0707 L0702 |
| `sign-in-provider` | Open the example workspace | state | [phone](v9.4/renders/09-security/sign-in-provider-phone-day.webp) · [tablet](v9.4/renders/09-security/sign-in-provider-ipad-day.webp) · [web](v9.4/renders/09-security/sign-in-provider-web-day.webp) · [night](v9.4/renders/09-security/sign-in-provider-phone-night.webp) | L0704 L0861 |

### 10-connections Connections

6 families. Renders: `v9.4/renders/10-connections/`. Sheets: [10-connections-phone-day.jpg](v9.4/sheets/10-connections-phone-day.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `settings-integrations` | Integrations and Connections | screen | [phone](v9.4/renders/10-connections/settings-integrations-phone-day.webp) · [tablet](v9.4/renders/10-connections/settings-integrations-ipad-day.webp) · [web](v9.4/renders/10-connections/settings-integrations-web-day.webp) · [night](v9.4/renders/10-connections/settings-integrations-phone-night.webp) | L0801 L0806 |
| `connections` | Connections | screen | [phone](v9.4/renders/10-connections/connections-phone-day.webp) · [tablet](v9.4/renders/10-connections/connections-ipad-day.webp) · [web](v9.4/renders/10-connections/connections-web-day.webp) · [night](v9.4/renders/10-connections/connections-phone-night.webp) | L0822 L0801 |
| `settings-integrations-connected` | Integrations | state | [phone](v9.4/renders/10-connections/settings-integrations-connected-phone-day.webp) · [tablet](v9.4/renders/10-connections/settings-integrations-connected-ipad-day.webp) · [web](v9.4/renders/10-connections/settings-integrations-connected-web-day.webp) · [night](v9.4/renders/10-connections/settings-integrations-connected-phone-night.webp) | L0805 L0764 |
| `settings-integrations-youtube` | Integrations | screen | [phone](v9.4/renders/10-connections/settings-integrations-youtube-phone-day.webp) · [tablet](v9.4/renders/10-connections/settings-integrations-youtube-ipad-day.webp) · [web](v9.4/renders/10-connections/settings-integrations-youtube-web-day.webp) · [night](v9.4/renders/10-connections/settings-integrations-youtube-phone-night.webp) | L0804 L0815 |
| `settings-integrations-arxiv` | Integrations | screen | [phone](v9.4/renders/10-connections/settings-integrations-arxiv-phone-day.webp) · [tablet](v9.4/renders/10-connections/settings-integrations-arxiv-ipad-day.webp) · [web](v9.4/renders/10-connections/settings-integrations-arxiv-web-day.webp) · [night](v9.4/renders/10-connections/settings-integrations-arxiv-phone-night.webp) | L0813 L0802 |
| `settings-integrations-github` | Integrations | screen | [phone](v9.4/renders/10-connections/settings-integrations-github-phone-day.webp) · [tablet](v9.4/renders/10-connections/settings-integrations-github-ipad-day.webp) · [web](v9.4/renders/10-connections/settings-integrations-github-web-day.webp) · [night](v9.4/renders/10-connections/settings-integrations-github-phone-night.webp) | L0803 L0814 |

### 11-settings-and-appearance Settings and Appearance

23 families. Renders: `v9.4/renders/11-settings-and-appearance/`. Sheets: [11-settings-and-appearance-phone-day-1.jpg](v9.4/sheets/11-settings-and-appearance-phone-day-1.jpg), [11-settings-and-appearance-phone-day-2.jpg](v9.4/sheets/11-settings-and-appearance-phone-day-2.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `settings` | Settings | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-phone-night.webp) | L0850 L0828 |
| `settings-appearance` | Appearance | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-appearance-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-appearance-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-appearance-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-appearance-phone-night.webp) | L0826 L0827 L0840 |
| `settings-beta` | Beta settings | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-beta-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-beta-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-beta-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-beta-phone-night.webp) | L0835 |
| `kit` | Component kit | kit | [phone](v9.4/renders/11-settings-and-appearance/kit-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/kit-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/kit-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/kit-phone-night.webp) | L0857 L0826 |
| `not-found` | Page not found | state | [phone](v9.4/renders/11-settings-and-appearance/not-found-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/not-found-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/not-found-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/not-found-phone-night.webp) | L0870 L0892 |
| `settings-study` | Study settings | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-study-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-study-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-study-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-study-phone-night.webp) | L0833 L0830 |
| `settings-study-advanced` | Advanced study | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-study-advanced-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-study-advanced-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-study-advanced-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-study-advanced-phone-night.webp) | L0847 |
| `settings-tutor` | Tutor settings | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-tutor-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-tutor-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-tutor-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-tutor-phone-night.webp) | L0834 L0816 |
| `settings-data` | Data and account | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-data-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-data-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-data-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-data-phone-night.webp) | L0838 L0836 |
| `settings-planning` | Planning | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-planning-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-planning-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-planning-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-planning-phone-night.webp) | L0832 L0848 |
| `settings-advanced` | Advanced settings | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-advanced-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-advanced-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-advanced-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-advanced-phone-night.webp) | L0846 L0835 |
| `settings-reminders` | Reminders | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-reminders-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-reminders-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-reminders-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-reminders-phone-night.webp) | L0829 L0849 |
| `settings-subjects` | Subjects | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-subjects-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-subjects-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-subjects-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-subjects-phone-night.webp) | L0831 L0845 |
| `settings-tutor-connect` | Tutor · Connector setup | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-tutor-connect-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-tutor-connect-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-tutor-connect-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-tutor-connect-phone-night.webp) | L0852 L0841 |
| `settings-capacity` | Planning · Weekly study capacity | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-capacity-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-capacity-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-capacity-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-capacity-phone-night.webp) | L0830 L0832 |
| `settings-study-goal` | Planning · Study goal | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-study-goal-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-study-goal-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-study-goal-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-study-goal-phone-night.webp) | L0833 L0848 |
| `settings-subject-analysis` | Subjects · Analysis | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-subject-analysis-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-subject-analysis-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-subject-analysis-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-subject-analysis-phone-night.webp) | L0842 L0201 |
| `settings-subject-topology` | Subjects · Topology | sample | [phone](v9.4/renders/11-settings-and-appearance/settings-subject-topology-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-subject-topology-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-subject-topology-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-subject-topology-phone-night.webp) | L0843 L0245 |
| `settings-subject-algebra` | Subjects · Linear Algebra | sample | [phone](v9.4/renders/11-settings-and-appearance/settings-subject-algebra-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-subject-algebra-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-subject-algebra-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-subject-algebra-phone-night.webp) | L0844 L0251 |
| `settings-subject-new` | Subjects · New subject | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-subject-new-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-subject-new-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-subject-new-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-subject-new-phone-night.webp) | L0845 L0866 |
| `settings-backup` | Data · Backup preview | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-backup-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-backup-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-backup-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-backup-phone-night.webp) | L0836 L0819 |
| `settings-capture-token` | Data · Capture token | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-capture-token-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-capture-token-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-capture-token-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-capture-token-phone-night.webp) | L0837 L0820 |
| `settings-delete` | Data · Review account deletion | screen | [phone](v9.4/renders/11-settings-and-appearance/settings-delete-phone-day.webp) · [tablet](v9.4/renders/11-settings-and-appearance/settings-delete-ipad-day.webp) · [web](v9.4/renders/11-settings-and-appearance/settings-delete-web-day.webp) · [night](v9.4/renders/11-settings-and-appearance/settings-delete-phone-night.webp) | L0839 |

### 12-components Components

8 families. Renders: `v9.4/renders/12-components/`. Sheets: [12-components-phone-day.jpg](v9.4/sheets/12-components-phone-day.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `components-default` | Components · Default | kit | [phone](v9.4/renders/12-components/components-default-phone-day.webp) · [tablet](v9.4/renders/12-components/components-default-ipad-day.webp) · [web](v9.4/renders/12-components/components-default-web-day.webp) · [night](v9.4/renders/12-components/components-default-phone-night.webp) | L0881 L0897 |
| `components-pressed` | Components · Pressed | kit | [phone](v9.4/renders/12-components/components-pressed-phone-day.webp) · [tablet](v9.4/renders/12-components/components-pressed-ipad-day.webp) · [web](v9.4/renders/12-components/components-pressed-web-day.webp) · [night](v9.4/renders/12-components/components-pressed-phone-night.webp) | L0879 L0889 |
| `components-disabled` | Components · Disabled | kit | [phone](v9.4/renders/12-components/components-disabled-phone-day.webp) · [tablet](v9.4/renders/12-components/components-disabled-ipad-day.webp) · [web](v9.4/renders/12-components/components-disabled-web-day.webp) · [night](v9.4/renders/12-components/components-disabled-phone-night.webp) | L0880 L0888 |
| `components-empty` | Components · Empty | kit | [phone](v9.4/renders/12-components/components-empty-phone-day.webp) · [tablet](v9.4/renders/12-components/components-empty-ipad-day.webp) · [web](v9.4/renders/12-components/components-empty-web-day.webp) · [night](v9.4/renders/12-components/components-empty-phone-night.webp) | L0876 L0882 |
| `components-loading` | Components · Loading | kit | [phone](v9.4/renders/12-components/components-loading-phone-day.webp) · [tablet](v9.4/renders/12-components/components-loading-ipad-day.webp) · [web](v9.4/renders/12-components/components-loading-web-day.webp) · [night](v9.4/renders/12-components/components-loading-phone-night.webp) | L0877 L0893 |
| `components-error` | Components · Error | kit | [phone](v9.4/renders/12-components/components-error-phone-day.webp) · [tablet](v9.4/renders/12-components/components-error-ipad-day.webp) · [web](v9.4/renders/12-components/components-error-web-day.webp) · [night](v9.4/renders/12-components/components-error-phone-night.webp) | L0878 L0894 L0899 |
| `components-shell` | Shell components · handset dock | kit | [phone](v9.4/renders/12-components/components-shell-phone-day.webp) · [tablet](v9.4/renders/12-components/components-shell-ipad-day.webp) · [web](v9.4/renders/12-components/components-shell-web-day.webp) · [night](v9.4/renders/12-components/components-shell-phone-night.webp) | L0900 |
| `components-today-feedback` | Today feedback and Morning brief | kit | [phone](v9.4/renders/12-components/components-today-feedback-phone-day.webp) · [tablet](v9.4/renders/12-components/components-today-feedback-ipad-day.webp) · [web](v9.4/renders/12-components/components-today-feedback-web-day.webp) · [night](v9.4/renders/12-components/components-today-feedback-phone-night.webp) | L0896 L0886 |

### 13-new-suggested-features New suggested features

2 families. Renders: `v9.4/renders/13-new-suggested-features/`. Sheets: [13-new-suggested-features-phone-day.jpg](v9.4/sheets/13-new-suggested-features-phone-day.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `product-planning-goals` | Suggested · Study goals | screen | [phone](v9.4/renders/13-new-suggested-features/product-planning-goals-phone-day.webp) · [tablet](v9.4/renders/13-new-suggested-features/product-planning-goals-ipad-day.webp) · [web](v9.4/renders/13-new-suggested-features/product-planning-goals-web-day.webp) · [night](v9.4/renders/13-new-suggested-features/product-planning-goals-phone-night.webp) | L0380 L0395 |
| `product-planning-goal-edit` | Suggested · Study goal editor | screen | [phone](v9.4/renders/13-new-suggested-features/product-planning-goal-edit-phone-day.webp) · [tablet](v9.4/renders/13-new-suggested-features/product-planning-goal-edit-ipad-day.webp) · [web](v9.4/renders/13-new-suggested-features/product-planning-goal-edit-web-day.webp) · [night](v9.4/renders/13-new-suggested-features/product-planning-goal-edit-phone-night.webp) | L0388 L0394 |

### 14-companion Companion

15 families. Renders: `v9.4/renders/14-companion/`. Sheets: [14-companion-phone-day-1.jpg](v9.4/sheets/14-companion-phone-day-1.jpg), [14-companion-phone-day-2.jpg](v9.4/sheets/14-companion-phone-day-2.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `v9-c01-companion-live` | Live Companion (frames `native-ask-attached-ipad`, `native-ask-attached-web`) | screen | [phone](v9.4/renders/14-companion/v9-c01-companion-live-phone-day.webp) · [tablet](v9.4/renders/14-companion/native-ask-attached-ipad-day.webp) · [web](v9.4/renders/14-companion/native-ask-attached-web-day.webp) · [night](v9.4/renders/14-companion/v9-c01-companion-live-phone-night.webp) | L0727 L0734 |
| `v9-c02-companion-handoff` | Companion hand-off (frames `native-ask-providers-ipad`, `native-ask-providers-web`) | screen | [phone](v9.4/renders/14-companion/v9-c02-companion-handoff-phone-day.webp) · [tablet](v9.4/renders/14-companion/native-ask-providers-ipad-day.webp) · [web](v9.4/renders/14-companion/native-ask-providers-web-day.webp) · [night](v9.4/renders/14-companion/v9-c02-companion-handoff-phone-night.webp) | L0732 L0841 |
| `v9-c03-pick-element` | Share page selection | screen | [phone](v9.4/renders/14-companion/v9-c03-pick-element-phone-day.webp) · [night](v9.4/renders/14-companion/v9-c03-pick-element-phone-night.webp) | L0728 |
| `v9-c04-draw` | Draw to ask | screen | [phone](v9.4/renders/14-companion/v9-c04-draw-phone-day.webp) · [night](v9.4/renders/14-companion/v9-c04-draw-phone-night.webp) | L0729 |
| `v9-c05-draw-sent` | Shared drawing | state | [phone](v9.4/renders/14-companion/v9-c05-draw-sent-phone-day.webp) · [night](v9.4/renders/14-companion/v9-c05-draw-sent-phone-night.webp) | L0730 |
| `v9-c06-claude-marks` | Claude’s page marks | screen | [phone](v9.4/renders/14-companion/v9-c06-claude-marks-phone-day.webp) · [night](v9.4/renders/14-companion/v9-c06-claude-marks-phone-night.webp) | L0731 |
| `v9-c07-drive-band` | Claude driving (frames `native-drive-ipad`, `native-drive-web`) | screen | [phone](v9.4/renders/14-companion/v9-c07-drive-band-phone-day.webp) · [tablet](v9.4/renders/14-companion/native-drive-ipad-day.webp) · [web](v9.4/renders/14-companion/native-drive-web-day.webp) · [night](v9.4/renders/14-companion/v9-c07-drive-band-phone-night.webp) | L0749 L0724 |
| `v9-c08-save-options` | Save lecture video | screen | [phone](v9.4/renders/14-companion/v9-c08-save-options-phone-day.webp) · [night](v9.4/renders/14-companion/v9-c08-save-options-phone-night.webp) | L0694 L0750 |
| `v9-c09-save-streamed` | Save streamed video | state | [phone](v9.4/renders/14-companion/v9-c09-save-streamed-phone-day.webp) · [night](v9.4/renders/14-companion/v9-c09-save-streamed-phone-night.webp) | L0747 L0884 |
| `v9-c10-image-provenance` | Image sources | screen | [phone](v9.4/renders/14-companion/v9-c10-image-provenance-phone-day.webp) · [night](v9.4/renders/14-companion/v9-c10-image-provenance-phone-night.webp) | L0736 L0696 |
| `v9-c11-image-person` | Image privacy | screen | [phone](v9.4/renders/14-companion/v9-c11-image-person-phone-day.webp) · [night](v9.4/renders/14-companion/v9-c11-image-person-phone-night.webp) | L0737 L0708 |
| `v9-c12-research-setup` | Start research | screen | [phone](v9.4/renders/14-companion/v9-c12-research-setup-phone-day.webp) · [night](v9.4/renders/14-companion/v9-c12-research-setup-phone-night.webp) | L0738 L0745 |
| `v9-c13-research-running` | Research in progress | screen | [phone](v9.4/renders/14-companion/v9-c13-research-running-phone-day.webp) · [night](v9.4/renders/14-companion/v9-c13-research-running-phone-night.webp) | L0739 L0743 |
| `v9-c14-research-report` | Research report | screen | [phone](v9.4/renders/14-companion/v9-c14-research-report-phone-day.webp) · [night](v9.4/renders/14-companion/v9-c14-research-report-phone-night.webp) | L0726 L0742 L0740 |
| `v9-c15-tablet-companion` | Companion side panel | screen | [tablet](v9.4/renders/14-companion/v9-c15-tablet-companion-ipad-day.webp) | L0746 L0734 |

### 15-mini-browser Mini browser

7 families. Renders: `v9.4/renders/15-mini-browser/`. Sheets: [15-mini-browser-phone-day.jpg](v9.4/sheets/15-mini-browser-phone-day.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `v9-m01-tutor-docked` | Tutor · Docked browser | screen | [phone](v9.4/renders/15-mini-browser/v9-m01-tutor-docked-phone-day.webp) · [night](v9.4/renders/15-mini-browser/v9-m01-tutor-docked-phone-night.webp) | L0632 |
| `v9-m02-reader-floating` | Reader · Floating browser | screen | [phone](v9.4/renders/15-mini-browser/v9-m02-reader-floating-phone-day.webp) · [night](v9.4/renders/15-mini-browser/v9-m02-reader-floating-phone-night.webp) | L0630 |
| `v9-m03-bubble` | Minimised browser | screen | [phone](v9.4/renders/15-mini-browser/v9-m03-bubble-phone-day.webp) · [night](v9.4/renders/15-mini-browser/v9-m03-bubble-phone-night.webp) | L0633 |
| `v9-m04-docked-keyboard` | Tutor · Keyboard open | screen | [phone](v9.4/renders/15-mini-browser/v9-m04-docked-keyboard-phone-day.webp) · [night](v9.4/renders/15-mini-browser/v9-m04-docked-keyboard-phone-night.webp) | L0634 |
| `v9-m05-mini-menu` | Mini browser options | screen | [phone](v9.4/renders/15-mini-browser/v9-m05-mini-menu-phone-day.webp) · [night](v9.4/renders/15-mini-browser/v9-m05-mini-menu-phone-night.webp) | L0635 |
| `v9-m06-tablet-side` | Reader · Side browser | screen | [tablet](v9.4/renders/15-mini-browser/v9-m06-tablet-side-ipad-day.webp) | L0636 L0746 |
| `v9-m07-desktop-popout` | Tutor · Pop-out window | screen | [web](v9.4/renders/15-mini-browser/v9-m07-desktop-popout-web-day.webp) | L0637 L0648 |

### 16-lemma-bar Lemma bar

5 families. Renders: `v9.4/renders/16-lemma-bar/`. Sheets: [16-lemma-bar-phone-day.jpg](v9.4/sheets/16-lemma-bar-phone-day.jpg).

| Family | Screen | Kind | Renders | Art |
| --- | --- | --- | --- | --- |
| `v9-s01-lemmabar-empty` | Search Lemma (frames `v9-s07-desktop-bar-web`) | screen | [phone](v9.4/renders/16-lemma-bar/v9-s01-lemmabar-empty-phone-day.webp) · [web](v9.4/renders/16-lemma-bar/v9-s07-desktop-bar-web-day.webp) · [night](v9.4/renders/16-lemma-bar/v9-s01-lemmabar-empty-phone-night.webp) | L0867 L0853 |
| `v9-s02-money-answer` | Money search | screen | [phone](v9.4/renders/16-lemma-bar/v9-s02-money-answer-phone-day.webp) · [night](v9.4/renders/16-lemma-bar/v9-s02-money-answer-phone-night.webp) | L0478 L0480 |
| `v9-s03-saved-links` | Saved links search | screen | [phone](v9.4/renders/16-lemma-bar/v9-s03-saved-links-phone-day.webp) · [night](v9.4/renders/16-lemma-bar/v9-s03-saved-links-phone-night.webp) | L0651 L0674 |
| `v9-s04-command` | Commands | screen | [phone](v9.4/renders/16-lemma-bar/v9-s04-command-phone-day.webp) · [night](v9.4/renders/16-lemma-bar/v9-s04-command-phone-night.webp) | L0867 L0883 |
| `v9-s05-answer` | Search answer | screen | [phone](v9.4/renders/16-lemma-bar/v9-s05-answer-phone-day.webp) · [night](v9.4/renders/16-lemma-bar/v9-s05-answer-phone-night.webp) | L0756 L0832 |

## Calendar

Calendar has no section of its own in v9.4: its views sit in Today, and the planner in Study. v11 made it a hub (C1 to C5). Calendar v10 offers 40 concepts with five alternatives each and one recommended pick per concept.

**v9.4 calendar and planning families**

| Family | Section | Screen | Phone render |
| --- | --- | --- | --- |
| `calendar` | Today | Calendar | [phone](v9.4/renders/01-today/calendar-phone-day.webp) |
| `calendar-week` | Today | Calendar · Week | [phone](v9.4/renders/01-today/calendar-week-phone-day.webp) |
| `calendar-month` | Today | Calendar · Month | [phone](v9.4/renders/01-today/calendar-month-phone-day.webp) |
| `calendar-agenda` | Today | Calendar · Agenda | [phone](v9.4/renders/01-today/calendar-agenda-phone-day.webp) |
| `calendar-block-new` | Today | Calendar · New time block | [phone](v9.4/renders/01-today/calendar-block-new-phone-day.webp) |
| `calendar-block-detail` | Today | Calendar · Edit time block | [phone](v9.4/renders/01-today/calendar-block-detail-phone-day.webp) |
| `calendar-block-delete` | Today | Calendar · Delete time block | [phone](v9.4/renders/01-today/calendar-block-delete-phone-day.webp) |
| `calendar-planner` | Study | Calendar · Planner | [phone](v9.4/renders/02-study/calendar-planner-phone-day.webp) |
| `today-morning-brief` | Today | Morning brief | [phone](v9.4/renders/01-today/today-morning-brief-phone-day.webp) |
| `capture-block` | Today | Capture · Time block | [phone](v9.4/renders/01-today/capture-block-phone-day.webp) |
| `close-day` | Today | Close the day | [phone](v9.4/renders/01-today/close-day-phone-day.webp) |
| `week` | Study | Week | [phone](v9.4/renders/02-study/week-phone-day.webp) |
| `settings-planning` | Settings and Appearance | Planning | [phone](v9.4/renders/11-settings-and-appearance/settings-planning-phone-day.webp) |
| `settings-capacity` | Settings and Appearance | Planning · Weekly study capacity | [phone](v9.4/renders/11-settings-and-appearance/settings-capacity-phone-day.webp) |

**v11 calendar picks** (refined v9.4 views): [c1-calendar-day.png](v11/screens/c1-calendar-day.png), [c2-calendar-week.png](v11/screens/c2-calendar-week.png), [c3-calendar-month.png](v11/screens/c3-calendar-month.png), [c4-calendar-agenda.png](v11/screens/c4-calendar-agenda.png), [c5-calendar-new-block-sheet.png](v11/screens/c5-calendar-new-block-sheet.png).

**Calendar v10: the 40 concepts and the recommended route.** Recommended renders are in `calendar-v10/recommended/` (`<frame>-day.webp`, phone also `-night.webp`); sheets: [1](calendar-v10/recommended/calendar-v10-recommended-phone-day-1.jpg), [2](calendar-v10/recommended/calendar-v10-recommended-phone-day-2.jpg), [3](calendar-v10/recommended/calendar-v10-recommended-phone-day-3.jpg), [4](calendar-v10/recommended/calendar-v10-recommended-phone-day-4.jpg). Every variant has pages `calendar-v10/frames/{day,night}/cal10-<NN>-<slug>-<v>-{phone,ipad,web}.html` and thumbnails `calendar-v10/frames/thumbnails/<NN>-<v>-{phone,ipad,web}-{day,night}.webp`. Rationale for every variant: `CONCEPTS.json`.

| # | Concept | Group | Recommended | Recommended frames (phone) | Other variants |
| --- | --- | --- | --- | --- | --- |
| 01 | Day plan | Calendar essentials | **A · Time marks** | `cal10-01-day-plan-a-phone` [day](calendar-v10/recommended/cal10-01-day-plan-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-01-day-plan-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-01-day-plan-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-01-day-plan-a-web-day.webp) | B Study dial ([thumb](calendar-v10/frames/thumbnails/01-b-phone-day.webp)); C Daybook ([thumb](calendar-v10/frames/thumbnails/01-c-phone-day.webp)); D Dayparts ([thumb](calendar-v10/frames/thumbnails/01-d-phone-day.webp)); E Next up ([thumb](calendar-v10/frames/thumbnails/01-e-phone-day.webp)) |
| 02 | Rolling three days | Calendar essentials | **A · Three columns** | `cal10-02-rolling-three-days-a-phone` [day](calendar-v10/recommended/cal10-02-rolling-three-days-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-02-rolling-three-days-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-02-rolling-three-days-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-02-rolling-three-days-a-web-day.webp) | B Contact sheet ([thumb](calendar-v10/frames/thumbnails/02-b-phone-day.webp)); C Rolling strip ([thumb](calendar-v10/frames/thumbnails/02-c-phone-day.webp)); D Day index ([thumb](calendar-v10/frames/thumbnails/02-d-phone-day.webp)); E Gaps ([thumb](calendar-v10/frames/thumbnails/02-e-phone-day.webp)) |
| 03 | Week board | Calendar essentials | **A · Weekly grid** | `cal10-03-week-board-a-phone` [day](calendar-v10/recommended/cal10-03-week-board-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-03-week-board-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-03-week-board-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-03-week-board-a-web-day.webp) | B Week ledger ([thumb](calendar-v10/frames/thumbnails/03-b-phone-day.webp)); C Subject lanes ([thumb](calendar-v10/frames/thumbnails/03-c-phone-day.webp)); D Week foldout ([thumb](calendar-v10/frames/thumbnails/03-d-phone-day.webp)); E Week ribbon ([thumb](calendar-v10/frames/thumbnails/03-e-phone-day.webp)) |
| 04 | Month overview | Calendar essentials | **A · Month pages** | `cal10-04-month-overview-a-phone` [day](calendar-v10/recommended/cal10-04-month-overview-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-04-month-overview-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-04-month-overview-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-04-month-overview-a-web-day.webp) | B Monthly index ([thumb](calendar-v10/frames/thumbnails/04-b-phone-day.webp)); C Study heatmap ([thumb](calendar-v10/frames/thumbnails/04-c-phone-day.webp)); D Week bands ([thumb](calendar-v10/frames/thumbnails/04-d-phone-day.webp)); E Deadline map ([thumb](calendar-v10/frames/thumbnails/04-e-phone-day.webp)) |
| 05 | Agenda | Calendar essentials | **C · Free intervals** | `cal10-05-agenda-c-phone` [day](calendar-v10/recommended/cal10-05-agenda-c-phone-day.webp) · [night](calendar-v10/recommended/cal10-05-agenda-c-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-05-agenda-c-ipad-day.webp) · [web](calendar-v10/recommended/cal10-05-agenda-c-web-day.webp) | A Date spine ([thumb](calendar-v10/frames/thumbnails/05-a-phone-day.webp)); B Time ledger ([thumb](calendar-v10/frames/thumbnails/05-b-phone-day.webp)); D Path index ([thumb](calendar-v10/frames/thumbnails/05-d-phone-day.webp)); E Day cards ([thumb](calendar-v10/frames/thumbnails/05-e-phone-day.webp)) |
| 06 | Jump to date | Calendar essentials | **A · Month picker** | `cal10-06-jump-to-date-a-phone` [day](calendar-v10/recommended/cal10-06-jump-to-date-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-06-jump-to-date-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-06-jump-to-date-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-06-jump-to-date-a-web-day.webp) | B Year index ([thumb](calendar-v10/frames/thumbnails/06-b-phone-day.webp)); C Type a date ([thumb](calendar-v10/frames/thumbnails/06-c-phone-day.webp)); D Week navigator ([thumb](calendar-v10/frames/thumbnails/06-d-phone-day.webp)); E Offset ruler ([thumb](calendar-v10/frames/thumbnails/06-e-phone-day.webp)) |
| 07 | Create a time block | Calendar essentials | **A · Paint time** | `cal10-07-create-block-a-phone` [day](calendar-v10/recommended/cal10-07-create-block-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-07-create-block-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-07-create-block-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-07-create-block-a-web-day.webp) | B Quick capture ([thumb](calendar-v10/frames/thumbnails/07-b-phone-day.webp)); C Time form ([thumb](calendar-v10/frames/thumbnails/07-c-phone-day.webp)); D Use a gap ([thumb](calendar-v10/frames/thumbnails/07-d-phone-day.webp)); E From a template ([thumb](calendar-v10/frames/thumbnails/07-e-phone-day.webp)) |
| 08 | Move a block | Calendar essentials | **A · Ghost and drop** | `cal10-08-move-block-a-phone` [day](calendar-v10/recommended/cal10-08-move-block-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-08-move-block-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-08-move-block-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-08-move-block-a-web-day.webp) | B Destination list ([thumb](calendar-v10/frames/thumbnails/08-b-phone-day.webp)); C Time nudge ([thumb](calendar-v10/frames/thumbnails/08-c-phone-day.webp)); D Across dates ([thumb](calendar-v10/frames/thumbnails/08-d-phone-day.webp)); E Before/after ([thumb](calendar-v10/frames/thumbnails/08-e-phone-day.webp)) |
| 09 | Resize duration | Calendar essentials | **A · Edge handles** | `cal10-09-resize-duration-a-phone` [day](calendar-v10/recommended/cal10-09-resize-duration-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-09-resize-duration-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-09-resize-duration-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-09-resize-duration-a-web-day.webp) | B Duration presets ([thumb](calendar-v10/frames/thumbnails/09-b-phone-day.webp)); C Endpoint form ([thumb](calendar-v10/frames/thumbnails/09-c-phone-day.webp)); D Boundary ruler ([thumb](calendar-v10/frames/thumbnails/09-d-phone-day.webp)); E Fit the gap ([thumb](calendar-v10/frames/thumbnails/09-e-phone-day.webp)) |
| 10 | Duplicate a block | Calendar essentials | **B · Copy to dates** | `cal10-10-duplicate-block-b-phone` [day](calendar-v10/recommended/cal10-10-duplicate-block-b-phone-day.webp) · [night](calendar-v10/recommended/cal10-10-duplicate-block-b-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-10-duplicate-block-b-ipad-day.webp) · [web](calendar-v10/recommended/cal10-10-duplicate-block-b-web-day.webp) | A Place a copy ([thumb](calendar-v10/frames/thumbnails/10-a-phone-day.webp)); C Copy and adjust ([thumb](calendar-v10/frames/thumbnails/10-c-phone-day.webp)); D One-week offset ([thumb](calendar-v10/frames/thumbnails/10-d-phone-day.webp)); E Linked material ([thumb](calendar-v10/frames/thumbnails/10-e-phone-day.webp)) |
| 11 | Delete and undo | Calendar essentials | **A · Review sheet** | `cal10-11-delete-undo-a-phone` [day](calendar-v10/recommended/cal10-11-delete-undo-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-11-delete-undo-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-11-delete-undo-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-11-delete-undo-a-web-day.webp) | B Before and after ([thumb](calendar-v10/frames/thumbnails/11-b-phone-day.webp)); C Agenda removal ([thumb](calendar-v10/frames/thumbnails/11-c-phone-day.webp)); D Link impact ([thumb](calendar-v10/frames/thumbnails/11-d-phone-day.webp)); E Activity history ([thumb](calendar-v10/frames/thumbnails/11-e-phone-day.webp)) |
| 12 | Repeat pattern | Calendar essentials | **D · Term planner** | `cal10-12-repeat-pattern-d-phone` [day](calendar-v10/recommended/cal10-12-repeat-pattern-d-phone-day.webp) · [night](calendar-v10/recommended/cal10-12-repeat-pattern-d-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-12-repeat-pattern-d-ipad-day.webp) · [web](calendar-v10/recommended/cal10-12-repeat-pattern-d-web-day.webp) | A Weekly rhythm ([thumb](calendar-v10/frames/thumbnails/12-a-phone-day.webp)); B Rule sentence ([thumb](calendar-v10/frames/thumbnails/12-b-phone-day.webp)); C Month positions ([thumb](calendar-v10/frames/thumbnails/12-c-phone-day.webp)); E Interval weeks ([thumb](calendar-v10/frames/thumbnails/12-e-phone-day.webp)) |
| 13 | Recurring edit scope | Calendar essentials | **B · Series timeline** | `cal10-13-recurring-edit-scope-b-phone` [day](calendar-v10/recommended/cal10-13-recurring-edit-scope-b-phone-day.webp) · [night](calendar-v10/recommended/cal10-13-recurring-edit-scope-b-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-13-recurring-edit-scope-b-ipad-day.webp) · [web](calendar-v10/recommended/cal10-13-recurring-edit-scope-b-web-day.webp) | A Scope list ([thumb](calendar-v10/frames/thumbnails/13-a-phone-day.webp)); C Date ledger ([thumb](calendar-v10/frames/thumbnails/13-c-phone-day.webp)); D Change from here ([thumb](calendar-v10/frames/thumbnails/13-d-phone-day.webp)); E Exception sheet ([thumb](calendar-v10/frames/thumbnails/13-e-phone-day.webp)) |
| 14 | Block details | Calendar essentials | **B · Study dossier** | `cal10-14-block-details-b-phone` [day](calendar-v10/recommended/cal10-14-block-details-b-phone-day.webp) · [night](calendar-v10/recommended/cal10-14-block-details-b-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-14-block-details-b-ipad-day.webp) · [web](calendar-v10/recommended/cal10-14-block-details-b-web-day.webp) | A Anchored detail ([thumb](calendar-v10/frames/thumbnails/14-a-phone-day.webp)); C Quick edit rows ([thumb](calendar-v10/frames/thumbnails/14-c-phone-day.webp)); D Status board ([thumb](calendar-v10/frames/thumbnails/14-d-phone-day.webp)); E Linked work ([thumb](calendar-v10/frames/thumbnails/14-e-phone-day.webp)) |
| 15 | Task inbox placement | Study planning | **A · Dock and drop** | `cal10-15-task-inbox-placement-a-phone` [day](calendar-v10/recommended/cal10-15-task-inbox-placement-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-15-task-inbox-placement-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-15-task-inbox-placement-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-15-task-inbox-placement-a-web-day.webp) | B Opening first ([thumb](calendar-v10/frames/thumbnails/15-b-phone-day.webp)); C Inbox ledger ([thumb](calendar-v10/frames/thumbnails/15-c-phone-day.webp)); D Single task ([thumb](calendar-v10/frames/thumbnails/15-d-phone-day.webp)); E Time ruler ([thumb](calendar-v10/frames/thumbnails/15-e-phone-day.webp)) |
| 16 | Morning planning ritual | Study planning | **B · Working sheet** | `cal10-16-morning-planning-b-phone` [day](calendar-v10/recommended/cal10-16-morning-planning-b-phone-day.webp) · [night](calendar-v10/recommended/cal10-16-morning-planning-b-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-16-morning-planning-b-ipad-day.webp) · [web](calendar-v10/recommended/cal10-16-morning-planning-b-web-day.webp) | A Guided journal ([thumb](calendar-v10/frames/thumbnails/16-a-phone-day.webp)); C Day sketch ([thumb](calendar-v10/frames/thumbnails/16-c-phone-day.webp)); D Time budget ([thumb](calendar-v10/frames/thumbnails/16-d-phone-day.webp)); E First move ([thumb](calendar-v10/frames/thumbnails/16-e-phone-day.webp)) |
| 17 | Provisional timeboxing | Study planning | **A · Tracing paper** | `cal10-17-provisional-timeboxing-a-phone` [day](calendar-v10/recommended/cal10-17-provisional-timeboxing-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-17-provisional-timeboxing-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-17-provisional-timeboxing-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-17-provisional-timeboxing-a-web-day.webp) | B Candidate times ([thumb](calendar-v10/frames/thumbnails/17-b-phone-day.webp)); C Before and after ([thumb](calendar-v10/frames/thumbnails/17-c-phone-day.webp)); D Rolling playlist ([thumb](calendar-v10/frames/thumbnails/17-d-phone-day.webp)); E Session record ([thumb](calendar-v10/frames/thumbnails/17-e-phone-day.webp)) |
| 18 | Batch study slot | Study planning | **C · Sequence ribbon** | `cal10-18-batch-study-slot-c-phone` [day](calendar-v10/recommended/cal10-18-batch-study-slot-c-phone-day.webp) · [night](calendar-v10/recommended/cal10-18-batch-study-slot-c-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-18-batch-study-slot-c-ipad-day.webp) · [web](calendar-v10/recommended/cal10-18-batch-study-slot-c-web-day.webp) | A Study tray ([thumb](calendar-v10/frames/thumbnails/18-a-phone-day.webp)); B Minute ledger ([thumb](calendar-v10/frames/thumbnails/18-b-phone-day.webp)); D Slot notebook ([thumb](calendar-v10/frames/thumbnails/18-d-phone-day.webp)); E Finish line ([thumb](calendar-v10/frames/thumbnails/18-e-phone-day.webp)) |
| 19 | Split a long task | Study planning | **E · Piece by piece** | `cal10-19-split-long-task-e-phone` [day](calendar-v10/recommended/cal10-19-split-long-task-e-phone-day.webp) · [night](calendar-v10/recommended/cal10-19-split-long-task-e-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-19-split-long-task-e-ipad-day.webp) · [web](calendar-v10/recommended/cal10-19-split-long-task-e-web-day.webp) | A Session strips ([thumb](calendar-v10/frames/thumbnails/19-a-phone-day.webp)); B Folded week ([thumb](calendar-v10/frames/thumbnails/19-b-phone-day.webp)); C Plan comparison ([thumb](calendar-v10/frames/thumbnails/19-c-phone-day.webp)); D Task account ([thumb](calendar-v10/frames/thumbnails/19-d-phone-day.webp)) |
| 20 | Weekly objective allocation | Study planning | **A · Week canvas** | `cal10-20-weekly-objective-allocation-a-phone` [day](calendar-v10/recommended/cal10-20-weekly-objective-allocation-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-20-weekly-objective-allocation-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-20-weekly-objective-allocation-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-20-weekly-objective-allocation-a-web-day.webp) | B Objective ledger ([thumb](calendar-v10/frames/thumbnails/20-b-phone-day.webp)); C Milestone book ([thumb](calendar-v10/frames/thumbnails/20-c-phone-day.webp)); D Day weights ([thumb](calendar-v10/frames/thumbnails/20-d-phone-day.webp)); E Allocation queue ([thumb](calendar-v10/frames/thumbnails/20-e-phone-day.webp)) |
| 21 | Energy budget | Study capacity | **A · Effort account** | `cal10-21-energy-budget-a-phone` [day](calendar-v10/recommended/cal10-21-energy-budget-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-21-energy-budget-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-21-energy-budget-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-21-energy-budget-a-web-day.webp) | B Day rhythm ([thumb](calendar-v10/frames/thumbnails/21-b-phone-day.webp)); C Choose by effort ([thumb](calendar-v10/frames/thumbnails/21-c-phone-day.webp)); D Capacity dial ([thumb](calendar-v10/frames/thumbnails/21-d-phone-day.webp)); E Study and recovery ([thumb](calendar-v10/frames/thumbnails/21-e-phone-day.webp)) |
| 22 | Protect recurring focus | Focus planning | **A · Weekly footprint** | `cal10-22-protect-recurring-focus-a-phone` [day](calendar-v10/recommended/cal10-22-protect-recurring-focus-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-22-protect-recurring-focus-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-22-protect-recurring-focus-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-22-protect-recurring-focus-a-web-day.webp) | B Rule card ([thumb](calendar-v10/frames/thumbnails/22-b-phone-day.webp)); C Protection ledger ([thumb](calendar-v10/frames/thumbnails/22-c-phone-day.webp)); D Target meter ([thumb](calendar-v10/frames/thumbnails/22-d-phone-day.webp)); E Change proof ([thumb](calendar-v10/frames/thumbnails/22-e-phone-day.webp)) |
| 23 | Replan after interruption | Study recovery | **C · Recovery note** | `cal10-23-replan-interruption-c-phone` [day](calendar-v10/recommended/cal10-23-replan-interruption-c-phone-day.webp) · [night](calendar-v10/recommended/cal10-23-replan-interruption-c-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-23-replan-interruption-c-ipad-day.webp) · [web](calendar-v10/recommended/cal10-23-replan-interruption-c-web-day.webp) | A Interrupted agenda ([thumb](calendar-v10/frames/thumbnails/23-a-phone-day.webp)); B Recovery options ([thumb](calendar-v10/frames/thumbnails/23-b-phone-day.webp)); D Change ledger ([thumb](calendar-v10/frames/thumbnails/23-d-phone-day.webp)); E Find room ([thumb](calendar-v10/frames/thumbnails/23-e-phone-day.webp)) |
| 24 | Live focus session | Focus | **B · Problem sheet** | `cal10-24-live-focus-session-b-phone` [day](calendar-v10/recommended/cal10-24-live-focus-session-b-phone-day.webp) · [night](calendar-v10/recommended/cal10-24-live-focus-session-b-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-24-live-focus-session-b-ipad-day.webp) · [web](calendar-v10/recommended/cal10-24-live-focus-session-b-web-day.webp) | A Desk clock ([thumb](calendar-v10/frames/thumbnails/24-a-phone-day.webp)); C Time strip ([thumb](calendar-v10/frames/thumbnails/24-c-phone-day.webp)); D Reading stand ([thumb](calendar-v10/frames/thumbnails/24-d-phone-day.webp)); E Session record ([thumb](calendar-v10/frames/thumbnails/24-e-phone-day.webp)) |
| 25 | Shutdown and carryover | Daily review | **B · Carryover ledger** | `cal10-25-shutdown-carryover-b-phone` [day](calendar-v10/recommended/cal10-25-shutdown-carryover-b-phone-day.webp) · [night](calendar-v10/recommended/cal10-25-shutdown-carryover-b-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-25-shutdown-carryover-b-ipad-day.webp) · [web](calendar-v10/recommended/cal10-25-shutdown-carryover-b-web-day.webp) | A Evening desk ([thumb](calendar-v10/frames/thumbnails/25-a-phone-day.webp)); C Tomorrow preview ([thumb](calendar-v10/frames/thumbnails/25-c-phone-day.webp)); D Close the loop ([thumb](calendar-v10/frames/thumbnails/25-d-phone-day.webp)); E Study log ([thumb](calendar-v10/frames/thumbnails/25-e-phone-day.webp)) |
| 26 | Estimate vs actual review | Weekly review | **A · Paired measures** | `cal10-26-estimate-actual-review-a-phone` [day](calendar-v10/recommended/cal10-26-estimate-actual-review-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-26-estimate-actual-review-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-26-estimate-actual-review-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-26-estimate-actual-review-a-web-day.webp) | B Variance ledger ([thumb](calendar-v10/frames/thumbnails/26-b-phone-day.webp)); C Task spotlight ([thumb](calendar-v10/frames/thumbnails/26-c-phone-day.webp)); D Calibration plot ([thumb](calendar-v10/frames/thumbnails/26-d-phone-day.webp)); E Review journal ([thumb](calendar-v10/frames/thumbnails/26-e-phone-day.webp)) |
| 27 | Exam study cadence | Exam planning | **E · Rehearsal route** | `cal10-27-exam-study-cadence-e-phone` [day](calendar-v10/recommended/cal10-27-exam-study-cadence-e-phone-day.webp) · [night](calendar-v10/recommended/cal10-27-exam-study-cadence-e-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-27-exam-study-cadence-e-ipad-day.webp) · [web](calendar-v10/recommended/cal10-27-exam-study-cadence-e-web-day.webp) | A Practice calendar ([thumb](calendar-v10/frames/thumbnails/27-a-phone-day.webp)); B Countdown list ([thumb](calendar-v10/frames/thumbnails/27-b-phone-day.webp)); C Course notebook ([thumb](calendar-v10/frames/thumbnails/27-c-phone-day.webp)); D Cadence strips ([thumb](calendar-v10/frames/thumbnails/27-d-phone-day.webp)) |
| 28 | Resolve conflicts | Calendar connections | **D · Before and after** | `cal10-28-resolve-conflicts-d-phone` [day](calendar-v10/recommended/cal10-28-resolve-conflicts-d-phone-day.webp) · [night](calendar-v10/recommended/cal10-28-resolve-conflicts-d-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-28-resolve-conflicts-d-ipad-day.webp) · [web](calendar-v10/recommended/cal10-28-resolve-conflicts-d-web-day.webp) | A Overlap ruler ([thumb](calendar-v10/frames/thumbnails/28-a-phone-day.webp)); B Block comparison ([thumb](calendar-v10/frames/thumbnails/28-b-phone-day.webp)); C Replacement windows ([thumb](calendar-v10/frames/thumbnails/28-c-phone-day.webp)); E Constraint worksheet ([thumb](calendar-v10/frames/thumbnails/28-e-phone-day.webp)) |
| 29 | Find shared time | Calendar connections | **B · Compatible openings** | `cal10-29-find-shared-time-b-phone` [day](calendar-v10/recommended/cal10-29-find-shared-time-b-phone-day.webp) · [night](calendar-v10/recommended/cal10-29-find-shared-time-b-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-29-find-shared-time-b-ipad-day.webp) · [web](calendar-v10/recommended/cal10-29-find-shared-time-b-web-day.webp) | A Availability matrix ([thumb](calendar-v10/frames/thumbnails/29-a-phone-day.webp)); C Week sweep ([thumb](calendar-v10/frames/thumbnails/29-c-phone-day.webp)); D Attendee lanes ([thumb](calendar-v10/frames/thumbnails/29-d-phone-day.webp)); E Slot dossier ([thumb](calendar-v10/frames/thumbnails/29-e-phone-day.webp)) |
| 30 | Scheduling poll | Calendar connections | **A · Group ballot** | `cal10-30-scheduling-poll-a-phone` [day](calendar-v10/recommended/cal10-30-scheduling-poll-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-30-scheduling-poll-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-30-scheduling-poll-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-30-scheduling-poll-a-web-day.webp) | B Ballot cards ([thumb](calendar-v10/frames/thumbnails/30-b-phone-day.webp)); C Candidate inspector ([thumb](calendar-v10/frames/thumbnails/30-c-phone-day.webp)); D Live ranking ([thumb](calendar-v10/frames/thumbnails/30-d-phone-day.webp)); E One vote at a time ([thumb](calendar-v10/frames/thumbnails/30-e-phone-day.webp)) |
| 31 | Booking availability | Calendar connections | **B · Week of openings** | `cal10-31-booking-availability-b-phone` [day](calendar-v10/recommended/cal10-31-booking-availability-b-phone-day.webp) · [night](calendar-v10/recommended/cal10-31-booking-availability-b-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-31-booking-availability-b-ipad-day.webp) · [web](calendar-v10/recommended/cal10-31-booking-availability-b-web-day.webp) | A Appointment picker ([thumb](calendar-v10/frames/thumbnails/31-a-phone-day.webp)); C Session menu ([thumb](calendar-v10/frames/thumbnails/31-c-phone-day.webp)); D Page preview ([thumb](calendar-v10/frames/thumbnails/31-d-phone-day.webp)); E Booking slip ([thumb](calendar-v10/frames/thumbnails/31-e-phone-day.webp)) |
| 32 | Time-zone comparison | Calendar connections | **B · Workday overlap** | `cal10-32-time-zones-b-phone` [day](calendar-v10/recommended/cal10-32-time-zones-b-phone-day.webp) · [night](calendar-v10/recommended/cal10-32-time-zones-b-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-32-time-zones-b-ipad-day.webp) · [web](calendar-v10/recommended/cal10-32-time-zones-b-web-day.webp) | A City time cards ([thumb](calendar-v10/frames/thumbnails/32-a-phone-day.webp)); C Candidate table ([thumb](calendar-v10/frames/thumbnails/32-c-phone-day.webp)); D Time converter ([thumb](calendar-v10/frames/thumbnails/32-d-phone-day.webp)); E Meridian atlas ([thumb](calendar-v10/frames/thumbnails/32-e-phone-day.webp)) |
| 33 | Travel and buffers | Calendar connections | **B · Leave-by strip** | `cal10-33-travel-buffers-b-phone` [day](calendar-v10/recommended/cal10-33-travel-buffers-b-phone-day.webp) · [night](calendar-v10/recommended/cal10-33-travel-buffers-b-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-33-travel-buffers-b-ipad-day.webp) · [web](calendar-v10/recommended/cal10-33-travel-buffers-b-web-day.webp) | A Campus route ([thumb](calendar-v10/frames/thumbnails/33-a-phone-day.webp)); C Mode comparison ([thumb](calendar-v10/frames/thumbnails/33-c-phone-day.webp)); D Schedule insertion ([thumb](calendar-v10/frames/thumbnails/33-d-phone-day.webp)); E Arrival worksheet ([thumb](calendar-v10/frames/thumbnails/33-e-phone-day.webp)) |
| 34 | Calendar sources and sharing | Calendar connections | **D · Partner preview** | `cal10-34-sources-sharing-d-phone` [day](calendar-v10/recommended/cal10-34-sources-sharing-d-phone-day.webp) · [night](calendar-v10/recommended/cal10-34-sources-sharing-d-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-34-sources-sharing-d-ipad-day.webp) · [web](calendar-v10/recommended/cal10-34-sources-sharing-d-web-day.webp) | A Source directory ([thumb](calendar-v10/frames/thumbnails/34-a-phone-day.webp)); B Overlay preview ([thumb](calendar-v10/frames/thumbnails/34-b-phone-day.webp)); C Permission matrix ([thumb](calendar-v10/frames/thumbnails/34-c-phone-day.webp)); E Visibility presets ([thumb](calendar-v10/frames/thumbnails/34-e-phone-day.webp)) |
| 35 | Sync recovery | Calendar connections | **B · Field comparison** | `cal10-35-sync-recovery-b-phone` [day](calendar-v10/recommended/cal10-35-sync-recovery-b-phone-day.webp) · [night](calendar-v10/recommended/cal10-35-sync-recovery-b-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-35-sync-recovery-b-ipad-day.webp) · [web](calendar-v10/recommended/cal10-35-sync-recovery-b-web-day.webp) | A Recovery queue ([thumb](calendar-v10/frames/thumbnails/35-a-phone-day.webp)); C Change journal ([thumb](calendar-v10/frames/thumbnails/35-c-phone-day.webp)); D Calendar context ([thumb](calendar-v10/frames/thumbnails/35-d-phone-day.webp)); E Merge worksheet ([thumb](calendar-v10/frames/thumbnails/35-e-phone-day.webp)) |
| 36 | Calendar search | Calendar connections | **A · Date results** | `cal10-36-calendar-search-a-phone` [day](calendar-v10/recommended/cal10-36-calendar-search-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-36-calendar-search-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-36-calendar-search-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-36-calendar-search-a-web-day.webp) | B Faceted results ([thumb](calendar-v10/frames/thumbnails/36-b-phone-day.webp)); C Date strip ([thumb](calendar-v10/frames/thumbnails/36-c-phone-day.webp)); D Path index ([thumb](calendar-v10/frames/thumbnails/36-d-phone-day.webp)); E Search inspector ([thumb](calendar-v10/frames/thumbnails/36-e-phone-day.webp)) |
| 37 | Working hours and preferences | Calendar connections | **A · Weekly timetable** | `cal10-37-working-hours-a-phone` [day](calendar-v10/recommended/cal10-37-working-hours-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-37-working-hours-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-37-working-hours-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-37-working-hours-a-web-day.webp) | B Day editor ([thumb](calendar-v10/frames/thumbnails/37-b-phone-day.webp)); C Schedule presets ([thumb](calendar-v10/frames/thumbnails/37-c-phone-day.webp)); D Exception preview ([thumb](calendar-v10/frames/thumbnails/37-d-phone-day.webp)); E Week digest ([thumb](calendar-v10/frames/thumbnails/37-e-phone-day.webp)) |
| 38 | Invitation RSVP | Calendar connections | **C · Time check** | `cal10-38-invitation-rsvp-c-phone` [day](calendar-v10/recommended/cal10-38-invitation-rsvp-c-phone-day.webp) · [night](calendar-v10/recommended/cal10-38-invitation-rsvp-c-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-38-invitation-rsvp-c-ipad-day.webp) · [web](calendar-v10/recommended/cal10-38-invitation-rsvp-c-web-day.webp) | A Invitation inbox ([thumb](calendar-v10/frames/thumbnails/38-a-phone-day.webp)); B Invitation letter ([thumb](calendar-v10/frames/thumbnails/38-b-phone-day.webp)); D Response board ([thumb](calendar-v10/frames/thumbnails/38-d-phone-day.webp)); E Triage queue ([thumb](calendar-v10/frames/thumbnails/38-e-phone-day.webp)) |
| 39 | Reminders | Calendar connections | **A · Reminder timeline** | `cal10-39-calendar-reminders-a-phone` [day](calendar-v10/recommended/cal10-39-calendar-reminders-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-39-calendar-reminders-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-39-calendar-reminders-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-39-calendar-reminders-a-web-day.webp) | B Delivery card ([thumb](calendar-v10/frames/thumbnails/39-b-phone-day.webp)); C Lead-time presets ([thumb](calendar-v10/frames/thumbnails/39-c-phone-day.webp)); D Quiet-hour check ([thumb](calendar-v10/frames/thumbnails/39-d-phone-day.webp)); E Reminder ledger ([thumb](calendar-v10/frames/thumbnails/39-e-phone-day.webp)) |
| 40 | First-use and empty calendar | Calendar connections | **A · First block** | `cal10-40-empty-calendar-a-phone` [day](calendar-v10/recommended/cal10-40-empty-calendar-a-phone-day.webp) · [night](calendar-v10/recommended/cal10-40-empty-calendar-a-phone-night.webp) · [tablet](calendar-v10/recommended/cal10-40-empty-calendar-a-ipad-day.webp) · [web](calendar-v10/recommended/cal10-40-empty-calendar-a-web-day.webp) | B Filtered calendar ([thumb](calendar-v10/frames/thumbnails/40-b-phone-day.webp)); C Free afternoon ([thumb](calendar-v10/frames/thumbnails/40-c-phone-day.webp)); D First-week setup ([thumb](calendar-v10/frames/thumbnails/40-d-phone-day.webp)); E Import preview ([thumb](calendar-v10/frames/thumbnails/40-e-phone-day.webp)) |

Calendar v10 also has 400 small SVG compositions of the variants (`calendar-v10/artwork/svg/<NN>-<v>-{day,night}.svg`, listed in `calendar-v10/artwork/ARTWORK.json`) and its research in `calendar-v10/research/` (`DECISION-GUIDE.md`, `VARIANT-MATRIX.md`, competitor notes).

## Artwork

1,000 SVGs, 640 × 480, in 40 collections of 25. Read `artwork/INTEGRATION.md` and `artwork/ART-DIRECTION.md` first. `artwork/manifest.json` has title, description, alt text, tags and placements for each; `artwork/screen-coverage.json` suggests 1 to 3 artworks for each of the 343 v9.4 families (the Art column above). Browse them all in `artwork/lemma-artwork-gallery.html` or `artwork/previews/lemma-artwork-atlas.pdf`. v11 used L0001, L0007, L0008 and L0009 in its screens and placed more in its plan (section 3).

### 01-study-workspace Study workspace

Folder `artwork/artwork/01-study-workspace/`

| ID | Title | File |
| --- | --- | --- |
| L0001 | Sunlit drafting alcove | `L0001-sunlit-drafting-alcove.svg` |
| L0002 | The circulating atlas shelf | `L0002-the-circulating-atlas-shelf.svg` |
| L0003 | The opened commuter satchel | `L0003-the-opened-commuter-satchel.svg` |
| L0004 | Observatory after supper | `L0004-observatory-after-supper.svg` |
| L0005 | A working pad in blue | `L0005-a-working-pad-in-blue.svg` |
| L0006 | Three subjects on the bench | `L0006-three-subjects-on-the-bench.svg` |
| L0007 | The study week in miniature | `L0007-the-study-week-in-miniature.svg` |
| L0008 | Tea before the round | `L0008-tea-before-the-round.svg` |
| L0009 | The correspondence corner | `L0009-the-correspondence-corner.svg` |
| L0010 | A place for two readers | `L0010-a-place-for-two-readers.svg` |
| L0011 | A drawer for source material | `L0011-a-drawer-for-source-material.svg` |
| L0012 | The time log counter | `L0012-the-time-log-counter.svg` |
| L0013 | Pinned connections | `L0013-pinned-connections.svg` |
| L0014 | Return to the marked page | `L0014-return-to-the-marked-page.svg` |
| L0015 | A small press for ideas | `L0015-a-small-press-for-ideas.svg` |
| L0016 | The source finder | `L0016-the-source-finder.svg` |
| L0017 | Tools in their roll | `L0017-tools-in-their-roll.svg` |
| L0018 | Two plans in transmitted light | `L0018-two-plans-in-transmitted-light.svg` |
| L0019 | Supplies within reach | `L0019-supplies-within-reach.svg` |
| L0020 | The library trolley | `L0020-the-library-trolley.svg` |
| L0021 | The offline writing kit | `L0021-the-offline-writing-kit.svg` |
| L0022 | A subject taking root | `L0022-a-subject-taking-root.svg` |
| L0023 | The open checkpoint doorway | `L0023-the-open-checkpoint-doorway.svg` |
| L0024 | A record of the session | `L0024-a-record-of-the-session.svg` |
| L0025 | Ready for the next sitting | `L0025-ready-for-the-next-sitting.svg` |

### 02-learning-paths Learning paths

Folder `artwork/artwork/02-learning-paths/`

| ID | Title | File |
| --- | --- | --- |
| L0026 | The first switchback | `L0026-the-first-switchback.svg` |
| L0027 | Crossing at the reading stones | `L0027-crossing-at-the-reading-stones.svg` |
| L0028 | Bridge to the next checkpoint | `L0028-bridge-to-the-next-checkpoint.svg` |
| L0029 | A route among the shelves | `L0029-a-route-among-the-shelves.svg` |
| L0030 | The rolling checkpoint line | `L0030-the-rolling-checkpoint-line.svg` |
| L0031 | New directions at the fork | `L0031-new-directions-at-the-fork.svg` |
| L0032 | Sailing the source channel | `L0032-sailing-the-source-channel.svg` |
| L0033 | The proposed stair | `L0033-the-proposed-stair.svg` |
| L0034 | An atlas in folds | `L0034-an-atlas-in-folds.svg` |
| L0035 | Suspended lesson cabins | `L0035-suspended-lesson-cabins.svg` |
| L0036 | The marked cairns | `L0036-the-marked-cairns.svg` |
| L0037 | Threads across a path map | `L0037-threads-across-a-path-map.svg` |
| L0038 | Beacon for the final unit | `L0038-beacon-for-the-final-unit.svg` |
| L0039 | Paths pinned in cork | `L0039-paths-pinned-in-cork.svg` |
| L0040 | A plan carried forward | `L0040-a-plan-carried-forward.svg` |
| L0041 | A checkpoint behind the arch | `L0041-a-checkpoint-behind-the-arch.svg` |
| L0042 | Railway exchange | `L0042-railway-exchange.svg` |
| L0043 | The garden of prerequisites | `L0043-the-garden-of-prerequisites.svg` |
| L0044 | The chapter viaduct | `L0044-the-chapter-viaduct.svg` |
| L0045 | Paused at the wayside | `L0045-paused-at-the-wayside.svg` |
| L0046 | Source tributaries | `L0046-source-tributaries.svg` |
| L0047 | The checkpoint windmill | `L0047-the-checkpoint-windmill.svg` |
| L0048 | Sources on the horizon | `L0048-sources-on-the-horizon.svg` |
| L0049 | Three paths to one landing | `L0049-three-paths-to-one-landing.svg` |
| L0050 | A crest for the completed path | `L0050-a-crest-for-the-completed-path.svg` |

### 03-textbooks-reading Textbooks & reading

Folder `artwork/artwork/03-textbooks-reading/`

| ID | Title | File |
| --- | --- | --- |
| L0051 | The pressed fern spread | `L0051-the-pressed-fern-spread.svg` |
| L0052 | The gold-leaf binding | `L0052-the-gold-leaf-binding.svg` |
| L0053 | A cradle for the original | `L0053-a-cradle-for-the-original.svg` |
| L0054 | Counterclockwise in the margin | `L0054-counterclockwise-in-the-margin.svg` |
| L0055 | The compactness section | `L0055-the-compactness-section.svg` |
| L0056 | Chapters in a fan | `L0056-chapters-in-a-fan.svg` |
| L0057 | Material at the intake desk | `L0057-material-at-the-intake-desk.svg` |
| L0058 | A place for the first volume | `L0058-a-place-for-the-first-volume.svg` |
| L0059 | Preparing the reading material | `L0059-preparing-the-reading-material.svg` |
| L0060 | A page through the loupe | `L0060-a-page-through-the-loupe.svg` |
| L0061 | Reading in parallel | `L0061-reading-in-parallel.svg` |
| L0062 | A crash plan in sections | `L0062-a-crash-plan-in-sections.svg` |
| L0063 | A clear mark at the edge | `L0063-a-clear-mark-at-the-edge.svg` |
| L0064 | The preceding theorem | `L0064-the-preceding-theorem.svg` |
| L0065 | Counting a turn | `L0065-counting-a-turn.svg` |
| L0066 | An interval under cover | `L0066-an-interval-under-cover.svg` |
| L0067 | Finite choices in a folio | `L0067-finite-choices-in-a-folio.svg` |
| L0068 | The reader’s question | `L0068-the-reader-s-question.svg` |
| L0069 | An example comes into focus | `L0069-an-example-comes-into-focus.svg` |
| L0070 | The portable chapter library | `L0070-the-portable-chapter-library.svg` |
| L0071 | Between the two pages | `L0071-between-the-two-pages.svg` |
| L0072 | A source ready for editing | `L0072-a-source-ready-for-editing.svg` |
| L0073 | Checked and shelved | `L0073-checked-and-shelved.svg` |
| L0074 | The open-book lantern | `L0074-the-open-book-lantern.svg` |
| L0075 | The library map case | `L0075-the-library-map-case.svg` |

### 04-annotations-notes Annotations & notes

Folder `artwork/artwork/04-annotations-notes/`

| ID | Title | File |
| --- | --- | --- |
| L0076 | A thread in the margin | `L0076-a-thread-in-the-margin.svg` |
| L0077 | The pinboard notebook | `L0077-the-pinboard-notebook.svg` |
| L0078 | Signals along the fore edge | `L0078-signals-along-the-fore-edge.svg` |
| L0079 | Ink pulled across the proof | `L0079-ink-pulled-across-the-proof.svg` |
| L0080 | The view through traced paper | `L0080-the-view-through-traced-paper.svg` |
| L0081 | An overlay for the contour | `L0081-an-overlay-for-the-contour.svg` |
| L0082 | The pressed-flower note | `L0082-the-pressed-flower-note.svg` |
| L0083 | Paired proof impressions | `L0083-paired-proof-impressions.svg` |
| L0084 | The rewritten line | `L0084-the-rewritten-line.svg` |
| L0085 | The scratch pad at an angle | `L0085-the-scratch-pad-at-an-angle.svg` |
| L0086 | The page saved twice | `L0086-the-page-saved-twice.svg` |
| L0087 | A box for loose notes | `L0087-a-box-for-loose-notes.svg` |
| L0088 | The inks of three subjects | `L0088-the-inks-of-three-subjects.svg` |
| L0089 | The flagged comparison | `L0089-the-flagged-comparison.svg` |
| L0090 | A clean edge for a thought | `L0090-a-clean-edge-for-a-thought.svg` |
| L0091 | Notes on the light table | `L0091-notes-on-the-light-table.svg` |
| L0092 | A letter to the next session | `L0092-a-letter-to-the-next-session.svg` |
| L0093 | The moving window | `L0093-the-moving-window.svg` |
| L0094 | A constellation of citations | `L0094-a-constellation-of-citations.svg` |
| L0095 | The notebook of small fragments | `L0095-the-notebook-of-small-fragments.svg` |
| L0096 | Kept under glass | `L0096-kept-under-glass.svg` |
| L0097 | A new page in the binder | `L0097-a-new-page-in-the-binder.svg` |
| L0098 | The ink listening station | `L0098-the-ink-listening-station.svg` |
| L0099 | Bookmarks on a carousel | `L0099-bookmarks-on-a-carousel.svg` |
| L0100 | The assembled margin notebook | `L0100-the-assembled-margin-notebook.svg` |

### 05-flashcards-recall Flashcards & recall

Folder `artwork/artwork/05-flashcards-recall/`

| ID | Title | File |
| --- | --- | --- |
| L0101 | The carousel of cues | `L0101-the-carousel-of-cues.svg` |
| L0102 | The answer under the flap | `L0102-the-answer-under-the-flap.svg` |
| L0103 | An interval in brass | `L0103-an-interval-in-brass.svg` |
| L0104 | Sorting the review round | `L0104-sorting-the-review-round.svg` |
| L0105 | A ring of first questions | `L0105-a-ring-of-first-questions.svg` |
| L0106 | Cards in a field case | `L0106-cards-in-a-field-case.svg` |
| L0107 | The recall balance | `L0107-the-recall-balance.svg` |
| L0108 | Three impressions of a cue | `L0108-three-impressions-of-a-cue.svg` |
| L0109 | Prompt and scratch space | `L0109-prompt-and-scratch-space.svg` |
| L0110 | The four-color rating dial | `L0110-the-four-color-rating-dial.svg` |
| L0111 | The card catalog drum | `L0111-the-card-catalog-drum.svg` |
| L0112 | A cascade of memory | `L0112-a-cascade-of-memory.svg` |
| L0113 | Back through the flipbook | `L0113-back-through-the-flipbook.svg` |
| L0114 | A deck behind glass | `L0114-a-deck-behind-glass.svg` |
| L0115 | Five rings of related ideas | `L0115-five-rings-of-related-ideas.svg` |
| L0116 | The small round counter | `L0116-the-small-round-counter.svg` |
| L0117 | Spaced around the clock | `L0117-spaced-around-the-clock.svg` |
| L0118 | A fresh prompt at the threshold | `L0118-a-fresh-prompt-at-the-threshold.svg` |
| L0119 | The self-check mirror | `L0119-the-self-check-mirror.svg` |
| L0120 | The repeating brass cylinder | `L0120-the-repeating-brass-cylinder.svg` |
| L0121 | A box for tomorrow’s cards | `L0121-a-box-for-tomorrow-s-cards.svg` |
| L0122 | Sifting the familiar | `L0122-sifting-the-familiar.svg` |
| L0123 | Ten more by the bell | `L0123-ten-more-by-the-bell.svg` |
| L0124 | The last card is turned | `L0124-the-last-card-is-turned.svg` |
| L0125 | Review return shelf | `L0125-review-return-shelf.svg` |

### 06-practice-problems Practice problems

Folder `artwork/artwork/06-practice-problems/`

| ID | Title | File |
| --- | --- | --- |
| L0126 | The triangular dissection | `L0126-the-triangular-dissection.svg` |
| L0127 | A problem on the pegboard | `L0127-a-problem-on-the-pegboard.svg` |
| L0128 | The projection bench | `L0128-the-projection-bench.svg` |
| L0129 | The measured fold | `L0129-the-measured-fold.svg` |
| L0130 | The move before the proof | `L0130-the-move-before-the-proof.svg` |
| L0131 | One column at a time | `L0131-one-column-at-a-time.svg` |
| L0132 | The prism experiment | `L0132-the-prism-experiment.svg` |
| L0133 | Working from the base | `L0133-working-from-the-base.svg` |
| L0134 | The balance of two sides | `L0134-the-balance-of-two-sides.svg` |
| L0135 | A chalkboard for counterexamples | `L0135-a-chalkboard-for-counterexamples.svg` |
| L0136 | Before the final piece | `L0136-before-the-final-piece.svg` |
| L0137 | The mirrored construction | `L0137-the-mirrored-construction.svg` |
| L0138 | A little machine for steps | `L0138-a-little-machine-for-steps.svg` |
| L0139 | Marbles and the order of moves | `L0139-marbles-and-the-order-of-moves.svg` |
| L0140 | An eye for the pattern | `L0140-an-eye-for-the-pattern.svg` |
| L0141 | The sliding scale | `L0141-the-sliding-scale.svg` |
| L0142 | The receding pendulum | `L0142-the-receding-pendulum.svg` |
| L0143 | A problem in perspective | `L0143-a-problem-in-perspective.svg` |
| L0144 | The practice lab microscope | `L0144-the-practice-lab-microscope.svg` |
| L0145 | Three ways through the exercise | `L0145-three-ways-through-the-exercise.svg` |
| L0146 | Rebuild the colored square | `L0146-rebuild-the-colored-square.svg` |
| L0147 | The trial on graph paper | `L0147-the-trial-on-graph-paper.svg` |
| L0148 | From a hint to a clean proof | `L0148-from-a-hint-to-a-clean-proof.svg` |
| L0149 | The measure of a solution | `L0149-the-measure-of-a-solution.svg` |
| L0150 | A fresh board for tomorrow | `L0150-a-fresh-board-for-tomorrow.svg` |

### 07-tutors-explanations Tutors & explanations

Folder `artwork/artwork/07-tutors-explanations/`

| ID | Title | File |
| --- | --- | --- |
| L0151 | A tutor at the easel | `L0151-a-tutor-at-the-easel.svg` |
| L0152 | The listening corner | `L0152-the-listening-corner.svg` |
| L0153 | The speaking tubes | `L0153-the-speaking-tubes.svg` |
| L0154 | An example on the lectern | `L0154-an-example-on-the-lectern.svg` |
| L0155 | The finite-cover conversation | `L0155-the-finite-cover-conversation.svg` |
| L0156 | From audio to a written line | `L0156-from-audio-to-a-written-line.svg` |
| L0157 | The first hint opens | `L0157-the-first-hint-opens.svg` |
| L0158 | Show the step slowly | `L0158-show-the-step-slowly.svg` |
| L0159 | Two voices in the room | `L0159-two-voices-in-the-room.svg` |
| L0160 | A chart and its source | `L0160-a-chart-and-its-source.svg` |
| L0161 | At the checkpoint table | `L0161-at-the-checkpoint-table.svg` |
| L0162 | Unpacking the proof | `L0162-unpacking-the-proof.svg` |
| L0163 | The tutor’s comparison mirror | `L0163-the-tutor-s-comparison-mirror.svg` |
| L0164 | The demonstration wheel | `L0164-the-demonstration-wheel.svg` |
| L0165 | A source read aloud | `L0165-a-source-read-aloud.svg` |
| L0166 | The counterexample cabinet | `L0166-the-counterexample-cabinet.svg` |
| L0167 | A question held open | `L0167-a-question-held-open.svg` |
| L0168 | The geometric explanation | `L0168-the-geometric-explanation.svg` |
| L0169 | One idea leads to the next | `L0169-one-idea-leads-to-the-next.svg` |
| L0170 | The drawing shared back | `L0170-the-drawing-shared-back.svg` |
| L0171 | A worked example on film | `L0171-a-worked-example-on-film.svg` |
| L0172 | The recap listening desk | `L0172-the-recap-listening-desk.svg` |
| L0173 | From a diagram to a reason | `L0173-from-a-diagram-to-a-reason.svg` |
| L0174 | The unaided attempt | `L0174-the-unaided-attempt.svg` |
| L0175 | A session tied together | `L0175-a-session-tied-together.svg` |

### 08-exams-checkpoints Exams & checkpoints

Folder `artwork/artwork/08-exams-checkpoints/`

| ID | Title | File |
| --- | --- | --- |
| L0176 | The examination desk | `L0176-the-examination-desk.svg` |
| L0177 | Counting down in sand | `L0177-counting-down-in-sand.svg` |
| L0178 | The entry ticket | `L0178-the-entry-ticket.svg` |
| L0179 | The preparation ledger | `L0179-the-preparation-ledger.svg` |
| L0180 | Topics still on the table | `L0180-topics-still-on-the-table.svg` |
| L0181 | Waiting at the exam arch | `L0181-waiting-at-the-exam-arch.svg` |
| L0182 | The compactness checkpoint | `L0182-the-compactness-checkpoint.svg` |
| L0183 | A timed proof attempt | `L0183-a-timed-proof-attempt.svg` |
| L0184 | A map of the sitting | `L0184-a-map-of-the-sitting.svg` |
| L0185 | The priority balance | `L0185-the-priority-balance.svg` |
| L0186 | A shelf for examinable sources | `L0186-a-shelf-for-examinable-sources.svg` |
| L0187 | The mock sitting kit | `L0187-the-mock-sitting-kit.svg` |
| L0188 | Before the bell rings | `L0188-before-the-bell-rings.svg` |
| L0189 | A checkpoint on the ridge | `L0189-a-checkpoint-on-the-ridge.svg` |
| L0190 | At the recap podium | `L0190-at-the-recap-podium.svg` |
| L0191 | A change of basis rehearsal | `L0191-a-change-of-basis-rehearsal.svg` |
| L0192 | The last practice interval | `L0192-the-last-practice-interval.svg` |
| L0193 | A proof without the notes | `L0193-a-proof-without-the-notes.svg` |
| L0194 | The answer-sheet seal | `L0194-the-answer-sheet-seal.svg` |
| L0195 | The four-part checkpoint | `L0195-the-four-part-checkpoint.svg` |
| L0196 | What remains to revise | `L0196-what-remains-to-revise.svg` |
| L0197 | The capstone model | `L0197-the-capstone-model.svg` |
| L0198 | The sitting on record | `L0198-the-sitting-on-record.svg` |
| L0199 | The closed examination folio | `L0199-the-closed-examination-folio.svg` |
| L0200 | A checkpoint in bloom | `L0200-a-checkpoint-in-bloom.svg` |

### 09-math-analysis Mathematical analysis

Folder `artwork/artwork/09-math-analysis/`

| ID | Title | File |
| --- | --- | --- |
| L0201 | Steps under a smooth curve | `L0201-steps-under-a-smooth-curve.svg` |
| L0202 | Nested glass intervals | `L0202-nested-glass-intervals.svg` |
| L0203 | Alternating into a band | `L0203-alternating-into-a-band.svg` |
| L0204 | Crossing the intermediate height | `L0204-crossing-the-intermediate-height.svg` |
| L0205 | The two extreme pins | `L0205-the-two-extreme-pins.svg` |
| L0206 | One width all along the wave | `L0206-one-width-all-along-the-wave.svg` |
| L0207 | Tails in a narrowing gauge | `L0207-tails-in-a-narrowing-gauge.svg` |
| L0208 | The shortest ribbon | `L0208-the-shortest-ribbon.svg` |
| L0209 | Choosing an even subsequence | `L0209-choosing-an-even-subsequence.svg` |
| L0210 | A stair that approaches a ceiling | `L0210-a-stair-that-approaches-a-ceiling.svg` |
| L0211 | Held between two envelopes | `L0211-held-between-two-envelopes.svg` |
| L0212 | Secants at the brass pin | `L0212-secants-at-the-brass-pin.svg` |
| L0213 | The fading exponential tail | `L0213-the-fading-exponential-tail.svg` |
| L0214 | A chord above the parabola | `L0214-a-chord-above-the-parabola.svg` |
| L0215 | The quilt of halves | `L0215-the-quilt-of-halves.svg` |
| L0216 | Three unit neighborhoods | `L0216-three-unit-neighborhoods.svg` |
| L0217 | Two slopes at one corner | `L0217-two-slopes-at-one-corner.svg` |
| L0218 | A boundary layer at one | `L0218-a-boundary-layer-at-one.svg` |
| L0219 | Two turns in the argument | `L0219-two-turns-in-the-argument.svg` |
| L0220 | Inside and outside the contour | `L0220-inside-and-outside-the-contour.svg` |
| L0221 | A rectangle opens into a sector | `L0221-a-rectangle-opens-into-a-sector.svg` |
| L0222 | The edge of the geometric series | `L0222-the-edge-of-the-geometric-series.svg` |
| L0223 | Three harmonic voices | `L0223-three-harmonic-voices.svg` |
| L0224 | A gradient across the levels | `L0224-a-gradient-across-the-levels.svg` |
| L0225 | Between lower and upper stairs | `L0225-between-lower-and-upper-stairs.svg` |

### 10-math-topology Topology

Folder `artwork/artwork/10-math-topology/`

| ID | Title | File |
| --- | --- | --- |
| L0226 | One side of a ribbon | `L0226-one-side-of-a-ribbon.svg` |
| L0227 | Two rings in a Hopf link | `L0227-two-rings-in-a-hopf-link.svg` |
| L0228 | A sphere over its chart | `L0228-a-sphere-over-its-chart.svg` |
| L0229 | Sewing the torus square | `L0229-sewing-the-torus-square.svg` |
| L0230 | A triangulated disk | `L0230-a-triangulated-disk.svg` |
| L0231 | Four intervals cover the ribbon | `L0231-four-intervals-cover-the-ribbon.svg` |
| L0232 | Room between two neighborhoods | `L0232-room-between-two-neighborhoods.svg` |
| L0233 | An open arc in a subspace | `L0233-an-open-arc-in-a-subspace.svg` |
| L0234 | A rectangle from two intervals | `L0234-a-rectangle-from-two-intervals.svg` |
| L0235 | Three connected constellations | `L0235-three-connected-constellations.svg` |
| L0236 | Both open and closed | `L0236-both-open-and-closed.svg` |
| L0237 | A neighborhood misses the diagonal | `L0237-a-neighborhood-misses-the-diagonal.svg` |
| L0238 | A sheet becomes a cylinder | `L0238-a-sheet-becomes-a-cylinder.svg` |
| L0239 | The two ends meet | `L0239-the-two-ends-meet.svg` |
| L0240 | One point at infinity | `L0240-one-point-at-infinity.svg` |
| L0241 | The annulus finds its middle | `L0241-the-annulus-finds-its-middle.svg` |
| L0242 | Two loops share a point | `L0242-two-loops-share-a-point.svg` |
| L0243 | Meridian and longitude | `L0243-meridian-and-longitude.svg` |
| L0244 | A vertex along the same edge | `L0244-a-vertex-along-the-same-edge.svg` |
| L0245 | Three crossings in enamel | `L0245-three-crossings-in-enamel.svg` |
| L0246 | Four faces around a sphere | `L0246-four-faces-around-a-sphere.svg` |
| L0247 | A loop and a missing center | `L0247-a-loop-and-a-missing-center.svg` |
| L0248 | The antipodal correspondence | `L0248-the-antipodal-correspondence.svg` |
| L0249 | Three boundary hems | `L0249-three-boundary-hems.svg` |
| L0250 | The nerve of a circle cover | `L0250-the-nerve-of-a-circle-cover.svg` |

### 11-math-linear-algebra Linear algebra

Folder `artwork/artwork/11-math-linear-algebra/`

| ID | Title | File |
| --- | --- | --- |
| L0251 | The sliding lattice | `L0251-the-sliding-lattice.svg` |
| L0252 | Foot of the perpendicular | `L0252-foot-of-the-perpendicular.svg` |
| L0253 | A shadow on the tilted plane | `L0253-a-shadow-on-the-tilted-plane.svg` |
| L0254 | Tied to an oblique basis | `L0254-tied-to-an-oblique-basis.svg` |
| L0255 | One vector in two frames | `L0255-one-vector-in-two-frames.svg` |
| L0256 | When a grid becomes a line | `L0256-when-a-grid-becomes-a-line.svg` |
| L0257 | Colored fibers of a projection | `L0257-colored-fibers-of-a-projection.svg` |
| L0258 | The plane of zero sums | `L0258-the-plane-of-zero-sums.svg` |
| L0259 | Directions that stay their course | `L0259-directions-that-stay-their-course.svg` |
| L0260 | The area multiplier | `L0260-the-area-multiplier.svg` |
| L0261 | A reflection reverses the turn | `L0261-a-reflection-reverses-the-turn.svg` |
| L0262 | A quarter turn about the pin | `L0262-a-quarter-turn-about-the-pin.svg` |
| L0263 | A right angle from a skew pair | `L0263-a-right-angle-from-a-skew-pair.svg` |
| L0264 | The singular-value lens | `L0264-the-singular-value-lens.svg` |
| L0265 | Contours of a quadratic form | `L0265-contours-of-a-quadratic-form.svg` |
| L0266 | A chain ends at zero | `L0266-a-chain-ends-at-zero.svg` |
| L0267 | A tripod of independent vectors | `L0267-a-tripod-of-independent-vectors.svg` |
| L0268 | The plane spanned by two arrows | `L0268-the-plane-spanned-by-two-arrows.svg` |
| L0269 | Volume from three edges | `L0269-volume-from-three-edges.svg` |
| L0270 | Order changes the outcome | `L0270-order-changes-the-outcome.svg` |
| L0271 | Where the two planes meet | `L0271-where-the-two-planes-meet.svg` |
| L0272 | A cube casts a hexagon | `L0272-a-cube-casts-a-hexagon.svg` |
| L0273 | Counting a matrix action | `L0273-counting-a-matrix-action.svg` |
| L0274 | Two pivots and two free columns | `L0274-two-pivots-and-two-free-columns.svg` |
| L0275 | A basis cycles through three places | `L0275-a-basis-cycles-through-three-places.svg` |

### 12-math-foundations Mathematical foundations

Folder `artwork/artwork/12-math-foundations/`

| ID | Title | File |
| --- | --- | --- |
| L0276 | The cabinet of nested sets | `L0276-the-cabinet-of-nested-sets.svg` |
| L0277 | Gathering a union | `L0277-gathering-a-union.svg` |
| L0278 | The common lens | `L0278-the-common-lens.svg` |
| L0279 | Exactly one membership | `L0279-exactly-one-membership.svg` |
| L0280 | Outside the selected set | `L0280-outside-the-selected-set.svg` |
| L0281 | Six products in a tray | `L0281-six-products-in-a-tray.svg` |
| L0282 | The eight subsets | `L0282-the-eight-subsets.svg` |
| L0283 | A perfect correspondence | `L0283-a-perfect-correspondence.svg` |
| L0284 | One seat left empty | `L0284-one-seat-left-empty.svg` |
| L0285 | Every bell has a cord | `L0285-every-bell-has-a-cord.svg` |
| L0286 | Residues in three drawers | `L0286-residues-in-three-drawers.svg` |
| L0287 | Diagonals through a grid | `L0287-diagonals-through-a-grid.svg` |
| L0288 | The induction staircase | `L0288-the-induction-staircase.svg` |
| L0289 | Euclid’s rectangle cabinet | `L0289-euclid-s-rectangle-cabinet.svg` |
| L0290 | The prime sieve | `L0290-the-prime-sieve.svg` |
| L0291 | A triangle of choices | `L0291-a-triangle-of-choices.svg` |
| L0292 | Eight leaves from three choices | `L0292-eight-leaves-from-three-choices.svg` |
| L0293 | Pins in the divisibility relation | `L0293-pins-in-the-divisibility-relation.svg` |
| L0294 | The single false implication | `L0294-the-single-false-implication.svg` |
| L0295 | Thirteen in four weights | `L0295-thirteen-in-four-weights.svg` |
| L0296 | A fraction between neighbors | `L0296-a-fraction-between-neighbors.svg` |
| L0297 | A witness for every row | `L0297-a-witness-for-every-row.svg` |
| L0298 | Seven bridges for eight places | `L0298-seven-bridges-for-eight-places.svg` |
| L0299 | The diagonal changes its color | `L0299-the-diagonal-changes-its-color.svg` |
| L0300 | Ten ways to pair five pegs | `L0300-ten-ways-to-pair-five-pegs.svg` |

### 13-today-daily-rhythm Today & daily rhythm

Folder `artwork/artwork/13-today-daily-rhythm/`

| ID | Title | File |
| --- | --- | --- |
| L0301 | The morning sundial | `L0301-the-morning-sundial.svg` |
| L0302 | Before the kettle sings | `L0302-before-the-kettle-sings.svg` |
| L0303 | Keys at the threshold | `L0303-keys-at-the-threshold.svg` |
| L0304 | The first tram out | `L0304-the-first-tram-out.svg` |
| L0305 | The south-facing casement | `L0305-the-south-facing-casement.svg` |
| L0306 | Lantern after study | `L0306-lantern-after-study.svg` |
| L0307 | Breakfast on the cloth | `L0307-breakfast-on-the-cloth.svg` |
| L0308 | Tomorrow tucked away | `L0308-tomorrow-tucked-away.svg` |
| L0309 | The last grain of daylight | `L0309-the-last-grain-of-daylight.svg` |
| L0310 | Morning at the landing | `L0310-morning-at-the-landing.svg` |
| L0311 | The midday carrier | `L0311-the-midday-carrier.svg` |
| L0312 | Home before the lights | `L0312-home-before-the-lights.svg` |
| L0313 | Pocket for intentions | `L0313-pocket-for-intentions.svg` |
| L0314 | A reply in the hall | `L0314-a-reply-in-the-hall.svg` |
| L0315 | The blue-hour reading pool | `L0315-the-blue-hour-reading-pool.svg` |
| L0316 | The twin bells ring | `L0316-the-twin-bells-ring.svg` |
| L0317 | Sunday in the margins | `L0317-sunday-in-the-margins.svg` |
| L0318 | Under the station arcade | `L0318-under-the-station-arcade.svg` |
| L0319 | The packed morning | `L0319-the-packed-morning.svg` |
| L0320 | First light through glass | `L0320-first-light-through-glass.svg` |
| L0321 | One small next step | `L0321-one-small-next-step.svg` |
| L0322 | Chronicle in motion | `L0322-chronicle-in-motion.svg` |
| L0323 | Second crossing at dusk | `L0323-second-crossing-at-dusk.svg` |
| L0324 | The waiting signal | `L0324-the-waiting-signal.svg` |
| L0325 | The day filed away | `L0325-the-day-filed-away.svg` |

### 14-calendar-planning Calendar & planning

Folder `artwork/artwork/14-calendar-planning/`

| ID | Title | File |
| --- | --- | --- |
| L0326 | A week on the sill | `L0326-a-week-on-the-sill.svg` |
| L0327 | The exposed minute train | `L0327-the-exposed-minute-train.svg` |
| L0328 | Seven flags in a week | `L0328-seven-flags-in-a-week.svg` |
| L0329 | The departure board | `L0329-the-departure-board.svg` |
| L0330 | The perpetual date stand | `L0330-the-perpetual-date-stand.svg` |
| L0331 | The full span unfolded | `L0331-the-full-span-unfolded.svg` |
| L0332 | The tower at noon | `L0332-the-tower-at-noon.svg` |
| L0333 | An orbit for each month | `L0333-an-orbit-for-each-month.svg` |
| L0334 | Ticket for the next block | `L0334-ticket-for-the-next-block.svg` |
| L0335 | Woven weekdays | `L0335-woven-weekdays.svg` |
| L0336 | Measured by the drop | `L0336-measured-by-the-drop.svg` |
| L0337 | Blocks across the fold | `L0337-blocks-across-the-fold.svg` |
| L0338 | Minute hand at the station | `L0338-minute-hand-at-the-station.svg` |
| L0339 | Pin the open afternoon | `L0339-pin-the-open-afternoon.svg` |
| L0340 | Butterfly folds | `L0340-butterfly-folds.svg` |
| L0341 | Space between appointments | `L0341-space-between-appointments.svg` |
| L0342 | The selected day | `L0342-the-selected-day.svg` |
| L0343 | Morning to evening | `L0343-morning-to-evening.svg` |
| L0344 | A place for the seminar | `L0344-a-place-for-the-seminar.svg` |
| L0345 | A spare quarter hour | `L0345-a-spare-quarter-hour.svg` |
| L0346 | The week’s cross-station | `L0346-the-week-s-cross-station.svg` |
| L0347 | Plans on the drafting bench | `L0347-plans-on-the-drafting-bench.svg` |
| L0348 | The month turns over | `L0348-the-month-turns-over.svg` |
| L0349 | River of appointments | `L0349-river-of-appointments.svg` |
| L0350 | A block put back | `L0350-a-block-put-back.svg` |

### 15-tasks-capture Tasks & capture

Folder `artwork/artwork/15-tasks-capture/`

| ID | Title | File |
| --- | --- | --- |
| L0351 | A line on the platen | `L0351-a-line-on-the-platen.svg` |
| L0352 | A thought in the grille | `L0352-a-thought-in-the-grille.svg` |
| L0353 | Paper ready for dispatch | `L0353-paper-ready-for-dispatch.svg` |
| L0354 | A task under the clip | `L0354-a-task-under-the-clip.svg` |
| L0355 | Cards in three directions | `L0355-cards-in-three-directions.svg` |
| L0356 | The camera bellows opens | `L0356-the-camera-bellows-opens.svg` |
| L0357 | First ink on rag paper | `L0357-first-ink-on-rag-paper.svg` |
| L0358 | The interrupted call | `L0358-the-interrupted-call.svg` |
| L0359 | The pin and the place | `L0359-the-pin-and-the-place.svg` |
| L0360 | Drawer of open loops | `L0360-drawer-of-open-loops.svg` |
| L0361 | An impression of done | `L0361-an-impression-of-done.svg` |
| L0362 | Put a time around it | `L0362-put-a-time-around-it.svg` |
| L0363 | A slip for the register | `L0363-a-slip-for-the-register.svg` |
| L0364 | A thought takes light | `L0364-a-thought-takes-light.svg` |
| L0365 | The pencil case unzips | `L0365-the-pencil-case-unzips.svg` |
| L0366 | The folded reply | `L0366-the-folded-reply.svg` |
| L0367 | The take recorded | `L0367-the-take-recorded.svg` |
| L0368 | A letterpress pull | `L0368-a-letterpress-pull.svg` |
| L0369 | Card fronts and backs | `L0369-card-fronts-and-backs.svg` |
| L0370 | Fresh page by the window | `L0370-fresh-page-by-the-window.svg` |
| L0371 | Sort the day’s scraps | `L0371-sort-the-day-s-scraps.svg` |
| L0372 | A quick note in transit | `L0372-a-quick-note-in-transit.svg` |
| L0373 | The rolling time slip | `L0373-the-rolling-time-slip.svg` |
| L0374 | Open at the near edge | `L0374-open-at-the-near-edge.svg` |
| L0375 | Capture cabinet | `L0375-capture-cabinet.svg` |

### 16-goals-habits Goals & habits

Folder `artwork/artwork/16-goals-habits/`

| ID | Title | File |
| --- | --- | --- |
| L0376 | The propagation house | `L0376-the-propagation-house.svg` |
| L0377 | The metronome returns | `L0377-the-metronome-returns.svg` |
| L0378 | The practice woven in | `L0378-the-practice-woven-in.svg` |
| L0379 | A trail of small returns | `L0379-a-trail-of-small-returns.svg` |
| L0380 | Set the weekly count | `L0380-set-the-weekly-count.svg` |
| L0381 | The seed drawer | `L0381-the-seed-drawer.svg` |
| L0382 | The next turn of the wheel | `L0382-the-next-turn-of-the-wheel.svg` |
| L0383 | A stitch kept | `L0383-a-stitch-kept.svg` |
| L0384 | The open practice book | `L0384-the-open-practice-book.svg` |
| L0385 | A secure next foothold | `L0385-a-secure-next-foothold.svg` |
| L0386 | A smaller watering | `L0386-a-smaller-watering.svg` |
| L0387 | The practice impression | `L0387-the-practice-impression.svg` |
| L0388 | Choose the range | `L0388-choose-the-range.svg` |
| L0389 | Under the soil line | `L0389-under-the-soil-line.svg` |
| L0390 | The rope holds | `L0390-the-rope-holds.svg` |
| L0391 | Proof in the pocket | `L0391-proof-in-the-pocket.svg` |
| L0392 | One rung at a time | `L0392-one-rung-at-a-time.svg` |
| L0393 | Back in the groove | `L0393-back-in-the-groove.svg` |
| L0394 | The chosen rhythm | `L0394-the-chosen-rhythm.svg` |
| L0395 | Seven days in tile | `L0395-seven-days-in-tile.svg` |
| L0396 | The route back | `L0396-the-route-back.svg` |
| L0397 | The choice of sources | `L0397-the-choice-of-sources.svg` |
| L0398 | The yarn gathered | `L0398-the-yarn-gathered.svg` |
| L0399 | A mark for the work | `L0399-a-mark-for-the-work.svg` |
| L0400 | A fresh week on the frame | `L0400-a-fresh-week-on-the-frame.svg` |

### 17-analytics-progress Analytics & progress

Folder `artwork/artwork/17-analytics-progress/`

| ID | Title | File |
| --- | --- | --- |
| L0401 | Measured in columns | `L0401-measured-in-columns.svg` |
| L0402 | The porcelain interval | `L0402-the-porcelain-interval.svg` |
| L0403 | Contour of the week | `L0403-contour-of-the-week.svg` |
| L0404 | Profile ribbons | `L0404-profile-ribbons.svg` |
| L0405 | A month in tesserae | `L0405-a-month-in-tesserae.svg` |
| L0406 | Ink through the week | `L0406-ink-through-the-week.svg` |
| L0407 | Calibrated to the sample | `L0407-calibrated-to-the-sample.svg` |
| L0408 | One turn of the counter | `L0408-one-turn-of-the-counter.svg` |
| L0409 | An even measure | `L0409-an-even-measure.svg` |
| L0410 | The record in layers | `L0410-the-record-in-layers.svg` |
| L0411 | A close look across time | `L0411-a-close-look-across-time.svg` |
| L0412 | The range unspooled | `L0412-the-range-unspooled.svg` |
| L0413 | Beads behind the bars | `L0413-beads-behind-the-bars.svg` |
| L0414 | From entries to trace | `L0414-from-entries-to-trace.svg` |
| L0415 | The moving cross-section | `L0415-the-moving-cross-section.svg` |
| L0416 | Check the week’s evidence | `L0416-check-the-week-s-evidence.svg` |
| L0417 | An interval in glass | `L0417-an-interval-in-glass.svg` |
| L0418 | Five peaks in the archive | `L0418-five-peaks-in-the-archive.svg` |
| L0419 | A study of sectors | `L0419-a-study-of-sectors.svg` |
| L0420 | The weekly weave | `L0420-the-weekly-weave.svg` |
| L0421 | Reading the dial | `L0421-reading-the-dial.svg` |
| L0422 | The near and far banks | `L0422-the-near-and-far-banks.svg` |
| L0423 | Daily grains | `L0423-daily-grains.svg` |
| L0424 | Look behind the total | `L0424-look-behind-the-total.svg` |
| L0425 | The last mark of the period | `L0425-the-last-mark-of-the-period.svg` |

### 18-money-accounts Money & accounts

Folder `artwork/artwork/18-money-accounts/`

| ID | Title | File |
| --- | --- | --- |
| L0426 | The colonnaded account house | `L0426-the-colonnaded-account-house.svg` |
| L0427 | In the folded leather | `L0427-in-the-folded-leather.svg` |
| L0428 | The brass-clasp purse | `L0428-the-brass-clasp-purse.svg` |
| L0429 | The numbered vault | `L0429-the-numbered-vault.svg` |
| L0430 | Three media of payment | `L0430-three-media-of-payment.svg` |
| L0431 | Engraved reserves | `L0431-engraved-reserves.svg` |
| L0432 | Chip and contact | `L0432-chip-and-contact.svg` |
| L0433 | The deposit seal | `L0433-the-deposit-seal.svg` |
| L0434 | Bound in paper | `L0434-bound-in-paper.svg` |
| L0435 | The glazed savings pig | `L0435-the-glazed-savings-pig.svg` |
| L0436 | The till drawer opened | `L0436-the-till-drawer-opened.svg` |
| L0437 | At the payment kiosk | `L0437-at-the-payment-kiosk.svg` |
| L0438 | The open passbook | `L0438-the-open-passbook.svg` |
| L0439 | A plaque on the counter | `L0439-a-plaque-on-the-counter.svg` |
| L0440 | The paired books | `L0440-the-paired-books.svg` |
| L0441 | The key to the reserve | `L0441-the-key-to-the-reserve.svg` |
| L0442 | Counterfoil and change | `L0442-counterfoil-and-change.svg` |
| L0443 | A card kept apart | `L0443-a-card-kept-apart.svg` |
| L0444 | The balanced drawer | `L0444-the-balanced-drawer.svg` |
| L0445 | The street-corner branch | `L0445-the-street-corner-branch.svg` |
| L0446 | Secured at dusk | `L0446-secured-at-dusk.svg` |
| L0447 | Four corners of the folio | `L0447-four-corners-of-the-folio.svg` |
| L0448 | The merchant’s drawer | `L0448-the-merchant-s-drawer.svg` |
| L0449 | When the link rests | `L0449-when-the-link-rests.svg` |
| L0450 | Accounts in the cabinet | `L0450-accounts-in-the-cabinet.svg` |

### 19-budgets-bills Budgets & bills

Folder `artwork/artwork/19-budgets-bills/`

| ID | Title | File |
| --- | --- | --- |
| L0451 | The envelope organizer | `L0451-the-envelope-organizer.svg` |
| L0452 | A stack of due slips | `L0452-a-stack-of-due-slips.svg` |
| L0453 | The service meter | `L0453-the-service-meter.svg` |
| L0454 | The water envelope | `L0454-the-water-envelope.svg` |
| L0455 | Rent under the roof | `L0455-rent-under-the-roof.svg` |
| L0456 | The electricity register | `L0456-the-electricity-register.svg` |
| L0457 | Three jars for the month | `L0457-three-jars-for-the-month.svg` |
| L0458 | The coin sorter | `L0458-the-coin-sorter.svg` |
| L0459 | The address on the fob | `L0459-the-address-on-the-fob.svg` |
| L0460 | A pocket for discounts | `L0460-a-pocket-for-discounts.svg` |
| L0461 | What stays in the envelope | `L0461-what-stays-in-the-envelope.svg` |
| L0462 | The due-date mechanism | `L0462-the-due-date-mechanism.svg` |
| L0463 | Household light at dusk | `L0463-household-light-at-dusk.svg` |
| L0464 | An envelope for the market | `L0464-an-envelope-for-the-market.svg` |
| L0465 | Shelter and services | `L0465-shelter-and-services.svg` |
| L0466 | First claim on the month | `L0466-first-claim-on-the-month.svg` |
| L0467 | Divide the available amount | `L0467-divide-the-available-amount.svg` |
| L0468 | The current reading | `L0468-the-current-reading.svg` |
| L0469 | Guarded reserve | `L0469-guarded-reserve.svg` |
| L0470 | The smaller bill | `L0470-the-smaller-bill.svg` |
| L0471 | A year of small payments | `L0471-a-year-of-small-payments.svg` |
| L0472 | The utility shelf | `L0472-the-utility-shelf.svg` |
| L0473 | Envelope evidence | `L0473-envelope-evidence.svg` |
| L0474 | After the fixed costs | `L0474-after-the-fixed-costs.svg` |
| L0475 | The settled file | `L0475-the-settled-file.svg` |

### 20-transactions-receipts Transactions & receipts

Folder `artwork/artwork/20-transactions-receipts/`

| ID | Title | File |
| --- | --- | --- |
| L0476 | The receipt counter | `L0476-the-receipt-counter.svg` |
| L0477 | A line from the printer | `L0477-a-line-from-the-printer.svg` |
| L0478 | The merchant’s paper fan | `L0478-the-merchant-s-paper-fan.svg` |
| L0479 | Flatbed evidence | `L0479-flatbed-evidence.svg` |
| L0480 | Loupe over the line item | `L0480-loupe-over-the-line-item.svg` |
| L0481 | The punched price tag | `L0481-the-punched-price-tag.svg` |
| L0482 | Verified with a punch | `L0482-verified-with-a-punch.svg` |
| L0483 | The crank adds up | `L0483-the-crank-adds-up.svg` |
| L0484 | Held for checking | `L0484-held-for-checking.svg` |
| L0485 | Unrolled statement | `L0485-unrolled-statement.svg` |
| L0486 | Measured at the market | `L0486-measured-at-the-market.svg` |
| L0487 | A reason for the correction | `L0487-a-reason-for-the-correction.svg` |
| L0488 | Incoming and checked | `L0488-incoming-and-checked.svg` |
| L0489 | From till to record | `L0489-from-till-to-record.svg` |
| L0490 | The statement seal | `L0490-the-statement-seal.svg` |
| L0491 | The two entries meet | `L0491-the-two-entries-meet.svg` |
| L0492 | Receipt of a repeat purchase | `L0492-receipt-of-a-repeat-purchase.svg` |
| L0493 | The source under glass | `L0493-the-source-under-glass.svg` |
| L0494 | A receipt kept with stock | `L0494-a-receipt-kept-with-stock.svg` |
| L0495 | The closing check | `L0495-the-closing-check.svg` |
| L0496 | The ledger’s margin | `L0496-the-ledger-s-margin.svg` |
| L0497 | The import bay | `L0497-the-import-bay.svg` |
| L0498 | Cash against the slip | `L0498-cash-against-the-slip.svg` |
| L0499 | The corrected impression | `L0499-the-corrected-impression.svg` |
| L0500 | The checked receipt cabinet | `L0500-the-checked-receipt-cabinet.svg` |

### 21-investments-portfolio Investments & portfolio

Folder `artwork/artwork/21-investments-portfolio/`

| ID | Title | File |
| --- | --- | --- |
| L0501 | The holding certificate | `L0501-the-holding-certificate.svg` |
| L0502 | Gold in the mix | `L0502-gold-in-the-mix.svg` |
| L0503 | Three compartments | `L0503-three-compartments.svg` |
| L0504 | Beneath the allocation | `L0504-beneath-the-allocation.svg` |
| L0505 | The kite connection | `L0505-the-kite-connection.svg` |
| L0506 | Two sides of the order | `L0506-two-sides-of-the-order.svg` |
| L0507 | Move the slider | `L0507-move-the-slider.svg` |
| L0508 | A sector set aside | `L0508-a-sector-set-aside.svg` |
| L0509 | The protected reserve | `L0509-the-protected-reserve.svg` |
| L0510 | Lots in the tax folio | `L0510-lots-in-the-tax-folio.svg` |
| L0511 | The quotation drum | `L0511-the-quotation-drum.svg` |
| L0512 | Market under the arcade | `L0512-market-under-the-arcade.svg` |
| L0513 | The import specimen | `L0513-the-import-specimen.svg` |
| L0514 | A plan on the slate | `L0514-a-plan-on-the-slate.svg` |
| L0515 | The next contribution | `L0515-the-next-contribution.svg` |
| L0516 | Outside the order scope | `L0516-outside-the-order-scope.svg` |
| L0517 | The two-ticket basket | `L0517-the-two-ticket-basket.svg` |
| L0518 | A sloop across the mix | `L0518-a-sloop-across-the-mix.svg` |
| L0519 | A cost recorded | `L0519-a-cost-recorded.svg` |
| L0520 | Target and current | `L0520-target-and-current.svg` |
| L0521 | The dated valuation | `L0521-the-dated-valuation.svg` |
| L0522 | The funding mark | `L0522-the-funding-mark.svg` |
| L0523 | To the broker window | `L0523-to-the-broker-window.svg` |
| L0524 | Gold behind glass | `L0524-gold-behind-glass.svg` |
| L0525 | The portfolio cabinet | `L0525-the-portfolio-cabinet.svg` |

### 22-decisions-forecasts Decisions & forecasts

Folder `artwork/artwork/22-decisions-forecasts/`

| ID | Title | File |
| --- | --- | --- |
| L0526 | The cash barometer | `L0526-the-cash-barometer.svg` |
| L0527 | The gel-pen decision | `L0527-the-gel-pen-decision.svg` |
| L0528 | Cab or train to campus | `L0528-cab-or-train-to-campus.svg` |
| L0529 | Chai at home or to go | `L0529-chai-at-home-or-to-go.svg` |
| L0530 | The lamp on the wishlist | `L0530-the-lamp-on-the-wishlist.svg` |
| L0531 | When pay arrives later | `L0531-when-pay-arrives-later.svg` |
| L0532 | Which way the vane turns | `L0532-which-way-the-vane-turns.svg` |
| L0533 | At the railway points | `L0533-at-the-railway-points.svg` |
| L0534 | Keep it for later | `L0534-keep-it-for-later.svg` |
| L0535 | Two vessels of evidence | `L0535-two-vessels-of-evidence.svg` |
| L0536 | A seven-day experiment | `L0536-a-seven-day-experiment.svg` |
| L0537 | The protected line | `L0537-the-protected-line.svg` |
| L0538 | The spending limit | `L0538-the-spending-limit.svg` |
| L0539 | The weekday chai trial | `L0539-the-weekday-chai-trial.svg` |
| L0540 | Fare at the arcade | `L0540-fare-at-the-arcade.svg` |
| L0541 | The delayed envelope | `L0541-the-delayed-envelope.svg` |
| L0542 | A price worth revisiting | `L0542-a-price-worth-revisiting.svg` |
| L0543 | The journal of alternatives | `L0543-the-journal-of-alternatives.svg` |
| L0544 | A night to consider | `L0544-a-night-to-consider.svg` |
| L0545 | A page for the trial | `L0545-a-page-for-the-trial.svg` |
| L0546 | Over the forecast bridge | `L0546-over-the-forecast-bridge.svg` |
| L0547 | The compared routes | `L0547-the-compared-routes.svg` |
| L0548 | The cash assumption | `L0548-the-cash-assumption.svg` |
| L0549 | One change at a time | `L0549-one-change-at-a-time.svg` |
| L0550 | The choices cabinet | `L0550-the-choices-cabinet.svg` |

### 23-supplies-shopping Supplies & shopping

Folder `artwork/artwork/23-supplies-shopping/`

| ID | Title | File |
| --- | --- | --- |
| L0551 | Market day in willow | `L0551-market-day-in-willow.svg` |
| L0552 | The milk measure | `L0552-the-milk-measure.svg` |
| L0553 | Curd under cotton | `L0553-curd-under-cotton.svg` |
| L0554 | Rice below the seal | `L0554-rice-below-the-seal.svg` |
| L0555 | Soap for the wash | `L0555-soap-for-the-wash.svg` |
| L0556 | Pens in the study drawer | `L0556-pens-in-the-study-drawer.svg` |
| L0557 | The spice circle | `L0557-the-spice-circle.svg` |
| L0558 | The market bicycle | `L0558-the-market-bicycle.svg` |
| L0559 | The wheeled list | `L0559-the-wheeled-list.svg` |
| L0560 | The produce crate | `L0560-the-produce-crate.svg` |
| L0561 | Tea on the stock shelf | `L0561-tea-on-the-stock-shelf.svg` |
| L0562 | Measured by the scoop | `L0562-measured-by-the-scoop.svg` |
| L0563 | The cool cabinet | `L0563-the-cool-cabinet.svg` |
| L0564 | Under the merchant awning | `L0564-under-the-merchant-awning.svg` |
| L0565 | The nearer date | `L0565-the-nearer-date.svg` |
| L0566 | Milk in the log | `L0566-milk-in-the-log.svg` |
| L0567 | What the unit cost | `L0567-what-the-unit-cost.svg` |
| L0568 | The empty soap dish | `L0568-the-empty-soap-dish.svg` |
| L0569 | A fresh bottle recorded | `L0569-a-fresh-bottle-recorded.svg` |
| L0570 | Three areas of stock | `L0570-three-areas-of-stock.svg` |
| L0571 | Add it to the trolley | `L0571-add-it-to-the-trolley.svg` |
| L0572 | From slip to shelf | `L0572-from-slip-to-shelf.svg` |
| L0573 | A date by the jar | `L0573-a-date-by-the-jar.svg` |
| L0574 | Ready for a stock check | `L0574-ready-for-a-stock-check.svg` |
| L0575 | A basket for the week | `L0575-a-basket-for-the-week.svg` |

### 24-money-handoffs Money handoffs

Folder `artwork/artwork/24-money-handoffs/`

| ID | Title | File |
| --- | --- | --- |
| L0576 | The payment preview | `L0576-the-payment-preview.svg` |
| L0577 | The destination register | `L0577-the-destination-register.svg` |
| L0578 | An hour of access | `L0578-an-hour-of-access.svg` |
| L0579 | The proposed metro fare | `L0579-the-proposed-metro-fare.svg` |
| L0580 | The sealed capsule | `L0580-the-sealed-capsule.svg` |
| L0581 | Wings for the dispatch | `L0581-wings-for-the-dispatch.svg` |
| L0582 | The approval key | `L0582-the-approval-key.svg` |
| L0583 | Inspect the address | `L0583-inspect-the-address.svg` |
| L0584 | The read-only shackle | `L0584-the-read-only-shackle.svg` |
| L0585 | Two semaphore positions | `L0585-two-semaphore-positions.svg` |
| L0586 | The paired connectors | `L0586-the-paired-connectors.svg` |
| L0587 | The document pouch | `L0587-the-document-pouch.svg` |
| L0588 | Through the station gate | `L0588-through-the-station-gate.svg` |
| L0589 | An entry in the registry | `L0589-an-entry-in-the-registry.svg` |
| L0590 | The crate on the gantry | `L0590-the-crate-on-the-gantry.svg` |
| L0591 | The broker’s basket | `L0591-the-broker-s-basket.svg` |
| L0592 | A shopfront to verify | `L0592-a-shopfront-to-verify.svg` |
| L0593 | The transfer bridge | `L0593-the-transfer-bridge.svg` |
| L0594 | A grant with a return route | `L0594-a-grant-with-a-return-route.svg` |
| L0595 | Preview before recording | `L0595-preview-before-recording.svg` |
| L0596 | Held at the signal | `L0596-held-at-the-signal.svg` |
| L0597 | The incoming file | `L0597-the-incoming-file.svg` |
| L0598 | Read and suggest | `L0598-read-and-suggest.svg` |
| L0599 | The reviewed return | `L0599-the-reviewed-return.svg` |
| L0600 | The handoff cabinet | `L0600-the-handoff-cabinet.svg` |

### 25-browser-discovery Browser discovery

Folder `artwork/artwork/25-browser-discovery/`

| ID | Title | File |
| --- | --- | --- |
| L0601 | The searchlight cape | `L0601-the-searchlight-cape.svg` |
| L0602 | The orchid in the search glass | `L0602-the-orchid-in-the-search-glass.svg` |
| L0603 | Atlas of an address | `L0603-atlas-of-an-address.svg` |
| L0604 | From the window seat | `L0604-from-the-window-seat.svg` |
| L0605 | Orbits of a question | `L0605-orbits-of-a-question.svg` |
| L0606 | The first ferry out | `L0606-the-first-ferry-out.svg` |
| L0607 | A field guide opens | `L0607-a-field-guide-opens.svg` |
| L0608 | The branching address | `L0608-the-branching-address.svg` |
| L0609 | Find the overlooked leaf | `L0609-find-the-overlooked-leaf.svg` |
| L0610 | Between two languages | `L0610-between-two-languages.svg` |
| L0611 | A quiet listening room | `L0611-a-quiet-listening-room.svg` |
| L0612 | The afternoon understory | `L0612-the-afternoon-understory.svg` |
| L0613 | Choose the next landing | `L0613-choose-the-next-landing.svg` |
| L0614 | Focus within the round frame | `L0614-focus-within-the-round-frame.svg` |
| L0615 | The selected passage | `L0615-the-selected-passage.svg` |
| L0616 | The nursery doorway | `L0616-the-nursery-doorway.svg` |
| L0617 | Compass for a page | `L0617-compass-for-a-page.svg` |
| L0618 | Notes across the footbridge | `L0618-notes-across-the-footbridge.svg` |
| L0619 | A closer look at the source | `L0619-a-closer-look-at-the-source.svg` |
| L0620 | The long view | `L0620-the-long-view.svg` |
| L0621 | Living room in miniature | `L0621-living-room-in-miniature.svg` |
| L0622 | Thread of yesterday | `L0622-thread-of-yesterday.svg` |
| L0623 | The unwritten itinerary | `L0623-the-unwritten-itinerary.svg` |
| L0624 | Return by the beacon | `L0624-return-by-the-beacon.svg` |
| L0625 | The house of shortcuts | `L0625-the-house-of-shortcuts.svg` |

### 26-tabs-navigation Tabs & navigation

Folder `artwork/artwork/26-tabs-navigation/`

| ID | Title | File |
| --- | --- | --- |
| L0626 | The revolving tab index | `L0626-the-revolving-tab-index.svg` |
| L0627 | Switch at the junction | `L0627-switch-at-the-junction.svg` |
| L0628 | Windows in a fan | `L0628-windows-in-a-fan.svg` |
| L0629 | The private cable car | `L0629-the-private-cable-car.svg` |
| L0630 | A room beside the reader | `L0630-a-room-beside-the-reader.svg` |
| L0631 | Spotlight on one tab | `L0631-spotlight-on-one-tab.svg` |
| L0632 | A dock for the tutor | `L0632-a-dock-for-the-tutor.svg` |
| L0633 | The bubble mooring | `L0633-the-bubble-mooring.svg` |
| L0634 | Alongside the keyboard | `L0634-alongside-the-keyboard.svg` |
| L0635 | A shelf for small controls | `L0635-a-shelf-for-small-controls.svg` |
| L0636 | The two-pane easel | `L0636-the-two-pane-easel.svg` |
| L0637 | The window lifts free | `L0637-the-window-lifts-free.svg` |
| L0638 | A stair between sessions | `L0638-a-stair-between-sessions.svg` |
| L0639 | Search along the spine | `L0639-search-along-the-spine.svg` |
| L0640 | Tabs under one roof | `L0640-tabs-under-one-roof.svg` |
| L0641 | The last page visited | `L0641-the-last-page-visited.svg` |
| L0642 | The bridge between devices | `L0642-the-bridge-between-devices.svg` |
| L0643 | Clearing a place to begin | `L0643-clearing-a-place-to-begin.svg` |
| L0644 | A window over the film | `L0644-a-window-over-the-film.svg` |
| L0645 | The travelling tab | `L0645-the-travelling-tab.svg` |
| L0646 | Switchback kiosk | `L0646-switchback-kiosk.svg` |
| L0647 | The notebook landing | `L0647-the-notebook-landing.svg` |
| L0648 | Borrowed corner of the desk | `L0648-borrowed-corner-of-the-desk.svg` |
| L0649 | Search the tab strata | `L0649-search-the-tab-strata.svg` |
| L0650 | The route home | `L0650-the-route-home.svg` |

### 27-bookmarks-collections Bookmarks & collections

Folder `artwork/artwork/27-bookmarks-collections/`

| ID | Title | File |
| --- | --- | --- |
| L0651 | The orchid index | `L0651-the-orchid-index.svg` |
| L0652 | A folder for houseplants | `L0652-a-folder-for-houseplants.svg` |
| L0653 | The reading-list trolley | `L0653-the-reading-list-trolley.svg` |
| L0654 | The ribbon finds its page | `L0654-the-ribbon-finds-its-page.svg` |
| L0655 | The nursery seed packet | `L0655-the-nursery-seed-packet.svg` |
| L0656 | Care notes in green | `L0656-care-notes-in-green.svg` |
| L0657 | The collection cartographer | `L0657-the-collection-cartographer.svg` |
| L0658 | Books in the clerestory | `L0658-books-in-the-clerestory.svg` |
| L0659 | Save the pressed leaf | `L0659-save-the-pressed-leaf.svg` |
| L0660 | Reading slips in rotation | `L0660-reading-slips-in-rotation.svg` |
| L0661 | The annotated shelf | `L0661-the-annotated-shelf.svg` |
| L0662 | Nursery in a basket | `L0662-nursery-in-a-basket.svg` |
| L0663 | Cuttings in the catalog | `L0663-cuttings-in-the-catalog.svg` |
| L0664 | The saved image slip | `L0664-the-saved-image-slip.svg` |
| L0665 | A link at the quay | `L0665-a-link-at-the-quay.svg` |
| L0666 | Index of the reading room | `L0666-index-of-the-reading-room.svg` |
| L0667 | The paper record mark | `L0667-the-paper-record-mark.svg` |
| L0668 | Bookmarks under the lens | `L0668-bookmarks-under-the-lens.svg` |
| L0669 | The bookshelf passage | `L0669-the-bookshelf-passage.svg` |
| L0670 | The wrapped collection | `L0670-the-wrapped-collection.svg` |
| L0671 | A shelf of sources | `L0671-a-shelf-of-sources.svg` |
| L0672 | The entry takes root | `L0672-the-entry-takes-root.svg` |
| L0673 | The short-list balance | `L0673-the-short-list-balance.svg` |
| L0674 | Saved links after dusk | `L0674-saved-links-after-dusk.svg` |
| L0675 | Carry the archive | `L0675-carry-the-archive.svg` |

### 28-downloads-media Downloads & media

Folder `artwork/artwork/28-downloads-media/`

| ID | Title | File |
| --- | --- | --- |
| L0676 | The film archive projector | `L0676-the-film-archive-projector.svg` |
| L0677 | Parachute for a paper bundle | `L0677-parachute-for-a-paper-bundle.svg` |
| L0678 | Sound in the earcups | `L0678-sound-in-the-earcups.svg` |
| L0679 | The orchid photograph | `L0679-the-orchid-photograph.svg` |
| L0680 | The archive winding room | `L0680-the-archive-winding-room.svg` |
| L0681 | Paused on the turntable | `L0681-paused-on-the-turntable.svg` |
| L0682 | A lecture in the pocket | `L0682-a-lecture-in-the-pocket.svg` |
| L0683 | Files on the receiving dock | `L0683-files-on-the-receiving-dock.svg` |
| L0684 | The rooftop document | `L0684-the-rooftop-document.svg` |
| L0685 | A cloud takes the lower route | `L0685-a-cloud-takes-the-lower-route.svg` |
| L0686 | Respool the lecture | `L0686-respool-the-lecture.svg` |
| L0687 | Frame from the nursery | `L0687-frame-from-the-nursery.svg` |
| L0688 | Chapters through the horn | `L0688-chapters-through-the-horn.svg` |
| L0689 | A small screen afloat | `L0689-a-small-screen-afloat.svg` |
| L0690 | The removable drive | `L0690-the-removable-drive.svg` |
| L0691 | Drop through the file sorter | `L0691-drop-through-the-file-sorter.svg` |
| L0692 | The listening signal | `L0692-the-listening-signal.svg` |
| L0693 | Bring the sound back | `L0693-bring-the-sound-back.svg` |
| L0694 | Take the saved film | `L0694-take-the-saved-film.svg` |
| L0695 | Playback at full span | `L0695-playback-at-full-span.svg` |
| L0696 | Image provenance cabinet | `L0696-image-provenance-cabinet.svg` |
| L0697 | Offline listening pack | `L0697-offline-listening-pack.svg` |
| L0698 | The new take | `L0698-the-new-take.svg` |
| L0699 | The saved waveform | `L0699-the-saved-waveform.svg` |
| L0700 | The media shelf | `L0700-the-media-shelf.svg` |

### 29-privacy-security Privacy & security

Folder `artwork/artwork/29-privacy-security/`

| ID | Title | File |
| --- | --- | --- |
| L0701 | Lantern at the private gate | `L0701-lantern-at-the-private-gate.svg` |
| L0702 | The consent seal | `L0702-the-consent-seal.svg` |
| L0703 | The garden latch | `L0703-the-garden-latch.svg` |
| L0704 | Authorization through the keyhole | `L0704-authorization-through-the-keyhole.svg` |
| L0705 | The three held keys | `L0705-the-three-held-keys.svg` |
| L0706 | A shrouded view | `L0706-a-shrouded-view.svg` |
| L0707 | Give the scope a closer look | `L0707-give-the-scope-a-closer-look.svg` |
| L0708 | The closed iris | `L0708-the-closed-iris.svg` |
| L0709 | The local vault | `L0709-the-local-vault.svg` |
| L0710 | Private tabs in folds | `L0710-private-tabs-in-folds.svg` |
| L0711 | The clean paper trail | `L0711-the-clean-paper-trail.svg` |
| L0712 | The trusted crossing | `L0712-the-trusted-crossing.svg` |
| L0713 | The locked keepsake | `L0713-the-locked-keepsake.svg` |
| L0714 | The bounds of access | `L0714-the-bounds-of-access.svg` |
| L0715 | Permission in the glasshouse | `L0715-permission-in-the-glasshouse.svg` |
| L0716 | Private search at the rim | `L0716-private-search-at-the-rim.svg` |
| L0717 | The return credential | `L0717-the-return-credential.svg` |
| L0718 | A box for a single session | `L0718-a-box-for-a-single-session.svg` |
| L0719 | The permission balance | `L0719-the-permission-balance.svg` |
| L0720 | Scope of the site | `L0720-scope-of-the-site.svg` |
| L0721 | The protected handoff | `L0721-the-protected-handoff.svg` |
| L0722 | Shelter the health record | `L0722-shelter-the-health-record.svg` |
| L0723 | The locked drawer review | `L0723-the-locked-drawer-review.svg` |
| L0724 | The visible stop lever | `L0724-the-visible-stop-lever.svg` |
| L0725 | The removable record | `L0725-the-removable-record.svg` |

### 30-companion-research Companion research

Folder `artwork/artwork/30-companion-research/`

| ID | Title | File |
| --- | --- | --- |
| L0726 | The rooftop solar study | `L0726-the-rooftop-solar-study.svg` |
| L0727 | The field question | `L0727-the-field-question.svg` |
| L0728 | Pick the specimen | `L0728-pick-the-specimen.svg` |
| L0729 | The markup drawing desk | `L0729-the-markup-drawing-desk.svg` |
| L0730 | An annotated page flies | `L0730-an-annotated-page-flies.svg` |
| L0731 | The pinboard reply | `L0731-the-pinboard-reply.svg` |
| L0732 | Hand over the field notes | `L0732-hand-over-the-field-notes.svg` |
| L0733 | Ask beside the article | `L0733-ask-beside-the-article.svg` |
| L0734 | Weigh two answers | `L0734-weigh-two-answers.svg` |
| L0735 | Pinned answer constellation | `L0735-pinned-answer-constellation.svg` |
| L0736 | The source-view tripod | `L0736-the-source-view-tripod.svg` |
| L0737 | The portrait attribution lens | `L0737-the-portrait-attribution-lens.svg` |
| L0738 | Set the scope of the survey | `L0738-set-the-scope-of-the-survey.svg` |
| L0739 | Trace the live investigation | `L0739-trace-the-live-investigation.svg` |
| L0740 | The unverified margin | `L0740-the-unverified-margin.svg` |
| L0741 | The solar measurement | `L0741-the-solar-measurement.svg` |
| L0742 | Evidence from different heights | `L0742-evidence-from-different-heights.svg` |
| L0743 | The research funnel | `L0743-the-research-funnel.svg` |
| L0744 | Alternative energy horizon | `L0744-alternative-energy-horizon.svg` |
| L0745 | The map of open questions | `L0745-the-map-of-open-questions.svg` |
| L0746 | Research in a side window | `L0746-research-in-a-side-window.svg` |
| L0747 | A saved moment in the stream | `L0747-a-saved-moment-in-the-stream.svg` |
| L0748 | The evidence keeper | `L0748-the-evidence-keeper.svg` |
| L0749 | The operating band | `L0749-the-operating-band.svg` |
| L0750 | Keep the chosen output | `L0750-keep-the-chosen-output.svg` |

### 31-life-mail Life mail

Folder `artwork/artwork/31-life-mail/`

| ID | Title | File |
| --- | --- | --- |
| L0751 | The seminar pigeonholes | `L0751-the-seminar-pigeonholes.svg` |
| L0752 | The last hand-in | `L0752-the-last-hand-in.svg` |
| L0753 | The notebook in transit | `L0753-the-notebook-in-transit.svg` |
| L0754 | Post from the institute | `L0754-post-from-the-institute.svg` |
| L0755 | Room on the calendar | `L0755-room-on-the-calendar.svg` |
| L0756 | Proofs before the bell | `L0756-proofs-before-the-bell.svg` |
| L0757 | A delivery across water | `L0757-a-delivery-across-water.svg` |
| L0758 | Three letters ready for sorting | `L0758-three-letters-ready-for-sorting.svg` |
| L0759 | The travelling seminar notice | `L0759-the-travelling-seminar-notice.svg` |
| L0760 | The addressed paper plane | `L0760-the-addressed-paper-plane.svg` |
| L0761 | Carry the reading list | `L0761-carry-the-reading-list.svg` |
| L0762 | The assignment stamp | `L0762-the-assignment-stamp.svg` |
| L0763 | The delivery counterfoil | `L0763-the-delivery-counterfoil.svg` |
| L0764 | The post office shelf | `L0764-the-post-office-shelf.svg` |
| L0765 | The source credential | `L0765-the-source-credential.svg` |
| L0766 | Return to the mail index | `L0766-return-to-the-mail-index.svg` |
| L0767 | Mail for the next block | `L0767-mail-for-the-next-block.svg` |
| L0768 | Margin of a problem notice | `L0768-margin-of-a-problem-notice.svg` |
| L0769 | The parcel veil lifts | `L0769-the-parcel-veil-lifts.svg` |
| L0770 | The open correspondence ledger | `L0770-the-open-correspondence-ledger.svg` |
| L0771 | Two sources at the bridge | `L0771-two-sources-at-the-bridge.svg` |
| L0772 | Indexed under one seal | `L0772-indexed-under-one-seal.svg` |
| L0773 | Bring the follow-up home | `L0773-bring-the-follow-up-home.svg` |
| L0774 | The delivery lookout | `L0774-the-delivery-lookout.svg` |
| L0775 | The week in the mailbag | `L0775-the-week-in-the-mailbag.svg` |

### 32-memory-reflection Memory & reflection

Folder `artwork/artwork/32-memory-reflection/`

| ID | Title | File |
| --- | --- | --- |
| L0776 | The kept orchid | `L0776-the-kept-orchid.svg` |
| L0777 | Threads of a remembered week | `L0777-threads-of-a-remembered-week.svg` |
| L0778 | An album of small observations | `L0778-an-album-of-small-observations.svg` |
| L0779 | The memory under review | `L0779-the-memory-under-review.svg` |
| L0780 | The amended margin | `L0780-the-amended-margin.svg` |
| L0781 | A seed for later | `L0781-a-seed-for-later.svg` |
| L0782 | The dismissed slip | `L0782-the-dismissed-slip.svg` |
| L0783 | A cabinet of interests | `L0783-a-cabinet-of-interests.svg` |
| L0784 | The long lecture reel | `L0784-the-long-lecture-reel.svg` |
| L0785 | The retained cutting | `L0785-the-retained-cutting.svg` |
| L0786 | What the page suggested | `L0786-what-the-page-suggested.svg` |
| L0787 | The unkept paper boat | `L0787-the-unkept-paper-boat.svg` |
| L0788 | The orchid in the locket | `L0788-the-orchid-in-the-locket.svg` |
| L0789 | A collection for listening | `L0789-a-collection-for-listening.svg` |
| L0790 | The private category gate | `L0790-the-private-category-gate.svg` |
| L0791 | A notebook sets down roots | `L0791-a-notebook-sets-down-roots.svg` |
| L0792 | The flower in the dossier | `L0792-the-flower-in-the-dossier.svg` |
| L0793 | Seven days in a spiral | `L0793-seven-days-in-a-spiral.svg` |
| L0794 | The kept-thread bobbin | `L0794-the-kept-thread-bobbin.svg` |
| L0795 | Separate the story from the source | `L0795-separate-the-story-from-the-source.svg` |
| L0796 | Orchid by the north window | `L0796-orchid-by-the-north-window.svg` |
| L0797 | The saved packet shelf | `L0797-the-saved-packet-shelf.svg` |
| L0798 | The changing shoreline | `L0798-the-changing-shoreline.svg` |
| L0799 | A different label | `L0799-a-different-label.svg` |
| L0800 | The quiet path home | `L0800-the-quiet-path-home.svg` |

### 33-connections-sync Connections & sync

Folder `artwork/artwork/33-connections-sync/`

| ID | Title | File |
| --- | --- | --- |
| L0801 | The public-source switchboard | `L0801-the-public-source-switchboard.svg` |
| L0802 | The arXiv reading bridge | `L0802-the-arxiv-reading-bridge.svg` |
| L0803 | The public branch | `L0803-the-public-branch.svg` |
| L0804 | Clips from the subscribed channel | `L0804-clips-from-the-subscribed-channel.svg` |
| L0805 | The mail source reconnects | `L0805-the-mail-source-reconnects.svg` |
| L0806 | Source boxes on the shelf | `L0806-source-boxes-on-the-shelf.svg` |
| L0807 | Two shores, one ferry | `L0807-two-shores-one-ferry.svg` |
| L0808 | Phone on the handoff platform | `L0808-phone-on-the-handoff-platform.svg` |
| L0809 | The health access gate | `L0809-the-health-access-gate.svg` |
| L0810 | A clock for screen time | `L0810-a-clock-for-screen-time.svg` |
| L0811 | The institute mail relay | `L0811-the-institute-mail-relay.svg` |
| L0812 | Permission before the channel opens | `L0812-permission-before-the-channel-opens.svg` |
| L0813 | The paper-query index | `L0813-the-paper-query-index.svg` |
| L0814 | Following the source route | `L0814-following-the-source-route.svg` |
| L0815 | The channel tuning dial | `L0815-the-channel-tuning-dial.svg` |
| L0816 | A credential for the tutor | `L0816-a-credential-for-the-tutor.svg` |
| L0817 | A source to follow | `L0817-a-source-to-follow.svg` |
| L0818 | The paused pipeline | `L0818-the-paused-pipeline.svg` |
| L0819 | The inspected backup | `L0819-the-inspected-backup.svg` |
| L0820 | The safe capture token | `L0820-the-safe-capture-token.svg` |
| L0821 | Workspace data in transit | `L0821-workspace-data-in-transit.svg` |
| L0822 | A woven connection | `L0822-a-woven-connection.svg` |
| L0823 | A source in the private room | `L0823-a-source-in-the-private-room.svg` |
| L0824 | Return the signal | `L0824-return-the-signal.svg` |
| L0825 | Endpoints in formation | `L0825-endpoints-in-formation.svg` |

### 34-settings-personalization Settings & personalization

Folder `artwork/artwork/34-settings-personalization/`

| ID | Title | File |
| --- | --- | --- |
| L0826 | Fan of workspace colors | `L0826-fan-of-workspace-colors.svg` |
| L0827 | Graphite after dusk | `L0827-graphite-after-dusk.svg` |
| L0828 | Dial the workspace in | `L0828-dial-the-workspace-in.svg` |
| L0829 | The reminder instrument | `L0829-the-reminder-instrument.svg` |
| L0830 | The study capacity meter | `L0830-the-study-capacity-meter.svg` |
| L0831 | A subject on the shelf | `L0831-a-subject-on-the-shelf.svg` |
| L0832 | Compass for the study plan | `L0832-compass-for-the-study-plan.svg` |
| L0833 | Choose the practice rhythm | `L0833-choose-the-practice-rhythm.svg` |
| L0834 | A tutorial conversation | `L0834-a-tutorial-conversation.svg` |
| L0835 | The experimental workbench | `L0835-the-experimental-workbench.svg` |
| L0836 | The structured export | `L0836-the-structured-export.svg` |
| L0837 | The controlled capture key | `L0837-the-controlled-capture-key.svg` |
| L0838 | The account archive | `L0838-the-account-archive.svg` |
| L0839 | The difficult decision | `L0839-the-difficult-decision.svg` |
| L0840 | Kaleidoscope of appearance | `L0840-kaleidoscope-of-appearance.svg` |
| L0841 | The tutor connection patch | `L0841-the-tutor-connection-patch.svg` |
| L0842 | Analysis in the notebook | `L0842-analysis-in-the-notebook.svg` |
| L0843 | A knot of subject links | `L0843-a-knot-of-subject-links.svg` |
| L0844 | A balance for algebra | `L0844-a-balance-for-algebra.svg` |
| L0845 | The new subject seed | `L0845-the-new-subject-seed.svg` |
| L0846 | Mechanism behind the dial | `L0846-mechanism-behind-the-dial.svg` |
| L0847 | Study settings in detail | `L0847-study-settings-in-detail.svg` |
| L0848 | A plan that breathes | `L0848-a-plan-that-breathes.svg` |
| L0849 | The reminder doorway | `L0849-the-reminder-doorway.svg` |
| L0850 | The personal settings folio | `L0850-the-personal-settings-folio.svg` |

### 35-onboarding-support Onboarding & support

Folder `artwork/artwork/35-onboarding-support/`

| ID | Title | File |
| --- | --- | --- |
| L0851 | The first open door | `L0851-the-first-open-door.svg` |
| L0852 | A guide to the tutor connection | `L0852-a-guide-to-the-tutor-connection.svg` |
| L0853 | One choice on the worktable | `L0853-one-choice-on-the-worktable.svg` |
| L0854 | The empty shelf awaits | `L0854-the-empty-shelf-awaits.svg` |
| L0855 | Setting out from the shore | `L0855-setting-out-from-the-shore.svg` |
| L0856 | The support buoy | `L0856-the-support-buoy.svg` |
| L0857 | Practice with the toolkit | `L0857-practice-with-the-toolkit.svg` |
| L0858 | The tutor greeting | `L0858-the-tutor-greeting.svg` |
| L0859 | The first path marker | `L0859-the-first-path-marker.svg` |
| L0860 | The welcome light | `L0860-the-welcome-light.svg` |
| L0861 | The provider threshold | `L0861-the-provider-threshold.svg` |
| L0862 | A note on consent | `L0862-a-note-on-consent.svg` |
| L0863 | Three stations to the tutor | `L0863-three-stations-to-the-tutor.svg` |
| L0864 | Open your reading room | `L0864-open-your-reading-room.svg` |
| L0865 | Add the first material | `L0865-add-the-first-material.svg` |
| L0866 | A seed in the study path | `L0866-a-seed-in-the-study-path.svg` |
| L0867 | The empty command line | `L0867-the-empty-command-line.svg` |
| L0868 | The help signal climbs | `L0868-the-help-signal-climbs.svg` |
| L0869 | The offline companion | `L0869-the-offline-companion.svg` |
| L0870 | Route back to Today | `L0870-route-back-to-today.svg` |
| L0871 | The first mail connection | `L0871-the-first-mail-connection.svg` |
| L0872 | One choice at the gate | `L0872-one-choice-at-the-gate.svg` |
| L0873 | Start with a small note | `L0873-start-with-a-small-note.svg` |
| L0874 | The setup tool roll | `L0874-the-setup-tool-roll.svg` |
| L0875 | The next chapter opens | `L0875-the-next-chapter-opens.svg` |

### 36-app-states-feedback App states & feedback

Folder `artwork/artwork/36-app-states-feedback/`

| ID | Title | File |
| --- | --- | --- |
| L0876 | A bench before the beginning | `L0876-a-bench-before-the-beginning.svg` |
| L0877 | The sand still falls | `L0877-the-sand-still-falls.svg` |
| L0878 | Recover the saved route | `L0878-recover-the-saved-route.svg` |
| L0879 | The pressed return key | `L0879-the-pressed-return-key.svg` |
| L0880 | The sleeping toggle | `L0880-the-sleeping-toggle.svg` |
| L0881 | The ready signal | `L0881-the-ready-signal.svg` |
| L0882 | The next clear step | `L0882-the-next-clear-step.svg` |
| L0883 | A retry at the winch | `L0883-a-retry-at-the-winch.svg` |
| L0884 | Waiting for the source | `L0884-waiting-for-the-source.svg` |
| L0885 | The connection can return | `L0885-the-connection-can-return.svg` |
| L0886 | The first record arrives | `L0886-the-first-record-arrives.svg` |
| L0887 | The empty reader cradle | `L0887-the-empty-reader-cradle.svg` |
| L0888 | A quiet temporary harbor | `L0888-a-quiet-temporary-harbor.svg` |
| L0889 | The chosen control | `L0889-the-chosen-control.svg` |
| L0890 | Signal in the mist | `L0890-signal-in-the-mist.svg` |
| L0891 | The saved backup lamp | `L0891-the-saved-backup-lamp.svg` |
| L0892 | Reroute at the fork | `L0892-reroute-at-the-fork.svg` |
| L0893 | The unfinished weave | `L0893-the-unfinished-weave.svg` |
| L0894 | A little local repair | `L0894-a-little-local-repair.svg` |
| L0895 | A seat for the new intention | `L0895-a-seat-for-the-new-intention.svg` |
| L0896 | The feedback relay | `L0896-the-feedback-relay.svg` |
| L0897 | All signs in alignment | `L0897-all-signs-in-alignment.svg` |
| L0898 | The path opens again | `L0898-the-path-opens-again.svg` |
| L0899 | The last available plan | `L0899-the-last-available-plan.svg` |
| L0900 | Welcome back to the shell | `L0900-welcome-back-to-the-shell.svg` |

### 37-focus-deep-work Focus & deep work

Folder `artwork/artwork/37-focus-deep-work/`

| ID | Title | File |
| --- | --- | --- |
| L0901 | Amber hourglass | `L0901-amber-hourglass.svg` |
| L0902 | Listening cove | `L0902-listening-cove.svg` |
| L0903 | The intention desk | `L0903-the-intention-desk.svg` |
| L0904 | A lamp for one page | `L0904-a-lamp-for-one-page.svg` |
| L0905 | Offline sketchbook | `L0905-offline-sketchbook.svg` |
| L0906 | The rain-window ritual | `L0906-the-rain-window-ritual.svg` |
| L0907 | The telescope session | `L0907-the-telescope-session.svg` |
| L0908 | Tea before the task | `L0908-tea-before-the-task.svg` |
| L0909 | The quiet metronome | `L0909-the-quiet-metronome.svg` |
| L0910 | Beneath the reading canopy | `L0910-beneath-the-reading-canopy.svg` |
| L0911 | The deep-work island | `L0911-the-deep-work-island.svg` |
| L0912 | Focus by candlelight | `L0912-focus-by-candlelight.svg` |
| L0913 | The parked-thought basket | `L0913-the-parked-thought-basket.svg` |
| L0914 | The focus dial | `L0914-the-focus-dial.svg` |
| L0915 | Return to the desk | `L0915-return-to-the-desk.svg` |
| L0916 | A break in the garden | `L0916-a-break-in-the-garden.svg` |
| L0917 | The forest listening post | `L0917-the-forest-listening-post.svg` |
| L0918 | The analogue workbench | `L0918-the-analogue-workbench.svg` |
| L0919 | The night-shift alcove | `L0919-the-night-shift-alcove.svg` |
| L0920 | Three deliberate steps | `L0920-three-deliberate-steps.svg` |
| L0921 | The paper-crane pause | `L0921-the-paper-crane-pause.svg` |
| L0922 | One-tab sanctuary | `L0922-one-tab-sanctuary.svg` |
| L0923 | The writing cabin | `L0923-the-writing-cabin.svg` |
| L0924 | The last page | `L0924-the-last-page.svg` |
| L0925 | A clear surface | `L0925-a-clear-surface.svg` |

### 38-mindful-practices Mindful practices

Folder `artwork/artwork/38-mindful-practices/`

| ID | Title | File |
| --- | --- | --- |
| L0926 | Breath across still water | `L0926-breath-across-still-water.svg` |
| L0927 | A breath between stones | `L0927-a-breath-between-stones.svg` |
| L0928 | The bamboo path | `L0928-the-bamboo-path.svg` |
| L0929 | The unhurried tea ceremony | `L0929-the-unhurried-tea-ceremony.svg` |
| L0930 | Clouds with nowhere to be | `L0930-clouds-with-nowhere-to-be.svg` |
| L0931 | A circle of sound | `L0931-a-circle-of-sound.svg` |
| L0932 | Room to breathe in the forest | `L0932-room-to-breathe-in-the-forest.svg` |
| L0933 | The moon kept in water | `L0933-the-moon-kept-in-water.svg` |
| L0934 | An arch of desert quiet | `L0934-an-arch-of-desert-quiet.svg` |
| L0935 | The shore at first light | `L0935-the-shore-at-first-light.svg` |
| L0936 | Rain resting on a leaf | `L0936-rain-resting-on-a-leaf.svg` |
| L0937 | Seven points of warmth | `L0937-seven-points-of-warmth.svg` |
| L0938 | The slow spiral garden | `L0938-the-slow-spiral-garden.svg` |
| L0939 | Water through the quiet gate | `L0939-water-through-the-quiet-gate.svg` |
| L0940 | Crossing the still pond | `L0940-crossing-the-still-pond.svg` |
| L0941 | A pause among lavender | `L0941-a-pause-among-lavender.svg` |
| L0942 | The hush after snowfall | `L0942-the-hush-after-snowfall.svg` |
| L0943 | A whole world in one drop | `L0943-a-whole-world-in-one-drop.svg` |
| L0944 | The rhythm of the tide | `L0944-the-rhythm-of-the-tide.svg` |
| L0945 | Two notes in the branches | `L0945-two-notes-in-the-branches.svg` |
| L0946 | Bells on the veranda | `L0946-bells-on-the-veranda.svg` |
| L0947 | A paper crane comes to rest | `L0947-a-paper-crane-comes-to-rest.svg` |
| L0948 | The reflection journal | `L0948-the-reflection-journal.svg` |
| L0949 | Chambers of a quiet shell | `L0949-chambers-of-a-quiet-shell.svg` |
| L0950 | Lanterns after the rain | `L0950-lanterns-after-the-rain.svg` |

### 39-botanical-milestones Botanical milestones

Folder `artwork/artwork/39-botanical-milestones/`

| ID | Title | File |
| --- | --- | --- |
| L0951 | The first living root | `L0951-the-first-living-root.svg` |
| L0952 | The unfurling fern | `L0952-the-unfurling-fern.svg` |
| L0953 | The orchid learns the light | `L0953-the-orchid-learns-the-light.svg` |
| L0954 | A branch full of lemons | `L0954-a-branch-full-of-lemons.svg` |
| L0955 | The wide-leaf milestone | `L0955-the-wide-leaf-milestone.svg` |
| L0956 | A constellation of succulents | `L0956-a-constellation-of-succulents.svg` |
| L0957 | The patient little tree | `L0957-the-patient-little-tree.svg` |
| L0958 | Four stems held together | `L0958-four-stems-held-together.svg` |
| L0959 | Turning toward the sun | `L0959-turning-toward-the-sun.svg` |
| L0960 | A ribbon around lavender | `L0960-a-ribbon-around-lavender.svg` |
| L0961 | Magnolia at the open window | `L0961-magnolia-at-the-open-window.svg` |
| L0962 | The layered camellia | `L0962-the-layered-camellia.svg` |
| L0963 | The water garden opens | `L0963-the-water-garden-opens.svg` |
| L0964 | Poppies at their own pace | `L0964-poppies-at-their-own-pace.svg` |
| L0965 | A world under glass | `L0965-a-world-under-glass.svg` |
| L0966 | The softness of cotton | `L0966-the-softness-of-cotton.svg` |
| L0967 | The oak and its beginning | `L0967-the-oak-and-its-beginning.svg` |
| L0968 | Golden fans of ginkgo | `L0968-golden-fans-of-ginkgo.svg` |
| L0969 | A harvest of small berries | `L0969-a-harvest-of-small-berries.svg` |
| L0970 | The maple turns a page | `L0970-the-maple-turns-a-page.svg` |
| L0971 | An olive branch for today | `L0971-an-olive-branch-for-today.svg` |
| L0972 | A flower in the dry season | `L0972-a-flower-in-the-dry-season.svg` |
| L0973 | The air-plant orbit | `L0973-the-air-plant-orbit.svg` |
| L0974 | The waterlily held in glass | `L0974-the-waterlily-held-in-glass.svg` |
| L0975 | A garden of small wins | `L0975-a-garden-of-small-wins.svg` |

### 40-environments-seasons Environments & seasons

Folder `artwork/artwork/40-environments-seasons/`

| ID | Title | File |
| --- | --- | --- |
| L0976 | The evening observatory | `L0976-the-evening-observatory.svg` |
| L0977 | The sunlit archive | `L0977-the-sunlit-archive.svg` |
| L0978 | A terrace above the clouds | `L0978-a-terrace-above-the-clouds.svg` |
| L0979 | Rain on the glasshouse | `L0979-rain-on-the-glasshouse.svg` |
| L0980 | A library in the paper mountains | `L0980-a-library-in-the-paper-mountains.svg` |
| L0981 | The coastal compass cabin | `L0981-the-coastal-compass-cabin.svg` |
| L0982 | Lanterns along the river | `L0982-lanterns-along-the-river.svg` |
| L0983 | The desert astronomy tent | `L0983-the-desert-astronomy-tent.svg` |
| L0984 | The winter reading chalet | `L0984-the-winter-reading-chalet.svg` |
| L0985 | The midnight rooftop garden | `L0985-the-midnight-rooftop-garden.svg` |
| L0986 | A saffron orchard afternoon | `L0986-a-saffron-orchard-afternoon.svg` |
| L0987 | The alpine suspension bridge | `L0987-the-alpine-suspension-bridge.svg` |
| L0988 | Mist in the bamboo courtyard | `L0988-mist-in-the-bamboo-courtyard.svg` |
| L0989 | The lakeside boathouse | `L0989-the-lakeside-boathouse.svg` |
| L0990 | The seaside windmill | `L0990-the-seaside-windmill.svg` |
| L0991 | The violet planetarium | `L0991-the-violet-planetarium.svg` |
| L0992 | The floating map islands | `L0992-the-floating-map-islands.svg` |
| L0993 | The coral canyon staircase | `L0993-the-coral-canyon-staircase.svg` |
| L0994 | The city at blue hour | `L0994-the-city-at-blue-hour.svg` |
| L0995 | The garden under the skylight | `L0995-the-garden-under-the-skylight.svg` |
| L0996 | The spring boardwalk | `L0996-the-spring-boardwalk.svg` |
| L0997 | The autumn reading station | `L0997-the-autumn-reading-station.svg` |
| L0998 | The summer notebook dock | `L0998-the-summer-notebook-dock.svg` |
| L0999 | The monsoon study balcony | `L0999-the-monsoon-study-balcony.svg` |
| L1000 | The solstice amphitheater | `L1000-the-solstice-amphitheater.svg` |

## Artwork expansion: scenes and icons

`lemma-expansion-2000.zip` from the same Drive folder (not in the brief; added because it was made for these screens): 1,000 more scenes (L1001 to L2000, 4:3) and 1,000 compact icons (I0001 to I1000, 32 × 32 viewBox, shown at 24 px inside a larger labelled target), including shared controls such as navigation. `lemma-icons-1000.zip` in the Drive folder is the icons part of this package, file for file, so it is not repeated; the Owner marked these icons for use across Lemma to enhance the visuals, and `icons/README.md` is the guide to them (contact sheets in `icons/sheets/`, suggested collections for each section in `icons/icons-by-section.csv`). Start with `expansion-2000/START-HERE.md` (scene and icon pairs for Android, core and Browser screens; also `placement-picks.json`), then `DESIGN-AND-INTEGRATION.md` and `SOURCE-AND-GAP-GUIDE.md`. `manifest.json` covers all 2,000 (`scene-manifest.json` and `icon-manifest.json` split them); `asset-index.ts` is a typed index. Browse them in `lemma-expansion-gallery.html` or `previews/lemma-expansion-atlas.pdf`.

**Scenes**

### s01-share-intake Android share intake

Folder `expansion-2000/scenes/s01-share-intake/`

| ID | Title | File |
| --- | --- | --- |
| L1001 | The receiving table | `L1001-the-receiving-table.svg` |
| L1002 | One parcel, one source | `L1002-one-parcel-one-source.svg` |
| L1003 | The five-slot sorting rail | `L1003-the-five-slot-sorting-rail.svg` |
| L1004 | A printed page at the press | `L1004-a-printed-page-at-the-press.svg` |
| L1005 | Typesetter's intake rack | `L1005-typesetter-s-intake-rack.svg` |
| L1006 | A manuscript with four bullets | `L1006-a-manuscript-with-four-bullets.svg` |
| L1007 | Photograph over the receipt slot | `L1007-photograph-over-the-receipt-slot.svg` |
| L1008 | At the comma ledger | `L1008-at-the-comma-ledger.svg` |
| L1009 | Files with a spine | `L1009-files-with-a-spine.svg` |
| L1010 | Parallel fields in transit | `L1010-parallel-fields-in-transit.svg` |
| L1011 | A title tucked in the flap | `L1011-a-title-tucked-in-the-flap.svg` |
| L1012 | The cache holds the page | `L1012-the-cache-holds-the-page.svg` |
| L1013 | A label with clean edges | `L1013-a-label-with-clean-edges.svg` |
| L1014 | The hanging weight check | `L1014-the-hanging-weight-check.svg` |
| L1015 | A packet at the narrow gate | `L1015-a-packet-at-the-narrow-gate.svg` |
| L1016 | The empty receiving mouth | `L1016-the-empty-receiving-mouth.svg` |
| L1017 | Folders entered in order | `L1017-folders-entered-in-order.svg` |
| L1018 | Temporary storage under seal | `L1018-temporary-storage-under-seal.svg` |
| L1019 | The acknowledgment stamp | `L1019-the-acknowledgment-stamp.svg` |
| L1020 | The emptied drawer | `L1020-the-emptied-drawer.svg` |
| L1021 | One path into the book room | `L1021-one-path-into-the-book-room.svg` |
| L1022 | One path into the accounts room | `L1022-one-path-into-the-accounts-room.svg` |
| L1023 | A copy between two counters | `L1023-a-copy-between-two-counters.svg` |
| L1024 | The file leaving the counter | `L1024-the-file-leaving-the-counter.svg` |
| L1025 | The sorter closes its loop | `L1025-the-sorter-closes-its-loop.svg` |

### s02-device-calendar Device calendar provider

Folder `expansion-2000/scenes/s02-device-calendar/`

| ID | Title | File |
| --- | --- | --- |
| L1026 | A calendar of its own | `L1026-a-calendar-of-its-own.svg` |
| L1027 | The provider's front desk | `L1027-the-provider-s-front-desk.svg` |
| L1028 | Only the visible calendars | `L1028-only-the-visible-calendars.svg` |
| L1029 | The account-color index | `L1029-the-account-color-index.svg` |
| L1030 | The local calendar apart | `L1030-the-local-calendar-apart.svg` |
| L1031 | Blocks through the window | `L1031-blocks-through-the-window.svg` |
| L1032 | The matching brass key | `L1032-the-matching-brass-key.svg` |
| L1033 | New block on the timetable | `L1033-new-block-on-the-timetable.svg` |
| L1034 | A relocated appointment | `L1034-a-relocated-appointment.svg` |
| L1035 | The retired event card | `L1035-the-retired-event-card.svg` |
| L1036 | Two copies, one pin | `L1036-two-copies-one-pin.svg` |
| L1037 | The start-time sorter | `L1037-the-start-time-sorter.svg` |
| L1038 | The impossible span | `L1038-the-impossible-span.svg` |
| L1039 | A selected busy interval | `L1039-a-selected-busy-interval.svg` |
| L1040 | A free interval passes by | `L1040-a-free-interval-passes-by.svg` |
| L1041 | All-day flag on the side | `L1041-all-day-flag-on-the-side.svg` |
| L1042 | The edge of the query | `L1042-the-edge-of-the-query.svg` |
| L1043 | Calendars behind shutters | `L1043-calendars-behind-shutters.svg` |
| L1044 | The local time-zone dial | `L1044-the-local-time-zone-dial.svg` |
| L1045 | The event description slip | `L1045-the-event-description-slip.svg` |
| L1046 | Titles kept with their dates | `L1046-titles-kept-with-their-dates.svg` |
| L1047 | A clean mirror shelf | `L1047-a-clean-mirror-shelf.svg` |
| L1048 | The plain busy strip | `L1048-the-plain-busy-strip.svg` |
| L1049 | The chosen day ledger | `L1049-the-chosen-day-ledger.svg` |
| L1050 | Where two calendars meet | `L1050-where-two-calendars-meet.svg` |

### s03-launcher-surfaces Launcher and Quick Settings

Folder `expansion-2000/scenes/s03-launcher-surfaces/`

| ID | Title | File |
| --- | --- | --- |
| L1051 | The launcher panel | `L1051-the-launcher-panel.svg` |
| L1052 | Focus from the home rail | `L1052-focus-from-the-home-rail.svg` |
| L1053 | Capture from the home rail | `L1053-capture-from-the-home-rail.svg` |
| L1054 | The proposals entrance | `L1054-the-proposals-entrance.svg` |
| L1055 | The current review stack | `L1055-the-current-review-stack.svg` |
| L1056 | Resume from the route marker | `L1056-resume-from-the-route-marker.svg` |
| L1057 | Two dynamic positions | `L1057-two-dynamic-positions.svg` |
| L1058 | The shortcut ranking rack | `L1058-the-shortcut-ranking-rack.svg` |
| L1059 | An abbreviated launcher label | `L1059-an-abbreviated-launcher-label.svg` |
| L1060 | A full shortcut shelf | `L1060-a-full-shortcut-shelf.svg` |
| L1061 | Open the system shade | `L1061-open-the-system-shade.svg` |
| L1062 | The focus tile listens | `L1062-the-focus-tile-listens.svg` |
| L1063 | Tile with running time | `L1063-tile-with-running-time.svg` |
| L1064 | A paused tile at rest | `L1064-a-paused-tile-at-rest.svg` |
| L1065 | The break tile | `L1065-the-break-tile.svg` |
| L1066 | A tile without a session | `L1066-a-tile-without-a-session.svg` |
| L1067 | The capture tile returns | `L1067-the-capture-tile-returns.svg` |
| L1068 | Collapse into capture | `L1068-collapse-into-capture.svg` |
| L1069 | A route through the house | `L1069-a-route-through-the-house.svg` |
| L1070 | A prepared launch ticket | `L1070-a-prepared-launch-ticket.svg` |
| L1071 | The Canary search key | `L1071-the-canary-search-key.svg` |
| L1072 | A search passed into the bar | `L1072-a-search-passed-into-the-bar.svg` |
| L1073 | Cold launch, waiting route | `L1073-cold-launch-waiting-route.svg` |
| L1074 | Warm launch, new intent | `L1074-warm-launch-new-intent.svg` |
| L1075 | Shortcuts at the refresh bell | `L1075-shortcuts-at-the-refresh-bell.svg` |

### s04-timer-mechanisms Native focus timer

Folder `expansion-2000/scenes/s04-timer-mechanisms/`

| ID | Title | File |
| --- | --- | --- |
| L1076 | The running escapement | `L1076-the-running-escapement.svg` |
| L1077 | The paused pendulum | `L1077-the-paused-pendulum.svg` |
| L1078 | The first turn after resume | `L1078-the-first-turn-after-resume.svg` |
| L1079 | Sand for a short break | `L1079-sand-for-a-short-break.svg` |
| L1080 | Skip the rest interval | `L1080-skip-the-rest-interval.svg` |
| L1081 | Parked beside the dial | `L1081-parked-beside-the-dial.svg` |
| L1082 | The finish platen | `L1082-the-finish-platen.svg` |
| L1083 | Counting a Pomodoro round | `L1083-counting-a-pomodoro-round.svg` |
| L1084 | Four sectors, one phase | `L1084-four-sectors-one-phase.svg` |
| L1085 | Open-ended on the bench | `L1085-open-ended-on-the-bench.svg` |
| L1086 | Flowtime by the shore | `L1086-flowtime-by-the-shore.svg` |
| L1087 | The end-of-phase chime | `L1087-the-end-of-phase-chime.svg` |
| L1088 | The break bell is over | `L1088-the-break-bell-is-over.svg` |
| L1089 | An intention in the title rail | `L1089-an-intention-in-the-title-rail.svg` |
| L1090 | Elapsed minutes on the register | `L1090-elapsed-minutes-on-the-register.svg` |
| L1091 | Twice around the clock | `L1091-twice-around-the-clock.svg` |
| L1092 | Reading the lock-screen chip | `L1092-reading-the-lock-screen-chip.svg` |
| L1093 | The pending handoff | `L1093-the-pending-handoff.svg` |
| L1094 | Mirror of the study entry | `L1094-mirror-of-the-study-entry.svg` |
| L1095 | The as-of mark | `L1095-the-as-of-mark.svg` |
| L1096 | A lease tied to the case | `L1096-a-lease-tied-to-the-case.svg` |
| L1097 | A received action in the tray | `L1097-a-received-action-in-the-tray.svg` |
| L1098 | After the action receipt | `L1098-after-the-action-receipt.svg` |
| L1099 | A silent crown at teardown | `L1099-a-silent-crown-at-teardown.svg` |
| L1100 | Setting the next phase | `L1100-setting-the-next-phase.svg` |

### s05-reminder-channels Reminder channels and study mode

Folder `expansion-2000/scenes/s05-reminder-channels/`

| ID | Title | File |
| --- | --- | --- |
| L1101 | Four channels on the switchboard | `L1101-four-channels-on-the-switchboard.svg` |
| L1102 | The quiet focus line | `L1102-the-quiet-focus-line.svg` |
| L1103 | The end-of-phase signal | `L1103-the-end-of-phase-signal.svg` |
| L1104 | The review call | `L1104-the-review-call.svg` |
| L1105 | The calendar chime | `L1105-the-calendar-chime.svg` |
| L1106 | An inactive channel behind slats | `L1106-an-inactive-channel-behind-slats.svg` |
| L1107 | Permission at the bell stand | `L1107-permission-at-the-bell-stand.svg` |
| L1108 | The settings handoff | `L1108-the-settings-handoff.svg` |
| L1109 | Exact time at the regulator | `L1109-exact-time-at-the-regulator.svg` |
| L1110 | Queued behind the dial | `L1110-queued-behind-the-dial.svg` |
| L1111 | Only the future leaves | `L1111-only-the-future-leaves.svg` |
| L1112 | A new stack replaces the old | `L1112-a-new-stack-replaces-the-old.svg` |
| L1113 | The ten-minute return | `L1113-the-ten-minute-return.svg` |
| L1114 | A later hour | `L1114-a-later-hour.svg` |
| L1115 | Quiet through the day | `L1115-quiet-through-the-day.svg` |
| L1116 | Wake after restart | `L1116-wake-after-restart.svg` |
| L1117 | Snoozes survive a reset of the schedule | `L1117-snoozes-survive-a-reset-of-the-schedule.svg` |
| L1118 | The end of an owner's schedule | `L1118-the-end-of-an-owner-s-schedule.svg` |
| L1119 | The right door for review | `L1119-the-right-door-for-review.svg` |
| L1120 | Signal to start now | `L1120-signal-to-start-now.svg` |
| L1121 | The quiet-study handle | `L1121-the-quiet-study-handle.svg` |
| L1122 | A rule with its own key | `L1122-a-rule-with-its-own-key.svg` |
| L1123 | Focus closes the curtains | `L1123-focus-closes-the-curtains.svg` |
| L1124 | The policy access gate | `L1124-the-policy-access-gate.svg` |
| L1125 | An action with a return address | `L1125-an-action-with-a-return-address.svg` |

### s06-money-intake Device-held Money intake

Folder `expansion-2000/scenes/s06-money-intake/`

| ID | Title | File |
| --- | --- | --- |
| L1126 | The bank-message receiving slot | `L1126-the-bank-message-receiving-slot.svg` |
| L1127 | A notice from the payment counter | `L1127-a-notice-from-the-payment-counter.svg` |
| L1128 | Two separate consent handles | `L1128-two-separate-consent-handles.svg` |
| L1129 | The sender's colonnade | `L1129-the-sender-s-colonnade.svg` |
| L1130 | The app admission counter | `L1130-the-app-admission-counter.svg` |
| L1131 | A debit falls through | `L1131-a-debit-falls-through.svg` |
| L1132 | A credit reaches the purse | `L1132-a-credit-reaches-the-purse.svg` |
| L1133 | The refund return track | `L1133-the-refund-return-track.svg` |
| L1134 | The masked card under glass | `L1134-the-masked-card-under-glass.svg` |
| L1135 | The merchant's awning | `L1135-the-merchant-s-awning.svg` |
| L1136 | The reference tag | `L1136-the-reference-tag.svg` |
| L1137 | Private codes outside the funnel | `L1137-private-codes-outside-the-funnel.svg` |
| L1138 | The declined slip rests aside | `L1138-the-declined-slip-rests-aside.svg` |
| L1139 | The amount on the scale | `L1139-the-amount-on-the-scale.svg` |
| L1140 | Counting the minor units | `L1140-counting-the-minor-units.svg` |
| L1141 | Owner at the gate | `L1141-owner-at-the-gate.svg` |
| L1142 | The stamped local queue | `L1142-the-stamped-local-queue.svg` |
| L1143 | The candidate waiting room | `L1143-the-candidate-waiting-room.svg` |
| L1144 | One copy at the counter | `L1144-one-copy-at-the-counter.svg` |
| L1145 | The retention dial | `L1145-the-retention-dial.svg` |
| L1146 | A receipt returned in full | `L1146-a-receipt-returned-in-full.svg` |
| L1147 | A missing section of track | `L1147-a-missing-section-of-track.svg` |
| L1148 | Review the marked revision | `L1148-review-the-marked-revision.svg` |
| L1149 | At the end of a session | `L1149-at-the-end-of-a-session.svg` |
| L1150 | Removing the owner's tag | `L1150-removing-the-owner-s-tag.svg` |

### s07-secure-window App lock and secure windows

Folder `expansion-2000/scenes/s07-secure-window/`

| ID | Title | File |
| --- | --- | --- |
| L1151 | The protected window | `L1151-the-protected-window.svg` |
| L1152 | The lock on the viewing case | `L1152-the-lock-on-the-viewing-case.svg` |
| L1153 | The camera behind a closed iris | `L1153-the-camera-behind-a-closed-iris.svg` |
| L1154 | A shutter ready before launch | `L1154-a-shutter-ready-before-launch.svg` |
| L1155 | The same curtain on return | `L1155-the-same-curtain-on-return.svg` |
| L1156 | The remembered latch | `L1156-the-remembered-latch.svg` |
| L1157 | Latch in its former position | `L1157-latch-in-its-former-position.svg` |
| L1158 | The identity gate | `L1158-the-identity-gate.svg` |
| L1159 | Ridges on the glass | `L1159-ridges-on-the-glass.svg` |
| L1160 | The device's own credential | `L1160-the-device-s-own-credential.svg` |
| L1161 | The device has a lock | `L1161-the-device-has-a-lock.svg` |
| L1162 | The system prompt bell | `L1162-the-system-prompt-bell.svg` |
| L1163 | One prompt in the room | `L1163-one-prompt-in-the-room.svg` |
| L1164 | The approved impression | `L1164-the-approved-impression.svg` |
| L1165 | Try the print again | `L1165-try-the-print-again.svg` |
| L1166 | The prompt withdrawn | `L1166-the-prompt-withdrawn.svg` |
| L1167 | The credential terminal goes quiet | `L1167-the-credential-terminal-goes-quiet.svg` |
| L1168 | Checking the active doorway | `L1168-checking-the-active-doorway.svg` |
| L1169 | The feature switch in the host | `L1169-the-feature-switch-in-the-host.svg` |
| L1170 | Before the protected pane appears | `L1170-before-the-protected-pane-appears.svg` |
| L1171 | The restored window at start | `L1171-the-restored-window-at-start.svg` |
| L1172 | An empty confirmation envelope | `L1172-an-empty-confirmation-envelope.svg` |
| L1173 | Reading the window switch | `L1173-reading-the-window-switch.svg` |
| L1174 | At the end of the activity | `L1174-at-the-end-of-the-activity.svg` |
| L1175 | A local seal, kept local | `L1175-a-local-seal-kept-local.svg` |

### s08-health-daily Health Connect daily totals

Folder `expansion-2000/scenes/s08-health-daily/`

| ID | Title | File |
| --- | --- | --- |
| L1176 | Three totals on the field bench | `L1176-three-totals-on-the-field-bench.svg` |
| L1177 | The step counter on its hook | `L1177-the-step-counter-on-its-hook.svg` |
| L1178 | A whole night's measure | `L1178-a-whole-night-s-measure.svg` |
| L1179 | Minutes on the running circuit | `L1179-minutes-on-the-running-circuit.svg` |
| L1180 | The basic-access key ring | `L1180-the-basic-access-key-ring.svg` |
| L1181 | A separate night permission | `L1181-a-separate-night-permission.svg` |
| L1182 | The older-history drawer | `L1182-the-older-history-drawer.svg` |
| L1183 | Completed day under seal | `L1183-completed-day-under-seal.svg` |
| L1184 | Yesterday's walk | `L1184-yesterday-s-walk.svg` |
| L1185 | Choosing a past date | `L1185-choosing-a-past-date.svg` |
| L1186 | The thirty-day boundary | `L1186-the-thirty-day-boundary.svg` |
| L1187 | Health starts off | `L1187-health-starts-off.svg` |
| L1188 | The owner's health locker | `L1188-the-owner-s-health-locker.svg` |
| L1189 | The provider's open doorway | `L1189-the-provider-s-open-doorway.svg` |
| L1190 | A country day between instants | `L1190-a-country-day-between-instants.svg` |
| L1191 | The day is still running | `L1191-the-day-is-still-running.svg` |
| L1192 | A minute vessel | `L1192-a-minute-vessel.svg` |
| L1193 | No reading in the window | `L1193-no-reading-in-the-window.svg` |
| L1194 | The night worker's route | `L1194-the-night-worker-s-route.svg` |
| L1195 | Recheck at the far gate | `L1195-recheck-at-the-far-gate.svg` |
| L1196 | When access is withdrawn | `L1196-when-access-is-withdrawn.svg` |
| L1197 | A privacy leaflet for the visit | `L1197-a-privacy-leaflet-for-the-visit.svg` |
| L1198 | Put the equipment away | `L1198-put-the-equipment-away.svg` |
| L1199 | The handoff after totals | `L1199-the-handoff-after-totals.svg` |
| L1200 | A measured day together | `L1200-a-measured-day-together.svg` |

### s09-usage-intervals Screen time intervals

Folder `expansion-2000/scenes/s09-usage-intervals/`

| ID | Title | File |
| --- | --- | --- |
| L1201 | The foreground time rail | `L1201-the-foreground-time-rail.svg` |
| L1202 | The Usage Access doorway | `L1202-the-usage-access-doorway.svg` |
| L1203 | A list of launchable apps | `L1203-a-list-of-launchable-apps.svg` |
| L1204 | One app counted separately | `L1204-one-app-counted-separately.svg` |
| L1205 | Categories in the second tray | `L1205-categories-in-the-second-tray.svg` |
| L1206 | Resume at the signal | `L1206-resume-at-the-signal.svg` |
| L1207 | Paused at the shutter | `L1207-paused-at-the-shutter.svg` |
| L1208 | Stop at the closed gate | `L1208-stop-at-the-closed-gate.svg` |
| L1209 | The screen is interactive | `L1209-the-screen-is-interactive.svg` |
| L1210 | The screen goes dark | `L1210-the-screen-goes-dark.svg` |
| L1211 | Keyguard comes forward | `L1211-keyguard-comes-forward.svg` |
| L1212 | The device is unlocked | `L1212-the-device-is-unlocked.svg` |
| L1213 | The restart boundary | `L1213-the-restart-boundary.svg` |
| L1214 | Time cut to the counted day | `L1214-time-cut-to-the-counted-day.svg` |
| L1215 | Two windows in one package | `L1215-two-windows-in-one-package.svg` |
| L1216 | A pause remembered | `L1216-a-pause-remembered.svg` |
| L1217 | Category stamp for a changed app | `L1217-category-stamp-for-a-changed-app.svg` |
| L1218 | A saved interval impression | `L1218-a-saved-interval-impression.svg` |
| L1219 | The wider observation window | `L1219-the-wider-observation-window.svg` |
| L1220 | The Screen time switch | `L1220-the-screen-time-switch.svg` |
| L1221 | A saved selection drawer | `L1221-a-saved-selection-drawer.svg` |
| L1222 | Signed in before counting | `L1222-signed-in-before-counting.svg` |
| L1223 | The daily job signal | `L1223-the-daily-job-signal.svg` |
| L1224 | Rules for the package rack | `L1224-rules-for-the-package-rack.svg` |
| L1225 | A day gathered into rows | `L1225-a-day-gathered-into-rows.svg` |

### s10-imsc-mail IMSc mail on device

Folder `expansion-2000/scenes/s10-imsc-mail/`

| ID | Title | File |
| --- | --- | --- |
| L1226 | The campus mail counter | `L1226-the-campus-mail-counter.svg` |
| L1227 | A login held on the phone | `L1227-a-login-held-on-the-phone.svg` |
| L1228 | The secure sign-in screen | `L1228-the-secure-sign-in-screen.svg` |
| L1229 | Choose the institutional account | `L1229-choose-the-institutional-account.svg` |
| L1230 | The account revision plate | `L1230-the-account-revision-plate.svg` |
| L1231 | An index of envelopes | `L1231-an-index-of-envelopes.svg` |
| L1232 | The first month of mail | `L1232-the-first-month-of-mail.svg` |
| L1233 | Forward from the last marker | `L1233-forward-from-the-last-marker.svg` |
| L1234 | The subject pigeonholes | `L1234-the-subject-pigeonholes.svg` |
| L1235 | Open a single envelope | `L1235-open-a-single-envelope.svg` |
| L1236 | Read the body on device | `L1236-read-the-body-on-device.svg` |
| L1237 | An opened letter stays unread | `L1237-an-opened-letter-stays-unread.svg` |
| L1238 | A body cached under key | `L1238-a-body-cached-under-key.svg` |
| L1239 | When a letter expires | `L1239-when-a-letter-expires.svg` |
| L1240 | A smaller index crosses over | `L1240-a-smaller-index-crosses-over.svg` |
| L1241 | The received-at stamp | `L1241-the-received-at-stamp.svg` |
| L1242 | A receipt for one message key | `L1242-a-receipt-for-one-message-key.svg` |
| L1243 | Preserve the current mailbox | `L1243-preserve-the-current-mailbox.svg` |
| L1244 | When the login changes | `L1244-when-the-login-changes.svg` |
| L1245 | A periodic campus round | `L1245-a-periodic-campus-round.svg` |
| L1246 | The temporary cache round | `L1246-the-temporary-cache-round.svg` |
| L1247 | An envelope without a body | `L1247-an-envelope-without-a-body.svg` |
| L1248 | The scroll of plain text | `L1248-the-scroll-of-plain-text.svg` |
| L1249 | Closing a campus mailbox | `L1249-closing-a-campus-mailbox.svg` |
| L1250 | One owner's current session | `L1250-one-owner-s-current-session.svg` |

### s11-speech-touch System speech and haptic input

Folder `expansion-2000/scenes/s11-speech-touch/`

| ID | Title | File |
| --- | --- | --- |
| L1251 | A voice at the capture counter | `L1251-a-voice-at-the-capture-counter.svg` |
| L1252 | The recognizer's own doorway | `L1252-the-recognizer-s-own-doorway.svg` |
| L1253 | The available listening horn | `L1253-the-available-listening-horn.svg` |
| L1254 | A quiet receiver at the window | `L1254-a-quiet-receiver-at-the-window.svg` |
| L1255 | Words in free form | `L1255-words-in-free-form.svg` |
| L1256 | One result on the platen | `L1256-one-result-on-the-platen.svg` |
| L1257 | A prompt supplied by the caller | `L1257-a-prompt-supplied-by-the-caller.svg` |
| L1258 | Say what to add | `L1258-say-what-to-add.svg` |
| L1259 | A handoff to the speaking booth | `L1259-a-handoff-to-the-speaking-booth.svg` |
| L1260 | Speech to a returned sheet | `L1260-speech-to-a-returned-sheet.svg` |
| L1261 | First voice in the rack | `L1261-first-voice-in-the-rack.svg` |
| L1262 | An empty answer slip | `L1262-an-empty-answer-slip.svg` |
| L1263 | No speech activity at this stop | `L1263-no-speech-activity-at-this-stop.svg` |
| L1264 | A paper trace from sound | `L1264-a-paper-trace-from-sound.svg` |
| L1265 | A soft tap on the capture key | `L1265-a-soft-tap-on-the-capture-key.svg` |
| L1266 | The spring below the key | `L1266-the-spring-below-the-key.svg` |
| L1267 | The haptic work surface | `L1267-the-haptic-work-surface.svg` |
| L1268 | One short mechanical pulse | `L1268-one-short-mechanical-pulse.svg` |
| L1269 | A pulse inside the casing | `L1269-a-pulse-inside-the-casing.svg` |
| L1270 | The finger meets the surface | `L1270-the-finger-meets-the-surface.svg` |
| L1271 | The tuning-fork reply | `L1271-the-tuning-fork-reply.svg` |
| L1272 | With the bridge present | `L1272-with-the-bridge-present.svg` |
| L1273 | No panel under the key | `L1273-no-panel-under-the-key.svg` |
| L1274 | Speech and touch at one desk | `L1274-speech-and-touch-at-one-desk.svg` |
| L1275 | The captured phrase returns | `L1275-the-captured-phrase-returns.svg` |

### s12-adaptive-host Adaptive Android host

Folder `expansion-2000/scenes/s12-adaptive-host/`

| ID | Title | File |
| --- | --- | --- |
| L1276 | Portrait on the rotation cradle | `L1276-portrait-on-the-rotation-cradle.svg` |
| L1277 | The broad tablet's outlook | `L1277-the-broad-tablet-s-outlook.svg` |
| L1278 | Unfolded across the bench | `L1278-unfolded-across-the-bench.svg` |
| L1279 | The compact-width threshold | `L1279-the-compact-width-threshold.svg` |
| L1280 | Turning from one aspect to another | `L1280-turning-from-one-aspect-to-another.svg` |
| L1281 | Start with the current layout | `L1281-start-with-the-current-layout.svg` |
| L1282 | A hinge changes the host | `L1282-a-hinge-changes-the-host.svg` |
| L1283 | Paper before the first frame | `L1283-paper-before-the-first-frame.svg` |
| L1284 | The night launch paper | `L1284-the-night-launch-paper.svg` |
| L1285 | The day launch paper | `L1285-the-day-launch-paper.svg` |
| L1286 | Light changes at the window | `L1286-light-changes-at-the-window.svg` |
| L1287 | The system text reader | `L1287-the-system-text-reader.svg` |
| L1288 | A larger type specimen | `L1288-a-larger-type-specimen.svg` |
| L1289 | The minimum gauge | `L1289-the-minimum-gauge.svg` |
| L1290 | The upper type stop | `L1290-the-upper-type-stop.svg` |
| L1291 | A scale with no reading | `L1291-a-scale-with-no-reading.svg` |
| L1292 | Type returns after creation | `L1292-type-returns-after-creation.svg` |
| L1293 | The desk clock turns sideways | `L1293-the-desk-clock-turns-sideways.svg` |
| L1294 | Back to the home surface | `L1294-back-to-the-home-surface.svg` |
| L1295 | Keep the earlier task warm | `L1295-keep-the-earlier-task-warm.svg` |
| L1296 | The phone resumes its place | `L1296-the-phone-resumes-its-place.svg` |
| L1297 | The paused host at its stand | `L1297-the-paused-host-at-its-stand.svg` |
| L1298 | A window regains focus | `L1298-a-window-regains-focus.svg` |
| L1299 | Two papers in one case | `L1299-two-papers-in-one-case.svg` |
| L1300 | A host assembled for the new form | `L1300-a-host-assembled-for-the-new-form.svg` |

### s13-device-enrollment Device key enrollment

Folder `expansion-2000/scenes/s13-device-enrollment/`

| ID | Title | File |
| --- | --- | --- |
| L1301 | Two keys on the enrollment bench | `L1301-two-keys-on-the-enrollment-bench.svg` |
| L1302 | The native keystore cabinet | `L1302-the-native-keystore-cabinet.svg` |
| L1303 | The device result key | `L1303-the-device-result-key.svg` |
| L1304 | The rules signing key | `L1304-the-rules-signing-key.svg` |
| L1305 | A secure lock before enrollment | `L1305-a-secure-lock-before-enrollment.svg` |
| L1306 | The label on the register | `L1306-the-label-on-the-register.svg` |
| L1307 | A public imprint leaves the cabinet | `L1307-a-public-imprint-leaves-the-cabinet.svg` |
| L1308 | The private die stays in the case | `L1308-the-private-die-stays-in-the-case.svg` |
| L1309 | The account-bound result | `L1309-the-account-bound-result.svg` |
| L1310 | The exact result under seal | `L1310-the-exact-result-under-seal.svg` |
| L1311 | Verifying the new impression | `L1311-verifying-the-new-impression.svg` |
| L1312 | One prompt for one rules seal | `L1312-one-prompt-for-one-rules-seal.svg` |
| L1313 | The selected rules key | `L1313-the-selected-rules-key.svg` |
| L1314 | The configured gateway switch | `L1314-the-configured-gateway-switch.svg` |
| L1315 | The registration receipt | `L1315-the-registration-receipt.svg` |
| L1316 | Match the installed defaults | `L1316-match-the-installed-defaults.svg` |
| L1317 | Tally two separate receipts | `L1317-tally-two-separate-receipts.svg` |
| L1318 | The approval key has its own slot | `L1318-the-approval-key-has-its-own-slot.svg` |
| L1319 | A positive enrollment revision | `L1319-a-positive-enrollment-revision.svg` |
| L1320 | Replace an approval registration | `L1320-replace-an-approval-registration.svg` |
| L1321 | The current public impression | `L1321-the-current-public-impression.svg` |
| L1322 | A hardware key chamber | `L1322-a-hardware-key-chamber.svg` |
| L1323 | Read the security level | `L1323-read-the-security-level.svg` |
| L1324 | Protect the key setup work | `L1324-protect-the-key-setup-work.svg` |
| L1325 | A refusal leaves no seal | `L1325-a-refusal-leaves-no-seal.svg` |

### s14-atlas-relations-evidence Atlas relations and map evidence

Folder `expansion-2000/scenes/s14-atlas-relations-evidence/`

| ID | Title | File |
| --- | --- | --- |
| L1326 | Equivalent concepts on the Atlas board | `L1326-equivalent-concepts-on-the-atlas-board.svg` |
| L1327 | A general concept above its examples | `L1327-a-general-concept-above-its-examples.svg` |
| L1328 | An instance filed beneath its family | `L1328-an-instance-filed-beneath-its-family.svg` |
| L1329 | A technique that drives a dependent concept | `L1329-a-technique-that-drives-a-dependent-concept.svg` |
| L1330 | Two concepts in measured contrast | `L1330-two-concepts-in-measured-contrast.svg` |
| L1331 | A prerequisite joins the two study islands | `L1331-a-prerequisite-joins-the-two-study-islands.svg` |
| L1332 | The missing span beside a prerequisite | `L1332-the-missing-span-beside-a-prerequisite.svg` |
| L1333 | A dependency held at the raised span | `L1333-a-dependency-held-at-the-raised-span.svg` |
| L1334 | One prerequisite branches toward two concepts | `L1334-one-prerequisite-branches-toward-two-concepts.svg` |
| L1335 | An indirect connection over the Atlas arch | `L1335-an-indirect-connection-over-the-atlas-arch.svg` |
| L1336 | Inspecting the reach of a proposed edit | `L1336-inspecting-the-reach-of-a-proposed-edit.svg` |
| L1337 | The child concepts in the impact sightline | `L1337-the-child-concepts-in-the-impact-sightline.svg` |
| L1338 | Prerequisites around the impact dial | `L1338-prerequisites-around-the-impact-dial.svg` |
| L1339 | Related concepts in a suspended preview | `L1339-related-concepts-in-a-suspended-preview.svg` |
| L1340 | A hypothetical merge under the inspection lens | `L1340-a-hypothetical-merge-under-the-inspection-lens.svg` |
| L1341 | The facets suspended from one concept | `L1341-the-facets-suspended-from-one-concept.svg` |
| L1342 | Recent attempts at the plotting head | `L1342-recent-attempts-at-the-plotting-head.svg` |
| L1343 | Practice observations on four count rods | `L1343-practice-observations-on-four-count-rods.svg` |
| L1344 | Filtering concepts at the Atlas gates | `L1344-filtering-concepts-at-the-atlas-gates.svg` |
| L1345 | An uncertain concept on the evidence gauge | `L1345-an-uncertain-concept-on-the-evidence-gauge.svg` |
| L1346 | The Atlas map as a miniature landscape | `L1346-the-atlas-map-as-a-miniature-landscape.svg` |
| L1347 | Theme clusters around an Atlas center | `L1347-theme-clusters-around-an-atlas-center.svg` |
| L1348 | Bridge opportunities cross the Atlas view | `L1348-bridge-opportunities-cross-the-atlas-view.svg` |
| L1349 | Successful uses on the Atlas bridge layer | `L1349-successful-uses-on-the-atlas-bridge-layer.svg` |
| L1350 | Separate Atlas layers in the unfolded map | `L1350-separate-atlas-layers-in-the-unfolded-map.svg` |

### s15-adaptive-calibration-capacity Adaptive calibration and capacity

Folder `expansion-2000/scenes/s15-adaptive-calibration-capacity/`

| ID | Title | File |
| --- | --- | --- |
| L1351 | Weighing the evidence behind a study decision | `L1351-weighing-the-evidence-behind-a-study-decision.svg` |
| L1352 | Calibrating the adaptive reference line | `L1352-calibrating-the-adaptive-reference-line.svg` |
| L1353 | The policy version behind the decision | `L1353-the-policy-version-behind-the-decision.svg` |
| L1354 | A diagnostic decision with a checked time | `L1354-a-diagnostic-decision-with-a-checked-time.svg` |
| L1355 | The selected estimate against a reference | `L1355-the-selected-estimate-against-a-reference.svg` |
| L1356 | The path estimate on the plotting bench | `L1356-the-path-estimate-on-the-plotting-bench.svg` |
| L1357 | Two estimates on the moving paper roll | `L1357-two-estimates-on-the-moving-paper-roll.svg` |
| L1358 | A route estimate in the inclined instrument | `L1358-a-route-estimate-in-the-inclined-instrument.svg` |
| L1359 | Total time across the proposed checkpoints | `L1359-total-time-across-the-proposed-checkpoints.svg` |
| L1360 | Practice minutes and review minutes apart | `L1360-practice-minutes-and-review-minutes-apart.svg` |
| L1361 | Weekday minutes distributed on the wires | `L1361-weekday-minutes-distributed-on-the-wires.svg` |
| L1362 | Painting a different allowance onto each day | `L1362-painting-a-different-allowance-onto-each-day.svg` |
| L1363 | A capacity opening between occupied days | `L1363-a-capacity-opening-between-occupied-days.svg` |
| L1364 | A week of capacity around the planning wheel | `L1364-a-week-of-capacity-around-the-planning-wheel.svg` |
| L1365 | Saved weekday capacity as raised measures | `L1365-saved-weekday-capacity-as-raised-measures.svg` |
| L1366 | A connection proposed at the track switch | `L1366-a-connection-proposed-at-the-track-switch.svg` |
| L1367 | The rationale beside a suggested connection | `L1367-the-rationale-beside-a-suggested-connection.svg` |
| L1368 | An unapproved link at the raised gate | `L1368-an-unapproved-link-at-the-raised-gate.svg` |
| L1369 | One suggested link receives approval | `L1369-one-suggested-link-receives-approval.svg` |
| L1370 | Rejected connection set aside for inspection | `L1370-rejected-connection-set-aside-for-inspection.svg` |
| L1371 | How the day’s plan fits its budget | `L1371-how-the-days-plan-fits-its-budget.svg` |
| L1372 | A card quota counted on the study bench | `L1372-a-card-quota-counted-on-the-study-bench.svg` |
| L1373 | A shorter queue after a difficult study run | `L1373-a-shorter-queue-after-a-difficult-study-run.svg` |
| L1374 | The quota at the day’s timing boundary | `L1374-the-quota-at-the-days-timing-boundary.svg` |
| L1375 | The learner’s route through the scheduled queue | `L1375-the-learners-route-through-the-scheduled-queue.svg` |

### s16-plan-proposal-decisions Plan proposals and checkpoint decisions

Folder `expansion-2000/scenes/s16-plan-proposal-decisions/`

| ID | Title | File |
| --- | --- | --- |
| L1376 | The proposal appears as a sequence of stages | `L1376-the-proposal-appears-as-a-sequence-of-stages.svg` |
| L1377 | A proposed move at the route switch | `L1377-a-proposed-move-at-the-route-switch.svg` |
| L1378 | A long stage map folded onto the proposal table | `L1378-a-long-stage-map-folded-onto-the-proposal-table.svg` |
| L1379 | The boundary between adjacent study stages | `L1379-the-boundary-between-adjacent-study-stages.svg` |
| L1380 | The plan map branches around prerequisites | `L1380-the-plan-map-branches-around-prerequisites.svg` |
| L1381 | A checkpoint name on the editable draft | `L1381-a-checkpoint-name-on-the-editable-draft.svg` |
| L1382 | Insert the checkpoint after the selected step | `L1382-insert-the-checkpoint-after-the-selected-step.svg` |
| L1383 | A new checkpoint at the beginning of the plan | `L1383-a-new-checkpoint-at-the-beginning-of-the-plan.svg` |
| L1384 | The reason written beside a proposed edit | `L1384-the-reason-written-beside-a-proposed-edit.svg` |
| L1385 | The edited checkpoint retained in the draft | `L1385-the-edited-checkpoint-retained-in-the-draft.svg` |
| L1386 | Current plan and proposed plan side by side | `L1386-current-plan-and-proposed-plan-side-by-side.svg` |
| L1387 | A newly linked checkpoint in the comparison | `L1387-a-newly-linked-checkpoint-in-the-comparison.svg` |
| L1388 | A removed link in the change comparison | `L1388-a-removed-link-in-the-change-comparison.svg` |
| L1389 | The changed checkpoint on the comparison strip | `L1389-the-changed-checkpoint-on-the-comparison-strip.svg` |
| L1390 | The source citation for a proposed revision | `L1390-the-source-citation-for-a-proposed-revision.svg` |
| L1391 | A proposal waiting in the decision inbox | `L1391-a-proposal-waiting-in-the-decision-inbox.svg` |
| L1392 | Opening one proposal from the inbox | `L1392-opening-one-proposal-from-the-inbox.svg` |
| L1393 | A decision routes the proposal to its outcome | `L1393-a-decision-routes-the-proposal-to-its-outcome.svg` |
| L1394 | The accepted proposal is sealed | `L1394-the-accepted-proposal-is-sealed.svg` |
| L1395 | A pending decision remains on file | `L1395-a-pending-decision-remains-on-file.svg` |
| L1396 | A course conversion on the Atlas review wall | `L1396-a-course-conversion-on-the-atlas-review-wall.svg` |
| L1397 | Old and new checkpoints matched across the map | `L1397-old-and-new-checkpoints-matched-across-the-map.svg` |
| L1398 | A skipped checkpoint leaves its conversion slot empty | `L1398-a-skipped-checkpoint-leaves-its-conversion-slot-empty.svg` |
| L1399 | A revised checkpoint moved into the new course | `L1399-a-revised-checkpoint-moved-into-the-new-course.svg` |
| L1400 | Passing the reviewed course-conversion gate | `L1400-passing-the-reviewed-course-conversion-gate.svg` |

### s17-card-recall-history Card recall and interval history

Folder `expansion-2000/scenes/s17-card-recall-history/`

| ID | Title | File |
| --- | --- | --- |
| L1401 | The forgetting curve under the plotting pen | `L1401-the-forgetting-curve-under-the-plotting-pen.svg` |
| L1402 | A review lifts the curve back upwards | `L1402-a-review-lifts-the-curve-back-upwards.svg` |
| L1403 | Review events pinned along the card timeline | `L1403-review-events-pinned-along-the-card-timeline.svg` |
| L1404 | Several close review taps become one event group | `L1404-several-close-review-taps-become-one-event-group.svg` |
| L1405 | The current recall estimate at a chosen point | `L1405-the-current-recall-estimate-at-a-chosen-point.svg` |
| L1406 | The interval between two review days | `L1406-the-interval-between-two-review-days.svg` |
| L1407 | The card interval crosses the rollover boundary | `L1407-the-card-interval-crosses-the-rollover-boundary.svg` |
| L1408 | Two projected return dates for one card | `L1408-two-projected-return-dates-for-one-card.svg` |
| L1409 | A longer return interval in the preview | `L1409-a-longer-return-interval-in-the-preview.svg` |
| L1410 | The saved setting behind the interval preview | `L1410-the-saved-setting-behind-the-interval-preview.svg` |
| L1411 | Chronological review observations across the record | `L1411-chronological-review-observations-across-the-record.svg` |
| L1412 | An observed review at the selected point | `L1412-an-observed-review-at-the-selected-point.svg` |
| L1413 | A historical review aligned with a reference | `L1413-a-historical-review-aligned-with-a-reference.svg` |
| L1414 | Comparing two moments in a card’s history | `L1414-comparing-two-moments-in-a-cards-history.svg` |
| L1415 | The complete review history for this card | `L1415-the-complete-review-history-for-this-card.svg` |
| L1416 | Again returns the card to its starting route | `L1416-again-returns-the-card-to-its-starting-route.svg` |
| L1417 | Hard at the steepest recall ridge | `L1417-hard-at-the-steepest-recall-ridge.svg` |
| L1418 | Good recorded on the review sheet | `L1418-good-recorded-on-the-review-sheet.svg` |
| L1419 | Easy at the lightest part of the study route | `L1419-easy-at-the-lightest-part-of-the-study-route.svg` |
| L1420 | All four grade choices on one recall instrument | `L1420-all-four-grade-choices-on-one-recall-instrument.svg` |
| L1421 | The per-card schedule opens across its panels | `L1421-the-per-card-schedule-opens-across-its-panels.svg` |
| L1422 | The next scheduled review at the card clock | `L1422-the-next-scheduled-review-at-the-card-clock.svg` |
| L1423 | The reviewed card’s evidence on the desk | `L1423-the-reviewed-cards-evidence-on-the-desk.svg` |
| L1424 | Time passing beyond the last actual review | `L1424-time-passing-beyond-the-last-actual-review.svg` |
| L1425 | An interval preview kept with its timing basis | `L1425-an-interval-preview-kept-with-its-timing-basis.svg` |

### s18-review-receipts-recovery Review receipts and round recovery

Folder `expansion-2000/scenes/s18-review-receipts-recovery/`

| ID | Title | File |
| --- | --- | --- |
| L1426 | A grade intent enters its own envelope | `L1426-a-grade-intent-enters-its-own-envelope.svg` |
| L1427 | A submitted grade waiting for its receipt | `L1427-a-submitted-grade-waiting-for-its-receipt.svg` |
| L1428 | The grade receipt is confirmed | `L1428-the-grade-receipt-is-confirmed.svg` |
| L1429 | A pending grade preserved in the drawer | `L1429-a-pending-grade-preserved-in-the-drawer.svg` |
| L1430 | The grade and its acknowledgement meet | `L1430-the-grade-and-its-acknowledgement-meet.svg` |
| L1431 | The prompt card on its hinged stand | `L1431-the-prompt-card-on-its-hinged-stand.svg` |
| L1432 | The answer leaf lifts into view | `L1432-the-answer-leaf-lifts-into-view.svg` |
| L1433 | The next card turns into the active position | `L1433-the-next-card-turns-into-the-active-position.svg` |
| L1434 | A changed card is skipped in the saved round | `L1434-a-changed-card-is-skipped-in-the-saved-round.svg` |
| L1435 | A paused review leaves a reserved position | `L1435-a-paused-review-leaves-a-reserved-position.svg` |
| L1436 | Writing an attempt on the scratch surface | `L1436-writing-an-attempt-on-the-scratch-surface.svg` |
| L1437 | A scratch derivation on a temporary paper roll | `L1437-a-scratch-derivation-on-a-temporary-paper-roll.svg` |
| L1438 | Inspecting a scratch expression under the card | `L1438-inspecting-a-scratch-expression-under-the-card.svg` |
| L1439 | A temporary attempt held during recall | `L1439-a-temporary-attempt-held-during-recall.svg` |
| L1440 | Loose scratch work collected beside the review | `L1440-loose-scratch-work-collected-beside-the-review.svg` |
| L1441 | The grade distribution after a completed round | `L1441-the-grade-distribution-after-a-completed-round.svg` |
| L1442 | First-try recall counted at the round finish | `L1442-first-try-recall-counted-at-the-round-finish.svg` |
| L1443 | The elapsed time in the completion record | `L1443-the-elapsed-time-in-the-completion-record.svg` |
| L1444 | The final rating split around a single pivot | `L1444-the-final-rating-split-around-a-single-pivot.svg` |
| L1445 | Tomorrow’s queue comes into view | `L1445-tomorrows-queue-comes-into-view.svg` |
| L1446 | Recovering the durable round position | `L1446-recovering-the-durable-round-position.svg` |
| L1447 | A retry joins the original grade route | `L1447-a-retry-joins-the-original-grade-route.svg` |
| L1448 | A resumed card crosses the review threshold | `L1448-a-resumed-card-crosses-the-review-threshold.svg` |
| L1449 | Round completion recorded with its state | `L1449-round-completion-recorded-with-its-state.svg` |
| L1450 | Returning to study after reviewing the results | `L1450-returning-to-study-after-reviewing-the-results.svg` |

### s19-reading-library-intake Reading library intake and reconstruction

Folder `expansion-2000/scenes/s19-reading-library-intake/`

| ID | Title | File |
| --- | --- | --- |
| L1451 | Inspecting a new PDF for extractable text | `L1451-inspecting-a-new-pdf-for-extractable-text.svg` |
| L1452 | Text-bearing pages on the extraction rollers | `L1452-text-bearing-pages-on-the-extraction-rollers.svg` |
| L1453 | The scanned page under transmitted light | `L1453-the-scanned-page-under-transmitted-light.svg` |
| L1454 | Sampling the text density of a PDF | `L1454-sampling-the-text-density-of-a-pdf.svg` |
| L1455 | Mixed PDF pages compared on the same slab | `L1455-mixed-pdf-pages-compared-on-the-same-slab.svg` |
| L1456 | A document outline unfolds into sections | `L1456-a-document-outline-unfolds-into-sections.svg` |
| L1457 | One new section in the reconstructed index | `L1457-one-new-section-in-the-reconstructed-index.svg` |
| L1458 | Heading hierarchy reconstructed from the book | `L1458-heading-hierarchy-reconstructed-from-the-book.svg` |
| L1459 | Reconciling headings with their source passages | `L1459-reconciling-headings-with-their-source-passages.svg` |
| L1460 | The prepared section index bound into the book | `L1460-the-prepared-section-index-bound-into-the-book.svg` |
| L1461 | A photographed page enters the source book | `L1461-a-photographed-page-enters-the-source-book.svg` |
| L1462 | Ordering photographed pages before assembly | `L1462-ordering-photographed-pages-before-assembly.svg` |
| L1463 | A landscape photo fitted to its PDF page | `L1463-a-landscape-photo-fitted-to-its-pdf-page.svg` |
| L1464 | Binding the accumulated photographs into a PDF | `L1464-binding-the-accumulated-photographs-into-a-pdf.svg` |
| L1465 | A non-image rejected from the photo selection | `L1465-a-non-image-rejected-from-the-photo-selection.svg` |
| L1466 | A new source reaches the reading library shelf | `L1466-a-new-source-reaches-the-reading-library-shelf.svg` |
| L1467 | A reflowable EPUB opens on the preparation stand | `L1467-a-reflowable-epub-opens-on-the-preparation-stand.svg` |
| L1468 | A plain Markdown source goes onto the work roll | `L1468-a-plain-markdown-source-goes-onto-the-work-roll.svg` |
| L1469 | A LaTeX source preserved as structured mathematics | `L1469-a-latex-source-preserved-as-structured-mathematics.svg` |
| L1470 | A source attachment arrives for book preparation | `L1470-a-source-attachment-arrives-for-book-preparation.svg` |
| L1471 | Three prepared source sections in comparison | `L1471-three-prepared-source-sections-in-comparison.svg` |
| L1472 | A section index ready to turn through | `L1472-a-section-index-ready-to-turn-through.svg` |
| L1473 | A book preparation job waits at intake | `L1473-a-book-preparation-job-waits-at-intake.svg` |
| L1474 | A prepared source leaves the intake funnel | `L1474-a-prepared-source-leaves-the-intake-funnel.svg` |
| L1475 | The prepared book’s source record | `L1475-the-prepared-books-source-record.svg` |

### s20-reader-mark-restoration Reader marks and passage restoration

Folder `expansion-2000/scenes/s20-reader-mark-restoration/`

| ID | Title | File |
| --- | --- | --- |
| L1476 | The reading surface on its adjustable stand | `L1476-the-reading-surface-on-its-adjustable-stand.svg` |
| L1477 | Tuning the reading surface rails | `L1477-tuning-the-reading-surface-rails.svg` |
| L1478 | Passage contrast on the illuminated reading table | `L1478-passage-contrast-on-the-illuminated-reading-table.svg` |
| L1479 | Comparing different reading presentations | `L1479-comparing-different-reading-presentations.svg` |
| L1480 | Line measure across the reader panels | `L1480-line-measure-across-the-reader-panels.svg` |
| L1481 | Two reading panes at corresponding positions | `L1481-two-reading-panes-at-corresponding-positions.svg` |
| L1482 | The paired text moves between two rollers | `L1482-the-paired-text-moves-between-two-rollers.svg` |
| L1483 | Crossing from the reading pane to its source | `L1483-crossing-from-the-reading-pane-to-its-source.svg` |
| L1484 | Keeping paired reading leaves in alignment | `L1484-keeping-paired-reading-leaves-in-alignment.svg` |
| L1485 | Synchronized panes coupled through a common drive | `L1485-synchronized-panes-coupled-through-a-common-drive.svg` |
| L1486 | Finding the selected quote in the current passage | `L1486-finding-the-selected-quote-in-the-current-passage.svg` |
| L1487 | An exact passage match recorded on the mark | `L1487-an-exact-passage-match-recorded-on-the-mark.svg` |
| L1488 | An ambiguous quote has two possible locations | `L1488-an-ambiguous-quote-has-two-possible-locations.svg` |
| L1489 | A missing quote leaves the anchor route open | `L1489-a-missing-quote-leaves-the-anchor-route-open.svg` |
| L1490 | Reattaching the mark to a verified passage | `L1490-reattaching-the-mark-to-a-verified-passage.svg` |
| L1491 | The saved quote and its surrounding context | `L1491-the-saved-quote-and-its-surrounding-context.svg` |
| L1492 | The prefix held before the quote | `L1492-the-prefix-held-before-the-quote.svg` |
| L1493 | The suffix carried beyond the selected words | `L1493-the-suffix-carried-beyond-the-selected-words.svg` |
| L1494 | Matching repeated quotes against their offsets | `L1494-matching-repeated-quotes-against-their-offsets.svg` |
| L1495 | The best-context match on the anchor scale | `L1495-the-best-context-match-on-the-anchor-scale.svg` |
| L1496 | An original page supplies the PDF mark evidence | `L1496-an-original-page-supplies-the-pdf-mark-evidence.svg` |
| L1497 | The PDF rectangle fixed to its source page | `L1497-the-pdf-rectangle-fixed-to-its-source-page.svg` |
| L1498 | A quote checked against the adjacent PDF pages | `L1498-a-quote-checked-against-the-adjacent-pdf-pages.svg` |
| L1499 | The mark’s source page within its section range | `L1499-the-marks-source-page-within-its-section-range.svg` |
| L1500 | An unverified PDF location remains identifiable | `L1500-an-unverified-pdf-location-remains-identifiable.svg` |

### s21-reading-passage-actions Reading references and passage actions

Folder `expansion-2000/scenes/s21-reading-passage-actions/`

| ID | Title | File |
| --- | --- | --- |
| L1501 | Structured reading blocks on the chapter stand | `L1501-structured-reading-blocks-on-the-chapter-stand.svg` |
| L1502 | An equation block between the chapter’s prose | `L1502-an-equation-block-between-the-chapters-prose.svg` |
| L1503 | A theorem displayed within its reading block | `L1503-a-theorem-displayed-within-its-reading-block.svg` |
| L1504 | A heading and its subordinate reading blocks | `L1504-a-heading-and-its-subordinate-reading-blocks.svg` |
| L1505 | The prose returns after a structured block | `L1505-the-prose-returns-after-a-structured-block.svg` |
| L1506 | A cited reference in the reading lens | `L1506-a-cited-reference-in-the-reading-lens.svg` |
| L1507 | A contextual reference peek beside the passage | `L1507-a-contextual-reference-peek-beside-the-passage.svg` |
| L1508 | Opening a reference without leaving its passage | `L1508-opening-a-reference-without-leaving-its-passage.svg` |
| L1509 | Turning through candidate reference records | `L1509-turning-through-candidate-reference-records.svg` |
| L1510 | Closing a reference back into its passage | `L1510-closing-a-reference-back-into-its-passage.svg` |
| L1511 | A selected passage ready for a study action | `L1511-a-selected-passage-ready-for-a-study-action.svg` |
| L1512 | A passage becomes a separate study card | `L1512-a-passage-becomes-a-separate-study-card.svg` |
| L1513 | A question made from selected words | `L1513-a-question-made-from-selected-words.svg` |
| L1514 | A passage note connected to its source | `L1514-a-passage-note-connected-to-its-source.svg` |
| L1515 | Sending a selected passage into its study action | `L1515-sending-a-selected-passage-into-its-study-action.svg` |
| L1516 | Tracing a response citation back to its passage | `L1516-tracing-a-response-citation-back-to-its-passage.svg` |
| L1517 | Choosing the correct target for a citation | `L1517-choosing-the-correct-target-for-a-citation.svg` |
| L1518 | A precise source in the citation sightline | `L1518-a-precise-source-in-the-citation-sightline.svg` |
| L1519 | A citation joins an answer to its source | `L1519-a-citation-joins-an-answer-to-its-source.svg` |
| L1520 | A response keeps its source reference attached | `L1520-a-response-keeps-its-source-reference-attached.svg` |
| L1521 | A learner begins the passage quick check | `L1521-a-learner-begins-the-passage-quick-check.svg` |
| L1522 | One comprehension question above its passage | `L1522-one-comprehension-question-above-its-passage.svg` |
| L1523 | The learner’s answer kept with the quick check | `L1523-the-learners-answer-kept-with-the-quick-check.svg` |
| L1524 | Comparing the quick answer with the evidence | `L1524-comparing-the-quick-answer-with-the-evidence.svg` |
| L1525 | The completed passage check returns to reading | `L1525-the-completed-passage-check-returns-to-reading.svg` |

### s22-reading-plans-budgets Reading plans and section budgets

Folder `expansion-2000/scenes/s22-reading-plans-budgets/`

| ID | Title | File |
| --- | --- | --- |
| L1526 | The section plan on the reading wall | `L1526-the-section-plan-on-the-reading-wall.svg` |
| L1527 | A reading plan spread across available days | `L1527-a-reading-plan-spread-across-available-days.svg` |
| L1528 | Balancing available reading time against sections | `L1528-balancing-available-reading-time-against-sections.svg` |
| L1529 | Setting a different reading budget for each session | `L1529-setting-a-different-reading-budget-for-each-session.svg` |
| L1530 | The next reading section on the planned steps | `L1530-the-next-reading-section-on-the-planned-steps.svg` |
| L1531 | Sections retained in their source order | `L1531-sections-retained-in-their-source-order.svg` |
| L1532 | The share of the plan assigned to a section | `L1532-the-share-of-the-plan-assigned-to-a-section.svg` |
| L1533 | Counting the minutes assigned to a chapter | `L1533-counting-the-minutes-assigned-to-a-chapter.svg` |
| L1534 | An open reading window within the plan | `L1534-an-open-reading-window-within-the-plan.svg` |
| L1535 | A planned route into the next section | `L1535-a-planned-route-into-the-next-section.svg` |
| L1536 | A planned passage inspected in the book | `L1536-a-planned-passage-inspected-in-the-book.svg` |
| L1537 | Visiting the original paragraph from the plan | `L1537-visiting-the-original-paragraph-from-the-plan.svg` |
| L1538 | The plan opens directly into its reading section | `L1538-the-plan-opens-directly-into-its-reading-section.svg` |
| L1539 | A passage visit kept in the plan journal | `L1539-a-passage-visit-kept-in-the-plan-journal.svg` |
| L1540 | The route returns from a paragraph to its plan | `L1540-the-route-returns-from-a-paragraph-to-its-plan.svg` |
| L1541 | A reading-plan quick check on the session board | `L1541-a-reading-plan-quick-check-on-the-session-board.svg` |
| L1542 | The short check uses the planned section | `L1542-the-short-check-uses-the-planned-section.svg` |
| L1543 | A learner response arrives in the check tray | `L1543-a-learner-response-arrives-in-the-check-tray.svg` |
| L1544 | Evidence from the plan’s quick check | `L1544-evidence-from-the-plans-quick-check.svg` |
| L1545 | The completed check on the reading session | `L1545-the-completed-check-on-the-reading-session.svg` |
| L1546 | Recalculating the reading schedule on one strip | `L1546-recalculating-the-reading-schedule-on-one-strip.svg` |
| L1547 | Chapter time and remaining time in the reading plan | `L1547-chapter-time-and-remaining-time-in-the-reading-plan.svg` |
| L1548 | The section schedule aligned with available days | `L1548-the-section-schedule-aligned-with-available-days.svg` |
| L1549 | The reader passes the plan’s next checkpoint | `L1549-the-reader-passes-the-plans-next-checkpoint.svg` |
| L1550 | A scheduled reading session ready to open | `L1550-a-scheduled-reading-session-ready-to-open.svg` |

### s23-mathematical-ink-authorship Mathematical ink and equation authorship

Folder `expansion-2000/scenes/s23-mathematical-ink-authorship/`

| ID | Title | File |
| --- | --- | --- |
| L1551 | An editable equation opens across the register | `L1551-an-editable-equation-opens-across-the-register.svg` |
| L1552 | A typed identity carried into the equation model | `L1552-a-typed-identity-carried-into-the-equation-model.svg` |
| L1553 | Inspecting the structure of a mathematical expression | `L1553-inspecting-the-structure-of-a-mathematical-expression.svg` |
| L1554 | The expression unfolded into editable parts | `L1554-the-expression-unfolded-into-editable-parts.svg` |
| L1555 | The dedicated equation composer on the desk | `L1555-the-dedicated-equation-composer-on-the-desk.svg` |
| L1556 | A mathematical stroke joins the working expression | `L1556-a-mathematical-stroke-joins-the-working-expression.svg` |
| L1557 | Preserving the separate strokes in an ink group | `L1557-preserving-the-separate-strokes-in-an-ink-group.svg` |
| L1558 | One handwritten attempt held for interpretation | `L1558-one-handwritten-attempt-held-for-interpretation.svg` |
| L1559 | A single stroke removed from the ink selection | `L1559-a-single-stroke-removed-from-the-ink-selection.svg` |
| L1560 | The original ink trace remains available | `L1560-the-original-ink-trace-remains-available.svg` |
| L1561 | The recognition head reads the handwritten expression | `L1561-the-recognition-head-reads-the-handwritten-expression.svg` |
| L1562 | A symbol recognition choice divides into two candidates | `L1562-a-symbol-recognition-choice-divides-into-two-candidates.svg` |
| L1563 | Possible readings turn through the candidate carousel | `L1563-possible-readings-turn-through-the-candidate-carousel.svg` |
| L1564 | Inspecting the candidate against the original ink | `L1564-inspecting-the-candidate-against-the-original-ink.svg` |
| L1565 | The accepted recognition joins the equation | `L1565-the-accepted-recognition-joins-the-equation.svg` |
| L1566 | Families of symbols in the mathematics palette | `L1566-families-of-symbols-in-the-mathematics-palette.svg` |
| L1567 | Browsing the indexed mathematical families | `L1567-browsing-the-indexed-mathematical-families.svg` |
| L1568 | A bracket family reviewed on the symbol bench | `L1568-a-bracket-family-reviewed-on-the-symbol-bench.svg` |
| L1569 | Several mathematical families visible at once | `L1569-several-mathematical-families-visible-at-once.svg` |
| L1570 | An operator selected from a mathematical family | `L1570-an-operator-selected-from-a-mathematical-family.svg` |
| L1571 | A mathematical symbol at the insertion point | `L1571-a-mathematical-symbol-at-the-insertion-point.svg` |
| L1572 | Choose the right symbol family | `L1572-choose-the-right-symbol-family.svg` |
| L1573 | An accepted symbol reaches the composer | `L1573-an-accepted-symbol-reaches-the-composer.svg` |
| L1574 | The chosen symbol joins its surrounding expression | `L1574-the-chosen-symbol-joins-its-surrounding-expression.svg` |
| L1575 | An equation held within its braces | `L1575-an-equation-held-within-its-braces.svg` |

### s24-exam-blueprint-coverage Exam blueprint and coverage

Folder `expansion-2000/scenes/s24-exam-blueprint-coverage/`

| ID | Title | File |
| --- | --- | --- |
| L1576 | A scored family in the token tray | `L1576-a-scored-family-in-the-token-tray.svg` |
| L1577 | The full marks available on four wires | `L1577-the-full-marks-available-on-four-wires.svg` |
| L1578 | The lower marks boundary | `L1578-the-lower-marks-boundary.svg` |
| L1579 | The upper marks ceiling | `L1579-the-upper-marks-ceiling.svg` |
| L1580 | The scored attempt tally | `L1580-the-scored-attempt-tally.svg` |
| L1581 | A compulsory row beside the chance wheel | `L1581-a-compulsory-row-beside-the-chance-wheel.svg` |
| L1582 | Likely appearance on the five-sector wheel | `L1582-likely-appearance-on-the-five-sector-wheel.svg` |
| L1583 | An optional row on the probability rack | `L1583-an-optional-row-on-the-probability-rack.svg` |
| L1584 | A custom chance at the needle | `L1584-a-custom-chance-at-the-needle.svg` |
| L1585 | Set two appearance estimates on sliders | `L1585-set-two-appearance-estimates-on-sliders.svg` |
| L1586 | The open exam coverage ledger | `L1586-the-open-exam-coverage-ledger.svg` |
| L1587 | A new row in the blueprint rack | `L1587-a-new-row-in-the-blueprint-rack.svg` |
| L1588 | Marks backed by independent practice | `L1588-marks-backed-by-independent-practice.svg` |
| L1589 | Competing coverage in one time span | `L1589-competing-coverage-in-one-time-span.svg` |
| L1590 | More time for the coverage plan | `L1590-more-time-for-the-coverage-plan.svg` |
| L1591 | The topic’s disposition board | `L1591-the-topics-disposition-board.svg` |
| L1592 | Defer the topic to a later opening | `L1592-defer-the-topic-to-a-later-opening.svg` |
| L1593 | Skip the topic into its separate slot | `L1593-skip-the-topic-into-its-separate-slot.svg` |
| L1594 | Reopen the deferred topic | `L1594-reopen-the-deferred-topic.svg` |
| L1595 | A compact recap before the next attempt | `L1595-a-compact-recap-before-the-next-attempt.svg` |
| L1596 | The next exam topic at the waymark | `L1596-the-next-exam-topic-at-the-waymark.svg` |
| L1597 | The runner-up beside the next topic | `L1597-the-runner-up-beside-the-next-topic.svg` |
| L1598 | Start the topic in the tutor | `L1598-start-the-topic-in-the-tutor.svg` |
| L1599 | Set the next course date | `L1599-set-the-next-course-date.svg` |
| L1600 | Archive the completed course path | `L1600-archive-the-completed-course-path.svg` |

### s25-calendar-intersections-logs Calendar intersections and focus logs

Folder `expansion-2000/scenes/s25-calendar-intersections-logs/`

| ID | Title | File |
| --- | --- | --- |
| L1601 | Two study blocks share a window | `L1601-two-study-blocks-share-a-window.svg` |
| L1602 | A busy interval crosses saved focus | `L1602-a-busy-interval-crosses-saved-focus.svg` |
| L1603 | Two intervals touch at their precise boundary | `L1603-two-intervals-touch-at-their-precise-boundary.svg` |
| L1604 | An overlap across the day boundary | `L1604-an-overlap-across-the-day-boundary.svg` |
| L1605 | The common region between two intervals | `L1605-the-common-region-between-two-intervals.svg` |
| L1606 | Two competing calendar tracks | `L1606-two-competing-calendar-tracks.svg` |
| L1607 | A planned study route across saved focus | `L1607-a-planned-study-route-across-saved-focus.svg` |
| L1608 | The saved session and its busy calendar block | `L1608-the-saved-session-and-its-busy-calendar-block.svg` |
| L1609 | Measuring the duration of the shared window | `L1609-measuring-the-duration-of-the-shared-window.svg` |
| L1610 | The chosen response and both intervals | `L1610-the-chosen-response-and-both-intervals.svg` |
| L1611 | Acknowledging the calendar intersection | `L1611-acknowledging-the-calendar-intersection.svg` |
| L1612 | The two participants in the acknowledgement | `L1612-the-two-participants-in-the-acknowledgement.svg` |
| L1613 | The participant versions retained in the rack | `L1613-the-participant-versions-retained-in-the-rack.svg` |
| L1614 | Revisiting an earlier acknowledgement | `L1614-revisiting-an-earlier-acknowledgement.svg` |
| L1615 | One acknowledgement attached to its exact interval | `L1615-one-acknowledgement-attached-to-its-exact-interval.svg` |
| L1616 | A saved focus session in the journal | `L1616-a-saved-focus-session-in-the-journal.svg` |
| L1617 | Logged focus, pause and break intervals | `L1617-logged-focus-pause-and-break-intervals.svg` |
| L1618 | A paused gap between focus intervals | `L1618-a-paused-gap-between-focus-intervals.svg` |
| L1619 | A reflection attached to the elapsed session | `L1619-a-reflection-attached-to-the-elapsed-session.svg` |
| L1620 | A manually entered session in the day log | `L1620-a-manually-entered-session-in-the-day-log.svg` |
| L1621 | A free slot between booked intervals | `L1621-a-free-slot-between-booked-intervals.svg` |
| L1622 | The visible day opens at its hour ruler | `L1622-the-visible-day-opens-at-its-hour-ruler.svg` |
| L1623 | Free time exposed on the day grid | `L1623-free-time-exposed-on-the-day-grid.svg` |
| L1624 | Suggested blocks waiting above the calendar | `L1624-suggested-blocks-waiting-above-the-calendar.svg` |
| L1625 | An accepted suggestion joins the day | `L1625-an-accepted-suggestion-joins-the-day.svg` |

### s26-focus-drift-parked-thoughts Focus drift and parked thoughts

Folder `expansion-2000/scenes/s26-focus-drift-parked-thoughts/`

| ID | Title | File |
| --- | --- | --- |
| L1626 | A thought parked without leaving the session | `L1626-a-thought-parked-without-leaving-the-session.svg` |
| L1627 | A parked idea enters its temporary inbox | `L1627-a-parked-idea-enters-its-temporary-inbox.svg` |
| L1628 | The original wording held in a parked thought | `L1628-the-original-wording-held-in-a-parked-thought.svg` |
| L1629 | Several parked ideas kept apart during focus | `L1629-several-parked-ideas-kept-apart-during-focus.svg` |
| L1630 | The ordered list of parked thoughts | `L1630-the-ordered-list-of-parked-thoughts.svg` |
| L1631 | One intention at the active focus desk | `L1631-one-intention-at-the-active-focus-desk.svg` |
| L1632 | The focus clock and the intended task | `L1632-the-focus-clock-and-the-intended-task.svg` |
| L1633 | The timing evidence behind a focus state | `L1633-the-timing-evidence-behind-a-focus-state.svg` |
| L1634 | A focus activity selected on the desk control | `L1634-a-focus-activity-selected-on-the-desk-control.svg` |
| L1635 | Active time and elapsed time kept separate | `L1635-active-time-and-elapsed-time-kept-separate.svg` |
| L1636 | A drift question reaches the active session | `L1636-a-drift-question-reaches-the-active-session.svg` |
| L1637 | Inspecting the current focus activity | `L1637-inspecting-the-current-focus-activity.svg` |
| L1638 | Still on task at the drift prompt | `L1638-still-on-task-at-the-drift-prompt.svg` |
| L1639 | Following the route back to the work | `L1639-following-the-route-back-to-the-work.svg` |
| L1640 | Resuming the timer from a drift decision | `L1640-resuming-the-timer-from-a-drift-decision.svg` |
| L1641 | The focus phase before the break | `L1641-the-focus-phase-before-the-break.svg` |
| L1642 | A timed break at the quiet study table | `L1642-a-timed-break-at-the-quiet-study-table.svg` |
| L1643 | The boundary from focus time into break time | `L1643-the-boundary-from-focus-time-into-break-time.svg` |
| L1644 | The next phase after the break | `L1644-the-next-phase-after-the-break.svg` |
| L1645 | A completed break and a restarted focus interval | `L1645-a-completed-break-and-a-restarted-focus-interval.svg` |
| L1646 | A parked thought selected for later review | `L1646-a-parked-thought-selected-for-later-review.svg` |
| L1647 | A parked idea becomes a task | `L1647-a-parked-idea-becomes-a-task.svg` |
| L1648 | Moving a thought into the task queue | `L1648-moving-a-thought-into-the-task-queue.svg` |
| L1649 | The dismissed idea remains traceable | `L1649-the-dismissed-idea-remains-traceable.svg` |
| L1650 | The parked wording beside its later outcome | `L1650-the-parked-wording-beside-its-later-outcome.svg` |

### s27-morning-weekly-life-briefs Morning and weekly Life briefs

Folder `expansion-2000/scenes/s27-morning-weekly-life-briefs/`

| ID | Title | File |
| --- | --- | --- |
| L1651 | The first light of the morning brief | `L1651-the-first-light-of-the-morning-brief.svg` |
| L1652 | The day’s study plan at breakfast | `L1652-the-days-study-plan-at-breakfast.svg` |
| L1653 | Upcoming blocks in the morning brief | `L1653-upcoming-blocks-in-the-morning-brief.svg` |
| L1654 | Seminars and deadlines in the morning rack | `L1654-seminars-and-deadlines-in-the-morning-rack.svg` |
| L1655 | The morning schedule beside the kettle | `L1655-the-morning-schedule-beside-the-kettle.svg` |
| L1656 | Seven days unfolded into one weekly report | `L1656-seven-days-unfolded-into-one-weekly-report.svg` |
| L1657 | Seven study days on the report line | `L1657-seven-study-days-on-the-report-line.svg` |
| L1658 | A week traced through seven stations | `L1658-a-week-traced-through-seven-stations.svg` |
| L1659 | Study minutes across the seven days | `L1659-study-minutes-across-the-seven-days.svg` |
| L1660 | An open weekly schedule continues forward | `L1660-an-open-weekly-schedule-continues-forward.svg` |
| L1661 | The measured study days in the report | `L1661-the-measured-study-days-in-the-report.svg` |
| L1662 | The last measured night in the morning brief | `L1662-the-last-measured-night-in-the-morning-brief.svg` |
| L1663 | Study and screen measures side by side | `L1663-study-and-screen-measures-side-by-side.svg` |
| L1664 | A missing daily measure stays empty | `L1664-a-missing-daily-measure-stays-empty.svg` |
| L1665 | The tracked-day evidence retained in the brief | `L1665-the-tracked-day-evidence-retained-in-the-brief.svg` |
| L1666 | A delivery entering the morning brief | `L1666-a-delivery-entering-the-morning-brief.svg` |
| L1667 | Date-only and timed deliveries on the table | `L1667-date-only-and-timed-deliveries-on-the-table.svg` |
| L1668 | A scheduled delivery reaches its destination | `L1668-a-scheduled-delivery-reaches-its-destination.svg` |
| L1669 | Choosing which deliveries appear today | `L1669-choosing-which-deliveries-appear-today.svg` |
| L1670 | A delivery preference attached to its record | `L1670-a-delivery-preference-attached-to-its-record.svg` |
| L1671 | The selected morning facts on the study table | `L1671-the-selected-morning-facts-on-the-study-table.svg` |
| L1672 | Several aggregate facts ready for a Life brief | `L1672-several-aggregate-facts-ready-for-a-life-brief.svg` |
| L1673 | The aggregate context prepared for the narrative | `L1673-the-aggregate-context-prepared-for-the-narrative.svg` |
| L1674 | A narrative built from the selected brief evidence | `L1674-a-narrative-built-from-the-selected-brief-evidence.svg` |
| L1675 | The weekly evidence and its forward-looking section | `L1675-the-weekly-evidence-and-its-forward-looking-section.svg` |

### s28-scoped-omnibox Scoped omnibox and native new tab

Folder `expansion-2000/scenes/s28-scoped-omnibox/`

| ID | Title | File |
| --- | --- | --- |
| L1676 | The address composing bench | `L1676-the-address-composing-bench.svg` |
| L1677 | A clipboard goes directly to the gate | `L1677-a-clipboard-goes-directly-to-the-gate.svg` |
| L1678 | Tabs in the search aperture | `L1678-tabs-in-the-search-aperture.svg` |
| L1679 | Ribbons in the address index | `L1679-ribbons-in-the-address-index.svg` |
| L1680 | Yesterday on the return wheel | `L1680-yesterday-on-the-return-wheel.svg` |
| L1681 | The workspace patch panel | `L1681-the-workspace-patch-panel.svg` |
| L1682 | Coin entries under the cursor | `L1682-coin-entries-under-the-cursor.svg` |
| L1683 | Web search at the meridian | `L1683-web-search-at-the-meridian.svg` |
| L1684 | The answer drawer | `L1684-the-answer-drawer.svg` |
| L1685 | A question along the wire | `L1685-a-question-along-the-wire.svg` |
| L1686 | Command in movable type | `L1686-command-in-movable-type.svg` |
| L1687 | Voice through the listening coils | `L1687-voice-through-the-listening-coils.svg` |
| L1688 | An image enters the query | `L1688-an-image-enters-the-query.svg` |
| L1689 | The unfinished line of type | `L1689-the-unfinished-line-of-type.svg` |
| L1690 | One suggestion through the selector | `L1690-one-suggestion-through-the-selector.svg` |
| L1691 | The live sheet beneath the editor | `L1691-the-live-sheet-beneath-the-editor.svg` |
| L1692 | An overhead instrument rail | `L1692-an-overhead-instrument-rail.svg` |
| L1693 | Controls along the lower quay | `L1693-controls-along-the-lower-quay.svg` |
| L1694 | Eight tiles on the sorting tray | `L1694-eight-tiles-on-the-sorting-tray.svg` |
| L1695 | Tack a site to the board | `L1695-tack-a-site-to-the-board.svg` |
| L1696 | Repairing a shortcut label | `L1696-repairing-a-shortcut-label.svg` |
| L1697 | The hidden shortcut shutter | `L1697-the-hidden-shortcut-shutter.svg` |
| L1698 | The continuing item comes first | `L1698-the-continuing-item-comes-first.svg` |
| L1699 | The load-error inspection light | `L1699-the-load-error-inspection-light.svg` |
| L1700 | Eight seconds at the stop lever | `L1700-eight-seconds-at-the-stop-lever.svg` |

### s29-tab-groups-inactivity Tab groups, inactivity and undo

Folder `expansion-2000/scenes/s29-tab-groups-inactivity/`

| ID | Title | File |
| --- | --- | --- |
| L1701 | The two-column specimen tray | `L1701-the-two-column-specimen-tray.svg` |
| L1702 | Tabs on a single rail | `L1702-tabs-on-a-single-rail.svg` |
| L1703 | Looking through the tray index | `L1703-looking-through-the-tray-index.svg` |
| L1704 | How a group acquires a name | `L1704-how-a-group-acquires-a-name.svg` |
| L1705 | Eight enamel choices | `L1705-eight-enamel-choices.svg` |
| L1706 | Pinned leaves in a group | `L1706-pinned-leaves-in-a-group.svg` |
| L1707 | A mixed group unfolds | `L1707-a-mixed-group-unfolds.svg` |
| L1708 | The inactive annex | `L1708-the-inactive-annex.svg` |
| L1709 | A tray without an age cutoff | `L1709-a-tray-without-an-age-cutoff.svg` |
| L1710 | Hold before the group joins | `L1710-hold-before-the-group-joins.svg` |
| L1711 | A page leaves the group edge | `L1711-a-page-leaves-the-group-edge.svg` |
| L1712 | The displayed order travels together | `L1712-the-displayed-order-travels-together.svg` |
| L1713 | Five seconds in reserve | `L1713-five-seconds-in-reserve.svg` |
| L1714 | A longer recovery interval | `L1714-a-longer-recovery-interval.svg` |
| L1715 | Bring back the same page | `L1715-bring-back-the-same-page.svg` |
| L1716 | The playing reel falls still | `L1716-the-playing-reel-falls-still.svg` |
| L1717 | Reopened with playback waiting | `L1717-reopened-with-playback-waiting.svg` |
| L1718 | Audio from the open rear tab | `L1718-audio-from-the-open-rear-tab.svg` |
| L1719 | The one-use private crossing | `L1719-the-one-use-private-crossing.svg` |
| L1720 | The masked undo clock | `L1720-the-masked-undo-clock.svg` |
| L1721 | The last private leaf | `L1721-the-last-private-leaf.svg` |
| L1722 | A fresh private viewing pane | `L1722-a-fresh-private-viewing-pane.svg` |
| L1723 | The icon tied to its own page | `L1723-the-icon-tied-to-its-own-page.svg` |
| L1724 | The tray returns its thumbnails | `L1724-the-tray-returns-its-thumbnails.svg` |
| L1725 | A used placeholder keeps its place | `L1725-a-used-placeholder-keeps-its-place.svg` |

### s30-reader-narration Reader appearance and narration

Folder `expansion-2000/scenes/s30-reader-narration/`

| ID | Title | File |
| --- | --- | --- |
| L1726 | The first article clears the frame | `L1726-the-first-article-clears-the-frame.svg` |
| L1727 | A clean page lifted from the original | `L1727-a-clean-page-lifted-from-the-original.svg` |
| L1728 | A handoff of article leaves | `L1728-a-handoff-of-article-leaves.svg` |
| L1729 | Daylight on a typeset leaf | `L1729-daylight-on-a-typeset-leaf.svg` |
| L1730 | Night reading behind the shade | `L1730-night-reading-behind-the-shade.svg` |
| L1731 | The sepia paper drawer | `L1731-the-sepia-paper-drawer.svg` |
| L1732 | Type in four sizes | `L1732-type-in-four-sizes.svg` |
| L1733 | The narrow setting stick | `L1733-the-narrow-setting-stick.svg` |
| L1734 | A measured regular leading | `L1734-a-measured-regular-leading.svg` |
| L1735 | Opening the space between lines | `L1735-opening-the-space-between-lines.svg` |
| L1736 | The isolated article window | `L1736-the-isolated-article-window.svg` |
| L1737 | Sentences on the speaking roll | `L1737-sentences-on-the-speaking-roll.svg` |
| L1738 | The highlighted speaking line | `L1738-the-highlighted-speaking-line.svg` |
| L1739 | The clock counts sounded time | `L1739-the-clock-counts-sounded-time.svg` |
| L1740 | Pausing between two phrases | `L1740-pausing-between-two-phrases.svg` |
| L1741 | A retained place in the voice track | `L1741-a-retained-place-in-the-voice-track.svg` |
| L1742 | The fifteen-second return | `L1742-the-fifteen-second-return.svg` |
| L1743 | Fifteen seconds farther along | `L1743-fifteen-seconds-farther-along.svg` |
| L1744 | Rate set by the swinging weight | `L1744-rate-set-by-the-swinging-weight.svg` |
| L1745 | A sentence carried across the gap | `L1745-a-sentence-carried-across-the-gap.svg` |
| L1746 | Listening while the screen sleeps | `L1746-listening-while-the-screen-sleeps.svg` |
| L1747 | The sound-strip measuring bed | `L1747-the-sound-strip-measuring-bed.svg` |
| L1748 | A clean stop to the reading | `L1748-a-clean-stop-to-the-reading.svg` |
| L1749 | The original sentence boundaries | `L1749-the-original-sentence-boundaries.svg` |
| L1750 | A private listening chamber | `L1750-a-private-listening-chamber.svg` |

### s31-document-page-tools Translation, Find and page output

Folder `expansion-2000/scenes/s31-document-page-tools/`

| ID | Title | File |
| --- | --- | --- |
| L1751 | A page offers its language | `L1751-a-page-offers-its-language.svg` |
| L1752 | Set the target tongue | `L1752-set-the-target-tongue.svg` |
| L1753 | The returning translation offer | `L1753-the-returning-translation-offer.svg` |
| L1754 | Two directions through the drum | `L1754-two-directions-through-the-drum.svg` |
| L1755 | The cached language package | `L1755-the-cached-language-package.svg` |
| L1756 | A model fetched on request | `L1756-a-model-fetched-on-request.svg` |
| L1757 | A reload before translation | `L1757-a-reload-before-translation.svg` |
| L1758 | A private language choice | `L1758-a-private-language-choice.svg` |
| L1759 | The whole-word clamps | `L1759-the-whole-word-clamps.svg` |
| L1760 | The case-sensitive specimen | `L1760-the-case-sensitive-specimen.svg` |
| L1761 | Two constraints on one query | `L1761-two-constraints-on-one-query.svg` |
| L1762 | The previous matching leaf | `L1762-the-previous-matching-leaf.svg` |
| L1763 | The next marked occurrence | `L1763-the-next-marked-occurrence.svg` |
| L1764 | A tally beside the found passage | `L1764-a-tally-beside-the-found-passage.svg` |
| L1765 | Zoom follows its own site | `L1765-zoom-follows-its-own-site.svg` |
| L1766 | The bounded zoom rack | `L1766-the-bounded-zoom-rack.svg` |
| L1767 | Another site, another scale | `L1767-another-site-another-scale.svg` |
| L1768 | The focused page stays intact | `L1768-the-focused-page-stays-intact.svg` |
| L1769 | One page through the print delegation | `L1769-one-page-through-the-print-delegation.svg` |
| L1770 | A PDF waits at the owner's gate | `L1770-a-pdf-waits-at-the-owner-s-gate.svg` |
| L1771 | The readable copy in its folio | `L1771-the-readable-copy-in-its-folio.svg` |
| L1772 | A home-screen doorway to one site | `L1772-a-home-screen-doorway-to-one-site.svg` |
| L1773 | The pinned window remembers its scale | `L1773-the-pinned-window-remembers-its-scale.svg` |
| L1774 | The exact address in mosaic | `L1774-the-exact-address-in-mosaic.svg` |
| L1775 | A private QR leaves the frame | `L1775-a-private-qr-leaves-the-frame.svg` |

### s32-image-provenance Image provenance evidence

Folder `expansion-2000/scenes/s32-image-provenance/`

| ID | Title | File |
| --- | --- | --- |
| L1776 | The retained photograph under glass | `L1776-the-retained-photograph-under-glass.svg` |
| L1777 | The owner's chosen transparency | `L1777-the-owner-s-chosen-transparency.svg` |
| L1778 | A caption on the drying line | `L1778-a-caption-on-the-drying-line.svg` |
| L1779 | The figure around the photograph | `L1779-the-figure-around-the-photograph.svg` |
| L1780 | The descriptive alternative | `L1780-the-descriptive-alternative.svg` |
| L1781 | Publisher's date on the image | `L1781-publisher-s-date-on-the-image.svg` |
| L1782 | The safe camera fields | `L1782-the-safe-camera-fields.svg` |
| L1783 | Pixels through the clean roller | `L1783-pixels-through-the-clean-roller.svg` |
| L1784 | The public image proof | `L1784-the-public-image-proof.svg` |
| L1785 | One ticket for one image | `L1785-one-ticket-for-one-image.svg` |
| L1786 | A skipped upload closes the gate | `L1786-a-skipped-upload-closes-the-gate.svg` |
| L1787 | The source search compass | `L1787-the-source-search-compass.svg` |
| L1788 | A matching print in register | `L1788-a-matching-print-in-register.svg` |
| L1789 | Related frames on separate mounts | `L1789-related-frames-on-separate-mounts.svg` |
| L1790 | Earliest sourced appearance | `L1790-earliest-sourced-appearance.svg` |
| L1791 | The credited creator's trail | `L1791-the-credited-creator-s-trail.svg` |
| L1792 | A licence tied to the print | `L1792-a-licence-tied-to-the-print.svg` |
| L1793 | Quoted words beside their source | `L1793-quoted-words-beside-their-source.svg` |
| L1794 | The photographer and the pictured subject | `L1794-the-photographer-and-the-pictured-subject.svg` |
| L1795 | Two captions on one publication | `L1795-two-captions-on-one-publication.svg` |
| L1796 | When the captions disagree | `L1796-when-the-captions-disagree.svg` |
| L1797 | An original still unconfirmed | `L1797-an-original-still-unconfirmed.svg` |
| L1798 | Confidence on the inspection dial | `L1798-confidence-on-the-inspection-dial.svg` |
| L1799 | A citation from the image bench | `L1799-a-citation-from-the-image-bench.svg` |
| L1800 | Keep the evidence in notes | `L1800-keep-the-evidence-in-notes.svg` |

### s33-media-capture-moments Media choices and captured moments

Folder `expansion-2000/scenes/s33-media-capture-moments/`

| ID | Title | File |
| --- | --- | --- |
| L1801 | Seven decisions at the media bench | `L1801-seven-decisions-at-the-media-bench.svg` |
| L1802 | The site offers its own reel | `L1802-the-site-offers-its-own-reel.svg` |
| L1803 | A direct file in its can | `L1803-a-direct-file-in-its-can.svg` |
| L1804 | A different app takes the programme | `L1804-a-different-app-takes-the-programme.svg` |
| L1805 | Captions on a separate track | `L1805-captions-on-a-separate-track.svg` |
| L1806 | The instant held by a ribbon | `L1806-the-instant-held-by-a-ribbon.svg` |
| L1807 | The timestamp reaches Capture | `L1807-the-timestamp-reaches-capture.svg` |
| L1808 | Return to the original player | `L1808-return-to-the-original-player.svg` |
| L1809 | One player among a pair | `L1809-one-player-among-a-pair.svg` |
| L1810 | Recheck at the edit point | `L1810-recheck-at-the-edit-point.svg` |
| L1811 | The fresh permission curtain | `L1811-the-fresh-permission-curtain.svg` |
| L1812 | The protected programme remains in place | `L1812-the-protected-programme-remains-in-place.svg` |
| L1813 | Where a stream keeps flowing | `L1813-where-a-stream-keeps-flowing.svg` |
| L1814 | The title goes to lookup | `L1814-the-title-goes-to-lookup.svg` |
| L1815 | The origin on the film can | `L1815-the-origin-on-the-film-can.svg` |
| L1816 | Licence hint under the lid | `L1816-licence-hint-under-the-lid.svg` |
| L1817 | The file becomes visible after its receipt | `L1817-the-file-becomes-visible-after-its-receipt.svg` |
| L1818 | Sound and picture get their own labels | `L1818-sound-and-picture-get-their-own-labels.svg` |
| L1819 | A fresh Ask for the next reel | `L1819-a-fresh-ask-for-the-next-reel.svg` |
| L1820 | The download warning before the cut | `L1820-the-download-warning-before-the-cut.svg` |
| L1821 | A media rule held at Off | `L1821-a-media-rule-held-at-off.svg` |
| L1822 | Playback state in the meter | `L1822-playback-state-in-the-meter.svg` |
| L1823 | A moment above the closed file gate | `L1823-a-moment-above-the-closed-file-gate.svg` |
| L1824 | An unpublished take rolls back | `L1824-an-unpublished-take-rolls-back.svg` |
| L1825 | The explanatory slate | `L1825-the-explanatory-slate.svg` |

### s34-research-budgets-citations Research budgets and citations

Folder `expansion-2000/scenes/s34-research-budgets-citations/`

| ID | Title | File |
| --- | --- | --- |
| L1826 | A question takes the survey line | `L1826-a-question-takes-the-survey-line.svg` |
| L1827 | An editable branch of the brief | `L1827-an-editable-branch-of-the-brief.svg` |
| L1828 | A branch lifted from the brief | `L1828-a-branch-lifted-from-the-brief.svg` |
| L1829 | Ten pages before the short bell | `L1829-ten-pages-before-the-short-bell.svg` |
| L1830 | Thirty pages on the survey table | `L1830-thirty-pages-on-the-survey-table.svg` |
| L1831 | A long survey with a page ceiling | `L1831-a-long-survey-with-a-page-ceiling.svg` |
| L1832 | A preferred shore for the sources | `L1832-a-preferred-shore-for-the-sources.svg` |
| L1833 | An avoided inlet on the chart | `L1833-an-avoided-inlet-on-the-chart.svg` |
| L1834 | Two domain lists meet | `L1834-two-domain-lists-meet.svg` |
| L1835 | The visible survey station | `L1835-the-visible-survey-station.svg` |
| L1836 | The background dossier | `L1836-the-background-dossier.svg` |
| L1837 | Handoff at the chart table | `L1837-handoff-at-the-chart-table.svg` |
| L1838 | Start with the owner watching | `L1838-start-with-the-owner-watching.svg` |
| L1839 | Planning by punched waypoints | `L1839-planning-by-punched-waypoints.svg` |
| L1840 | Reading at the source stand | `L1840-reading-at-the-source-stand.svg` |
| L1841 | Checking on the evidence balance | `L1841-checking-on-the-evidence-balance.svg` |
| L1842 | The writing phase receives its material | `L1842-the-writing-phase-receives-its-material.svg` |
| L1843 | One read in the source pocket | `L1843-one-read-in-the-source-pocket.svg` |
| L1844 | The skipped source leaves the group | `L1844-the-skipped-source-leaves-the-group.svg` |
| L1845 | Quarantine in the screening bay | `L1845-quarantine-in-the-screening-bay.svg` |
| L1846 | The page and elapsed-time needles | `L1846-the-page-and-elapsed-time-needles.svg` |
| L1847 | Touch pauses the visible study | `L1847-touch-pauses-the-visible-study.svg` |
| L1848 | The report enters its reader | `L1848-the-report-enters-its-reader.svg` |
| L1849 | Citations form a second carousel | `L1849-citations-form-a-second-carousel.svg` |
| L1850 | At the citation group gate | `L1850-at-the-citation-group-gate.svg` |

### s35-watch-result-filters Watch filters and visible effects

Folder `expansion-2000/scenes/s35-watch-result-filters/`

| ID | Title | File |
| --- | --- | --- |
| L1851 | Four temporary changes on the console | `L1851-four-temporary-changes-on-the-console.svg` |
| L1852 | Before the first result is painted | `L1852-before-the-first-result-is-painted.svg` |
| L1853 | The saved source selector | `L1853-the-saved-source-selector.svg` |
| L1854 | Match the kind of result | `L1854-match-the-kind-of-result.svg` |
| L1855 | A title through the text sieve | `L1855-a-title-through-the-text-sieve.svg` |
| L1856 | A source through the filter wheel | `L1856-a-source-through-the-filter-wheel.svg` |
| L1857 | The missing field waits under cover | `L1857-the-missing-field-waits-under-cover.svg` |
| L1858 | Dim without removing the card | `L1858-dim-without-removing-the-card.svg` |
| L1859 | The highlighted leading edge | `L1859-the-highlighted-leading-edge.svg` |
| L1860 | Cards move within the visible pile | `L1860-cards-move-within-the-visible-pile.svg` |
| L1861 | One result kept out of sight | `L1861-one-result-kept-out-of-sight.svg` |
| L1862 | The count on the reveal chip | `L1862-the-count-on-the-reveal-chip.svg` |
| L1863 | The dimmed return of hidden cards | `L1863-the-dimmed-return-of-hidden-cards.svg` |
| L1864 | The chip hands the page to the owner | `L1864-the-chip-hands-the-page-to-the-owner.svg` |
| L1865 | Saved and temporary layers | `L1865-saved-and-temporary-layers.svg` |
| L1866 | The saved hide stays in front | `L1866-the-saved-hide-stays-in-front.svg` |
| L1867 | A recycled result sheds its marking | `L1867-a-recycled-result-sheds-its-marking.svg` |
| L1868 | New entries arrive through the weir | `L1868-new-entries-arrive-through-the-weir.svg` |
| L1869 | Sponsored and ordinary results | `L1869-sponsored-and-ordinary-results.svg` |
| L1870 | Waiting for a video or Short | `L1870-waiting-for-a-video-or-short.svg` |
| L1871 | One exact origin for Watch | `L1871-one-exact-origin-for-watch.svg` |
| L1872 | A pause before the owner's touch | `L1872-a-pause-before-the-owner-s-touch.svg` |
| L1873 | The original order returns | `L1873-the-original-order-returns.svg` |
| L1874 | The focus cable disconnects | `L1874-the-focus-cable-disconnects.svg` |
| L1875 | The visible result remains readable | `L1875-the-visible-result-remains-readable.svg` |

### s36-collector-typed-drafts Collector typed drafts

Folder `expansion-2000/scenes/s36-collector-typed-drafts/`

| ID | Title | File |
| --- | --- | --- |
| L1876 | Name the collector's columns | `L1876-name-the-collector-s-columns.svg` |
| L1877 | A row starts at its container | `L1877-a-row-starts-at-its-container.svg` |
| L1878 | Plain text from the heading | `L1878-plain-text-from-the-heading.svg` |
| L1879 | A number enters its own slot | `L1879-a-number-enters-its-own-slot.svg` |
| L1880 | Rupees on the typed ledger | `L1880-rupees-on-the-typed-ledger.svg` |
| L1881 | A truth value on two flags | `L1881-a-truth-value-on-two-flags.svg` |
| L1882 | A link held with its row | `L1882-a-link-held-with-its-row.svg` |
| L1883 | A calendar day in one cell | `L1883-a-calendar-day-in-one-cell.svg` |
| L1884 | The ordered row procession | `L1884-the-ordered-row-procession.svg` |
| L1885 | One snapshot holds the selection | `L1885-one-snapshot-holds-the-selection.svg` |
| L1886 | Two pieces of a field belong together | `L1886-two-pieces-of-a-field-belong-together.svg` |
| L1887 | A colon belongs to the title | `L1887-a-colon-belongs-to-the-title.svg` |
| L1888 | A new label stops the previous field | `L1888-a-new-label-stops-the-previous-field.svg` |
| L1889 | The sole price candidate | `L1889-the-sole-price-candidate.svg` |
| L1890 | Competing prices wait outside | `L1890-competing-prices-wait-outside.svg` |
| L1891 | A masked name stays unavailable | `L1891-a-masked-name-stays-unavailable.svg` |
| L1892 | A title may come from a link caption | `L1892-a-title-may-come-from-a-link-caption.svg` |
| L1893 | The empty optional slot | `L1893-the-empty-optional-slot.svg` |
| L1894 | The required field holds the gate | `L1894-the-required-field-holds-the-gate.svg` |
| L1895 | Only the visible selected price | `L1895-only-the-visible-selected-price.svg` |
| L1896 | A replacement item loses its reference | `L1896-a-replacement-item-loses-its-reference.svg` |
| L1897 | The second reading of each row | `L1897-the-second-reading-of-each-row.svg` |
| L1898 | Five hundred row places at the limit | `L1898-five-hundred-row-places-at-the-limit.svg` |
| L1899 | The draft carries its review mark | `L1899-the-draft-carries-its-review-mark.svg` |
| L1900 | The receipt follows acknowledgement | `L1900-the-receipt-follows-acknowledgement.svg` |

### s37-origin-permissions Origin information and permissions

Folder `expansion-2000/scenes/s37-origin-permissions/`

| ID | Title | File |
| --- | --- | --- |
| L1901 | The current origin under its plate | `L1901-the-current-origin-under-its-plate.svg` |
| L1902 | The site-data jar on one shelf | `L1902-the-site-data-jar-on-one-shelf.svg` |
| L1903 | Camera permission at the shutter | `L1903-camera-permission-at-the-shutter.svg` |
| L1904 | A microphone with its own gate | `L1904-a-microphone-with-its-own-gate.svg` |
| L1905 | Location follows the visible host | `L1905-location-follows-the-visible-host.svg` |
| L1906 | Clipboards at the origin desk | `L1906-clipboards-at-the-origin-desk.svg` |
| L1907 | A separate pop-up leaf | `L1907-a-separate-pop-up-leaf.svg` |
| L1908 | One site with sound | `L1908-one-site-with-sound.svg` |
| L1909 | Audible autoplay on the dial | `L1909-audible-autoplay-on-the-dial.svg` |
| L1910 | Silent autoplay takes a different line | `L1910-silent-autoplay-takes-a-different-line.svg` |
| L1911 | Split autoplay values meet at Ask | `L1911-split-autoplay-values-meet-at-ask.svg` |
| L1912 | A licence-controlled viewing room | `L1912-a-licence-controlled-viewing-room.svg` |
| L1913 | The persistent storage drum | `L1913-the-persistent-storage-drum.svg` |
| L1914 | A script switch with two positions | `L1914-a-script-switch-with-two-positions.svg` |
| L1915 | The unsupported push bell | `L1915-the-unsupported-push-bell.svg` |
| L1916 | Tracking protection at one origin | `L1916-tracking-protection-at-one-origin.svg` |
| L1917 | The fixed private filter | `L1917-the-fixed-private-filter.svg` |
| L1918 | A third-party biscuit gate | `L1918-a-third-party-biscuit-gate.svg` |
| L1919 | A site rule carries a session clock | `L1919-a-site-rule-carries-a-session-clock.svg` |
| L1920 | The continuing grant and its seal | `L1920-the-continuing-grant-and-its-seal.svg` |
| L1921 | A removed grant leaves the ring | `L1921-a-removed-grant-leaves-the-ring.svg` |
| L1922 | The never-ask origin shelf | `L1922-the-never-ask-origin-shelf.svg` |
| L1923 | A protected DNS route | `L1923-a-protected-dns-route.svg` |
| L1924 | Saving an origin change in place | `L1924-saving-an-origin-change-in-place.svg` |
| L1925 | A prior choice returns through the hinge | `L1925-a-prior-choice-returns-through-the-hinge.svg` |

### s38-history-offline-library History and offline library

Folder `expansion-2000/scenes/s38-history-offline-library/`

| ID | Title | File |
| --- | --- | --- |
| L1926 | Nested folders in a drawer tree | `L1926-nested-folders-in-a-drawer-tree.svg` |
| L1927 | Mobile bookmarks in their home bay | `L1927-mobile-bookmarks-in-their-home-bay.svg` |
| L1928 | A folder opens as a tab carousel | `L1928-a-folder-opens-as-a-tab-carousel.svg` |
| L1929 | The bookmark tree unfolds into a file | `L1929-the-bookmark-tree-unfolds-into-a-file.svg` |
| L1930 | Two citations with the same link | `L1930-two-citations-with-the-same-link.svg` |
| L1931 | Local bookmark import at the document well | `L1931-local-bookmark-import-at-the-document-well.svg` |
| L1932 | The read mark on a stored leaf | `L1932-the-read-mark-on-a-stored-leaf.svg` |
| L1933 | The offline page in its stitched pocket | `L1933-the-offline-page-in-its-stitched-pocket.svg` |
| L1934 | Regenerate and keep the old mark | `L1934-regenerate-and-keep-the-old-mark.svg` |
| L1935 | A missing local copy leaves an empty bay | `L1935-a-missing-local-copy-leaves-an-empty-bay.svg` |
| L1936 | The whole address identifies the copy | `L1936-the-whole-address-identifies-the-copy.svg` |
| L1937 | Yesterday's visits in the date fan | `L1937-yesterday-s-visits-in-the-date-fan.svg` |
| L1938 | Topic clusters on the local wheel | `L1938-topic-clusters-on-the-local-wheel.svg` |
| L1939 | Two hundred visits per turn | `L1939-two-hundred-visits-per-turn.svg` |
| L1940 | A private route from a past visit | `L1940-a-private-route-from-a-past-visit.svg` |
| L1941 | Several undos on one wire | `L1941-several-undos-on-one-wire.svg` |
| L1942 | One clock bounds the clearing | `L1942-one-clock-bounds-the-clearing.svg` |
| L1943 | Fifteen minutes under the clamp | `L1943-fifteen-minutes-under-the-clamp.svg` |
| L1944 | A day of visits passes through the weir | `L1944-a-day-of-visits-passes-through-the-weir.svg` |
| L1945 | Seven days between two markers | `L1945-seven-days-between-two-markers.svg` |
| L1946 | The whole cookie store | `L1946-the-whole-cookie-store.svg` |
| L1947 | All-time permission records | `L1947-all-time-permission-records.svg` |
| L1948 | Cleared types and remaining failures | `L1948-cleared-types-and-remaining-failures.svg` |
| L1949 | The tray after every tab is cleared | `L1949-the-tray-after-every-tab-is-cleared.svg` |
| L1950 | The index entry and the kept file | `L1950-the-index-entry-and-the-kept-file.svg` |

### s39-transfer-verification Transfer verification and recovery

Folder `expansion-2000/scenes/s39-transfer-verification/`

| ID | Title | File |
| --- | --- | --- |
| L1951 | The indexed transfer log | `L1951-the-indexed-transfer-log.svg` |
| L1952 | Five transfer states in the drum | `L1952-five-transfer-states-in-the-drum.svg` |
| L1953 | Six gates into the downloads shelf | `L1953-six-gates-into-the-downloads-shelf.svg` |
| L1954 | Pause before the first copied byte | `L1954-pause-before-the-first-copied-byte.svg` |
| L1955 | The retained prefix on the rail | `L1955-the-retained-prefix-on-the-rail.svg` |
| L1956 | Match the validator to the file | `L1956-match-the-validator-to-the-file.svg` |
| L1957 | An exact suffix completes the span | `L1957-an-exact-suffix-completes-the-span.svg` |
| L1958 | A whole response begins again | `L1958-a-whole-response-begins-again.svg` |
| L1959 | The cancel-only transfer | `L1959-the-cancel-only-transfer.svg` |
| L1960 | One controller for two stations | `L1960-one-controller-for-two-stations.svg` |
| L1961 | The row clears while the transfer continues | `L1961-the-row-clears-while-the-transfer-continues.svg` |
| L1962 | Restart reconciles the finished file | `L1962-restart-reconciles-the-finished-file.svg` |
| L1963 | An interrupted job returns as failed | `L1963-an-interrupted-job-returns-as-failed.svg` |
| L1964 | A retry draws from retained bytes | `L1964-a-retry-draws-from-retained-bytes.svg` |
| L1965 | Regeneration at the original PDF host | `L1965-regeneration-at-the-original-pdf-host.svg` |
| L1966 | The last supplying host on the receipt | `L1966-the-last-supplying-host-on-the-receipt.svg` |
| L1967 | Check at the next origin | `L1967-check-at-the-next-origin.svg` |
| L1968 | The old file grant matches its object | `L1968-the-old-file-grant-matches-its-object.svg` |
| L1969 | Removing the list label | `L1969-removing-the-list-label.svg` |
| L1970 | The confirmed file deletion | `L1970-the-confirmed-file-deletion.svg` |
| L1971 | Choose a viewer for the retained item | `L1971-choose-a-viewer-for-the-retained-item.svg` |
| L1972 | Find the file in its storage folder | `L1972-find-the-file-in-its-storage-folder.svg` |
| L1973 | The risk label precedes opening | `L1973-the-risk-label-precedes-opening.svg` |
| L1974 | Publication waits for recorded provenance | `L1974-publication-waits-for-recorded-provenance.svg` |
| L1975 | The live blob returns to its page | `L1975-the-live-blob-returns-to-its-page.svg` |

### s40-mini-session-geometry Mini browser session choreography

Folder `expansion-2000/scenes/s40-mini-session-geometry/`

| ID | Title | File |
| --- | --- | --- |
| L1976 | A floating page held by cables | `L1976-a-floating-page-held-by-cables.svg` |
| L1977 | A dock along the foot of the page | `L1977-a-dock-along-the-foot-of-the-page.svg` |
| L1978 | A side dock across the divider | `L1978-a-side-dock-across-the-divider.svg` |
| L1979 | The bubble holds a horizon | `L1979-the-bubble-holds-a-horizon.svg` |
| L1980 | The home frame takes its page back | `L1980-the-home-frame-takes-its-page-back.svg` |
| L1981 | One live window on loan | `L1981-one-live-window-on-loan.svg` |
| L1982 | Five members in their original order | `L1982-five-members-in-their-original-order.svg` |
| L1983 | The sixth member returns the oldest | `L1983-the-sixth-member-returns-the-oldest.svg` |
| L1984 | The selected tab keeps its age | `L1984-the-selected-tab-keeps-its-age.svg` |
| L1985 | The personal tray wears a window badge | `L1985-the-personal-tray-wears-a-window-badge.svg` |
| L1986 | Private links take the full route | `L1986-private-links-take-the-full-route.svg` |
| L1987 | A divider changes the borrowed space | `L1987-a-divider-changes-the-borrowed-space.svg` |
| L1988 | The moving window carriage | `L1988-the-moving-window-carriage.svg` |
| L1989 | A corner opens like bellows | `L1989-a-corner-opens-like-bellows.svg` |
| L1990 | A cancelled drag rewinds | `L1990-a-cancelled-drag-rewinds.svg` |
| L1991 | An address field keeps its dock | `L1991-an-address-field-keeps-its-dock.svg` |
| L1992 | The workspace keyboard folds the dock | `L1992-the-workspace-keyboard-folds-the-dock.svg` |
| L1993 | The obscuring sheet covers the viewport | `L1993-the-obscuring-sheet-covers-the-viewport.svg` |
| L1994 | The locked phone keeps a bubble | `L1994-the-locked-phone-keeps-a-bubble.svg` |
| L1995 | The bubble waits for the owner's return | `L1995-the-bubble-waits-for-the-owner-s-return.svg` |
| L1996 | The actual visible pixels | `L1996-the-actual-visible-pixels.svg` |
| L1997 | A video leaves its mini frame | `L1997-a-video-leaves-its-mini-frame.svg` |
| L1998 | Audio stays with its player | `L1998-audio-stays-with-its-player.svg` |
| L1999 | The companion at the browser edge | `L1999-the-companion-at-the-browser-edge.svg` |
| L2000 | Closing the frame returns its loans | `L2000-closing-the-frame-returns-its-loans.svg` |

**Icons**

### i01-share-transfer Shared files and transfer

Folder `expansion-2000/icons/i01-share-transfer/`

| ID | Title | File |
| --- | --- | --- |
| I0001 | Receive shared text | `I0001-receive-shared-text.svg` |
| I0002 | Capture shared body | `I0002-capture-shared-body.svg` |
| I0003 | Receive shared link | `I0003-receive-shared-link.svg` |
| I0004 | Receive PDF study file | `I0004-receive-pdf-study-file.svg` |
| I0005 | Receive TeX source | `I0005-receive-tex-source.svg` |
| I0006 | Receive Markdown manuscript | `I0006-receive-markdown-manuscript.svg` |
| I0007 | Receipt image intake | `I0007-receipt-image-intake.svg` |
| I0008 | Receive comma ledger | `I0008-receive-comma-ledger.svg` |
| I0009 | Receive workbook | `I0009-receive-workbook.svg` |
| I0010 | Receive tabbed table | `I0010-receive-tabbed-table.svg` |
| I0011 | Five-file batch | `I0011-five-file-batch.svg` |
| I0012 | Single-file stream | `I0012-single-file-stream.svg` |
| I0013 | Per-file byte limit | `I0013-per-file-byte-limit.svg` |
| I0014 | Private share cache | `I0014-private-share-cache.svg` |
| I0015 | Acknowledge received copy | `I0015-acknowledge-received-copy.svg` |
| I0016 | Clear acknowledged copy | `I0016-clear-acknowledged-copy.svg` |
| I0017 | Include shared subject | `I0017-include-shared-subject.svg` |
| I0018 | Sanitize display name | `I0018-sanitize-display-name.svg` |
| I0019 | Drain native share queue | `I0019-drain-native-share-queue.svg` |
| I0020 | Empty share queue | `I0020-empty-share-queue.svg` |
| I0021 | Study-source destination | `I0021-study-source-destination.svg` |
| I0022 | Money-file destination | `I0022-money-file-destination.svg` |
| I0023 | Skip oversize file | `I0023-skip-oversize-file.svg` |
| I0024 | Retain pending copy | `I0024-retain-pending-copy.svg` |
| I0025 | Open Android share chooser | `I0025-open-android-share-chooser.svg` |

### i02-calendar-provider Calendar provider actions

Folder `expansion-2000/icons/i02-calendar-provider/`

| ID | Title | File |
| --- | --- | --- |
| I0026 | Mirror device calendar | `I0026-mirror-device-calendar.svg` |
| I0027 | Owned local calendar | `I0027-owned-local-calendar.svg` |
| I0028 | List visible calendars | `I0028-list-visible-calendars.svg` |
| I0029 | Choose calendar provider | `I0029-choose-calendar-provider.svg` |
| I0030 | External calendar selected | `I0030-external-calendar-selected.svg` |
| I0031 | Read busy interval | `I0031-read-busy-interval.svg` |
| I0032 | Free calendar event | `I0032-free-calendar-event.svg` |
| I0033 | Omit all-day instance | `I0033-omit-all-day-instance.svg` |
| I0034 | Timed calendar event | `I0034-timed-calendar-event.svg` |
| I0035 | Bound calendar query | `I0035-bound-calendar-query.svg` |
| I0036 | Insert mirrored event | `I0036-insert-mirrored-event.svg` |
| I0037 | Update mirrored event | `I0037-update-mirrored-event.svg` |
| I0038 | Remove mirrored event | `I0038-remove-mirrored-event.svg` |
| I0039 | Remove duplicate event key | `I0039-remove-duplicate-event-key.svg` |
| I0040 | Event time zone | `I0040-event-time-zone.svg` |
| I0041 | Unchanged event | `I0041-unchanged-event.svg` |
| I0042 | Mirrored event title | `I0042-mirrored-event-title.svg` |
| I0043 | Reject invalid event span | `I0043-reject-invalid-event-span.svg` |
| I0044 | Event description field | `I0044-event-description-field.svg` |
| I0045 | Request calendar access | `I0045-request-calendar-access.svg` |
| I0046 | Calendar permission state | `I0046-calendar-permission-state.svg` |
| I0047 | Clear local mirror | `I0047-clear-local-mirror.svg` |
| I0048 | Calendar account row | `I0048-calendar-account-row.svg` |
| I0049 | Provider calendar color | `I0049-provider-calendar-color.svg` |
| I0050 | Sort event inserts | `I0050-sort-event-inserts.svg` |

### i03-launcher-timer Launcher and timer controls

Folder `expansion-2000/icons/i03-launcher-timer/`

| ID | Title | File |
| --- | --- | --- |
| I0051 | Launcher focus shortcut | `I0051-launcher-focus-shortcut.svg` |
| I0052 | Launcher capture shortcut | `I0052-launcher-capture-shortcut.svg` |
| I0053 | Launcher proposals inbox | `I0053-launcher-proposals-inbox.svg` |
| I0054 | Dynamic review shortcut | `I0054-dynamic-review-shortcut.svg` |
| I0055 | Resume path shortcut | `I0055-resume-path-shortcut.svg` |
| I0056 | Search Lemma shortcut | `I0056-search-lemma-shortcut.svg` |
| I0057 | Dynamic shortcut capacity | `I0057-dynamic-shortcut-capacity.svg` |
| I0058 | Rank launcher entries | `I0058-rank-launcher-entries.svg` |
| I0059 | Quick Settings focus tile | `I0059-quick-settings-focus-tile.svg` |
| I0060 | Quick Settings capture tile | `I0060-quick-settings-capture-tile.svg` |
| I0061 | Start timer from tile | `I0061-start-timer-from-tile.svg` |
| I0062 | Resume native timer | `I0062-resume-native-timer.svg` |
| I0063 | Pause native timer | `I0063-pause-native-timer.svg` |
| I0064 | Break phase | `I0064-break-phase.svg` |
| I0065 | Skip current break | `I0065-skip-current-break.svg` |
| I0066 | Finish and log timer | `I0066-finish-and-log-timer.svg` |
| I0067 | Park a thought | `I0067-park-a-thought.svg` |
| I0068 | Pomodoro cycle count | `I0068-pomodoro-cycle-count.svg` |
| I0069 | Open focus session | `I0069-open-focus-session.svg` |
| I0070 | Flowtime session | `I0070-flowtime-session.svg` |
| I0071 | Planned phase end | `I0071-planned-phase-end.svg` |
| I0072 | Today on the timer tile | `I0072-today-on-the-timer-tile.svg` |
| I0073 | Pending timer action | `I0073-pending-timer-action.svg` |
| I0074 | Lock-screen timer action | `I0074-lock-screen-timer-action.svg` |
| I0075 | Timer notification chip | `I0075-timer-notification-chip.svg` |

### i04-notice-policy Notifications and study mode

Folder `expansion-2000/icons/i04-notice-policy/`

| ID | Title | File |
| --- | --- | --- |
| I0076 | Quiet focus channel | `I0076-quiet-focus-channel.svg` |
| I0077 | Focus alert channel | `I0077-focus-alert-channel.svg` |
| I0078 | Review reminder channel | `I0078-review-reminder-channel.svg` |
| I0079 | Calendar reminder channel | `I0079-calendar-reminder-channel.svg` |
| I0080 | Disabled notice channel | `I0080-disabled-notice-channel.svg` |
| I0081 | Request notification access | `I0081-request-notification-access.svg` |
| I0082 | Open notification settings | `I0082-open-notification-settings.svg` |
| I0083 | Exact alarm control | `I0083-exact-alarm-control.svg` |
| I0084 | Scheduled local reminder | `I0084-scheduled-local-reminder.svg` |
| I0085 | Snooze ten minutes | `I0085-snooze-ten-minutes.svg` |
| I0086 | Return an hour later | `I0086-return-an-hour-later.svg` |
| I0087 | Suppress reminder today | `I0087-suppress-reminder-today.svg` |
| I0088 | Open linked review | `I0088-open-linked-review.svg` |
| I0089 | Start linked session | `I0089-start-linked-session.svg` |
| I0090 | Rearm after restart | `I0090-rearm-after-restart.svg` |
| I0091 | Restore saved snooze | `I0091-restore-saved-snooze.svg` |
| I0092 | Replace reminder list | `I0092-replace-reminder-list.svg` |
| I0093 | Clear owner reminders | `I0093-clear-owner-reminders.svg` |
| I0094 | Study-policy access | `I0094-study-policy-access.svg` |
| I0095 | Enable Study Mode | `I0095-enable-study-mode.svg` |
| I0096 | Active study rule | `I0096-active-study-rule.svg` |
| I0097 | Quiet during focus | `I0097-quiet-during-focus.svg` |
| I0098 | Four notification channels | `I0098-four-notification-channels.svg` |
| I0099 | Acknowledge reminder action | `I0099-acknowledge-reminder-action.svg` |
| I0100 | Local-day suppression | `I0100-local-day-suppression.svg` |

### i05-money-signals Local Money signals

Folder `expansion-2000/icons/i05-money-signals/`

| ID | Title | File |
| --- | --- | --- |
| I0101 | Bank SMS candidate | `I0101-bank-sms-candidate.svg` |
| I0102 | Payment notification candidate | `I0102-payment-notification-candidate.svg` |
| I0103 | Separate intake consents | `I0103-separate-intake-consents.svg` |
| I0104 | Recognized bank sender | `I0104-recognized-bank-sender.svg` |
| I0105 | Allowed payment app | `I0105-allowed-payment-app.svg` |
| I0106 | Debit candidate | `I0106-debit-candidate.svg` |
| I0107 | Credit candidate | `I0107-credit-candidate.svg` |
| I0108 | Refund candidate | `I0108-refund-candidate.svg` |
| I0109 | Masked account suffix | `I0109-masked-account-suffix.svg` |
| I0110 | Transaction reference token | `I0110-transaction-reference-token.svg` |
| I0111 | Merchant hint | `I0111-merchant-hint.svg` |
| I0112 | Exclude private code | `I0112-exclude-private-code.svg` |
| I0113 | Ignore declined message | `I0113-ignore-declined-message.svg` |
| I0114 | Transaction amount | `I0114-transaction-amount.svg` |
| I0115 | Count minor units | `I0115-count-minor-units.svg` |
| I0116 | Owner-bound intake batch | `I0116-owner-bound-intake-batch.svg` |
| I0117 | Sealed local queue | `I0117-sealed-local-queue.svg` |
| I0118 | Consent generation | `I0118-consent-generation.svg` |
| I0119 | Bounded pending batch | `I0119-bounded-pending-batch.svg` |
| I0120 | Acknowledge queue rows | `I0120-acknowledge-queue-rows.svg` |
| I0121 | Review coverage revision | `I0121-review-coverage-revision.svg` |
| I0122 | Coverage gap | `I0122-coverage-gap.svg` |
| I0123 | Delete owner intake | `I0123-delete-owner-intake.svg` |
| I0124 | Clear device intake | `I0124-clear-device-intake.svg` |
| I0125 | Suppress duplicate candidate | `I0125-suppress-duplicate-candidate.svg` |

### i06-device-protection Device protection

Folder `expansion-2000/icons/i06-device-protection/`

| ID | Title | File |
| --- | --- | --- |
| I0126 | Secure app window | `I0126-secure-app-window.svg` |
| I0127 | Protect screen capture | `I0127-protect-screen-capture.svg` |
| I0128 | Protected recent preview | `I0128-protected-recent-preview.svg` |
| I0129 | Restore protected view | `I0129-restore-protected-view.svg` |
| I0130 | App-lock confirmation | `I0130-app-lock-confirmation.svg` |
| I0131 | Strong biometric | `I0131-strong-biometric.svg` |
| I0132 | Device credential | `I0132-device-credential.svg` |
| I0133 | Secure device lock | `I0133-secure-device-lock.svg` |
| I0134 | One pending prompt | `I0134-one-pending-prompt.svg` |
| I0135 | Retry fingerprint | `I0135-retry-fingerprint.svg` |
| I0136 | Cancel local prompt | `I0136-cancel-local-prompt.svg` |
| I0137 | Active protected activity | `I0137-active-protected-activity.svg` |
| I0138 | Private window setting | `I0138-private-window-setting.svg` |
| I0139 | Pinned secure preference | `I0139-pinned-secure-preference.svg` |
| I0140 | Keystore key | `I0140-keystore-key.svg` |
| I0141 | Distinct device and rules keys | `I0141-distinct-device-and-rules-keys.svg` |
| I0142 | Register a device key | `I0142-register-a-device-key.svg` |
| I0143 | Public key receipt | `I0143-public-key-receipt.svg` |
| I0144 | Protected signing seal | `I0144-protected-signing-seal.svg` |
| I0145 | Rules-key purpose | `I0145-rules-key-purpose.svg` |
| I0146 | Approval key enrollment | `I0146-approval-key-enrollment.svg` |
| I0147 | Device label | `I0147-device-label.svg` |
| I0148 | Key registration match | `I0148-key-registration-match.svg` |
| I0149 | Disable device gateway | `I0149-disable-device-gateway.svg` |
| I0150 | Installed rules revision | `I0150-installed-rules-revision.svg` |

### i07-health-access Health Connect access

Folder `expansion-2000/icons/i07-health-access/`

| ID | Title | File |
| --- | --- | --- |
| I0151 | Health Connect entry | `I0151-health-connect-entry.svg` |
| I0152 | Daily step count | `I0152-daily-step-count.svg` |
| I0153 | Daily sleep duration | `I0153-daily-sleep-duration.svg` |
| I0154 | Daily exercise duration | `I0154-daily-exercise-duration.svg` |
| I0155 | Three health totals | `I0155-three-health-totals.svg` |
| I0156 | Basic health access | `I0156-basic-health-access.svg` |
| I0157 | Background health access | `I0157-background-health-access.svg` |
| I0158 | Older health history | `I0158-older-health-history.svg` |
| I0159 | Sync yesterday's health | `I0159-sync-yesterday-s-health.svg` |
| I0160 | Choose completed health day | `I0160-choose-completed-health-day.svg` |
| I0161 | Today's day is open | `I0161-today-s-day-is-open.svg` |
| I0162 | Health provider unavailable | `I0162-health-provider-unavailable.svg` |
| I0163 | Health permission required | `I0163-health-permission-required.svg` |
| I0164 | Enable health collection | `I0164-enable-health-collection.svg` |
| I0165 | Disable health collection | `I0165-disable-health-collection.svg` |
| I0166 | Health privacy disclosure | `I0166-health-privacy-disclosure.svg` |
| I0167 | Reserve daily time zone | `I0167-reserve-daily-time-zone.svg` |
| I0168 | Request older date access | `I0168-request-older-date-access.svg` |
| I0169 | Account health scope | `I0169-account-health-scope.svg` |
| I0170 | Upsert daily total | `I0170-upsert-daily-total.svg` |
| I0171 | Daily health worker | `I0171-daily-health-worker.svg` |
| I0172 | Retry daily measurement | `I0172-retry-daily-measurement.svg` |
| I0173 | Whole health minutes | `I0173-whole-health-minutes.svg` |
| I0174 | Health grant status | `I0174-health-grant-status.svg` |
| I0175 | No metric reading | `I0175-no-metric-reading.svg` |

### i08-usage-events Usage activity

Folder `expansion-2000/icons/i08-usage-events/`

| ID | Title | File |
| --- | --- | --- |
| I0176 | Usage Access settings | `I0176-usage-access-settings.svg` |
| I0177 | Screen time switch | `I0177-screen-time-switch.svg` |
| I0178 | Choose tracked apps | `I0178-choose-tracked-apps.svg` |
| I0179 | Separate app total | `I0179-separate-app-total.svg` |
| I0180 | Category usage total | `I0180-category-usage-total.svg` |
| I0181 | Foreground interval | `I0181-foreground-interval.svg` |
| I0182 | Resume app activity | `I0182-resume-app-activity.svg` |
| I0183 | Pause app activity | `I0183-pause-app-activity.svg` |
| I0184 | Stop app activity | `I0184-stop-app-activity.svg` |
| I0185 | Interactive display | `I0185-interactive-display.svg` |
| I0186 | Noninteractive display | `I0186-noninteractive-display.svg` |
| I0187 | Keyguard shown | `I0187-keyguard-shown.svg` |
| I0188 | Keyguard hidden | `I0188-keyguard-hidden.svg` |
| I0189 | Device event reset | `I0189-device-event-reset.svg` |
| I0190 | Startup event boundary | `I0190-startup-event-boundary.svg` |
| I0191 | Counted day window | `I0191-counted-day-window.svg` |
| I0192 | Lookback context | `I0192-lookback-context.svg` |
| I0193 | Usage event history | `I0193-usage-event-history.svg` |
| I0194 | Recompute category mapping | `I0194-recompute-category-mapping.svg` |
| I0195 | Save app selection | `I0195-save-app-selection.svg` |
| I0196 | Usage schedule ready | `I0196-usage-schedule-ready.svg` |
| I0197 | App time from package identity | `I0197-app-time-from-package-identity.svg` |
| I0198 | Daily screen-time rows | `I0198-daily-screen-time-rows.svg` |
| I0199 | Unlisted app category | `I0199-unlisted-app-category.svg` |
| I0200 | Screen-time source off | `I0200-screen-time-source-off.svg` |

### i09-mail-local Native IMSc mail

Folder `expansion-2000/icons/i09-mail-local/`

| ID | Title | File |
| --- | --- | --- |
| I0201 | IMSc mailbox entry | `I0201-imsc-mailbox-entry.svg` |
| I0202 | Connect native mailbox | `I0202-connect-native-mailbox.svg` |
| I0203 | Update campus login | `I0203-update-campus-login.svg` |
| I0204 | Mail credential vault | `I0204-mail-credential-vault.svg` |
| I0205 | Secure login dialog | `I0205-secure-login-dialog.svg` |
| I0206 | Phone-held mailbox account | `I0206-phone-held-mailbox-account.svg` |
| I0207 | Mailbox account revision | `I0207-mailbox-account-revision.svg` |
| I0208 | Native inbox index | `I0208-native-inbox-index.svg` |
| I0209 | Index an envelope | `I0209-index-an-envelope.svg` |
| I0210 | Initial mail window | `I0210-initial-mail-window.svg` |
| I0211 | Incremental mail cursor | `I0211-incremental-mail-cursor.svg` |
| I0212 | Remote index receipt | `I0212-remote-index-receipt.svg` |
| I0213 | Minimal account index | `I0213-minimal-account-index.svg` |
| I0214 | Local subject chooser | `I0214-local-subject-chooser.svg` |
| I0215 | Read selected body | `I0215-read-selected-body.svg` |
| I0216 | Plain body preview | `I0216-plain-body-preview.svg` |
| I0217 | Read without marking seen | `I0217-read-without-marking-seen.svg` |
| I0218 | Local body cache | `I0218-local-body-cache.svg` |
| I0219 | Expired mail body | `I0219-expired-mail-body.svg` |
| I0220 | Disconnect phone mailbox | `I0220-disconnect-phone-mailbox.svg` |
| I0221 | Refresh inbox index | `I0221-refresh-inbox-index.svg` |
| I0222 | Changed login revision | `I0222-changed-login-revision.svg` |
| I0223 | Mailbox session ended | `I0223-mailbox-session-ended.svg` |
| I0224 | Periodic mail scan | `I0224-periodic-mail-scan.svg` |
| I0225 | Mail retention marker | `I0225-mail-retention-marker.svg` |

### i10-atlas-relationships Atlas relationship types

Folder `expansion-2000/icons/i10-atlas-relationships/`

| ID | Title | File |
| --- | --- | --- |
| I0226 | Equivalent concepts | `I0226-equivalent-concepts.svg` |
| I0227 | Generalises relation | `I0227-generalises-relation.svg` |
| I0228 | Instance-of relation | `I0228-instance-of-relation.svg` |
| I0229 | Uses technique | `I0229-uses-technique.svg` |
| I0230 | Contrasting concepts | `I0230-contrasting-concepts.svg` |
| I0231 | Prerequisite direction | `I0231-prerequisite-direction.svg` |
| I0232 | Analogous concepts | `I0232-analogous-concepts.svg` |
| I0233 | Suggested connection | `I0233-suggested-connection.svg` |
| I0234 | Accepted relation | `I0234-accepted-relation.svg` |
| I0235 | Disconnected concepts | `I0235-disconnected-concepts.svg` |
| I0236 | Direct child count | `I0236-direct-child-count.svg` |
| I0237 | Prerequisite impact | `I0237-prerequisite-impact.svg` |
| I0238 | Related impact | `I0238-related-impact.svg` |
| I0239 | Concept scope | `I0239-concept-scope.svg` |
| I0240 | Recent concept evidence | `I0240-recent-concept-evidence.svg` |
| I0241 | Uncertain concept | `I0241-uncertain-concept.svg` |
| I0242 | Concept evidence gap | `I0242-concept-evidence-gap.svg` |
| I0243 | Certified concept | `I0243-certified-concept.svg` |
| I0244 | Stale concept | `I0244-stale-concept.svg` |
| I0245 | Atlas map layer | `I0245-atlas-map-layer.svg` |
| I0246 | Atlas bridge layer | `I0246-atlas-bridge-layer.svg` |
| I0247 | Atlas theme layer | `I0247-atlas-theme-layer.svg` |
| I0248 | Part-of relation | `I0248-part-of-relation.svg` |
| I0249 | Incoming concepts | `I0249-incoming-concepts.svg` |
| I0250 | Outgoing concepts | `I0250-outgoing-concepts.svg` |

### i11-adaptive-evidence Adaptive study evidence

Folder `expansion-2000/icons/i11-adaptive-evidence/`

| ID | Title | File |
| --- | --- | --- |
| I0251 | Evidence balance | `I0251-evidence-balance.svg` |
| I0252 | Observed attempt | `I0252-observed-attempt.svg` |
| I0253 | Sparse evidence | `I0253-sparse-evidence.svg` |
| I0254 | Confidence range | `I0254-confidence-range.svg` |
| I0255 | Estimate midpoint | `I0255-estimate-midpoint.svg` |
| I0256 | Lower estimate | `I0256-lower-estimate.svg` |
| I0257 | Upper estimate | `I0257-upper-estimate.svg` |
| I0258 | Available time | `I0258-available-time.svg` |
| I0259 | Weekday capacity | `I0259-weekday-capacity.svg` |
| I0260 | Capacity override | `I0260-capacity-override.svg` |
| I0261 | Capacity floor | `I0261-capacity-floor.svg` |
| I0262 | Capacity ceiling | `I0262-capacity-ceiling.svg` |
| I0263 | Over capacity | `I0263-over-capacity.svg` |
| I0264 | Unused capacity | `I0264-unused-capacity.svg` |
| I0265 | Study load | `I0265-study-load.svg` |
| I0266 | Time calibration | `I0266-time-calibration.svg` |
| I0267 | Estimate drift | `I0267-estimate-drift.svg` |
| I0268 | Practice evidence | `I0268-practice-evidence.svg` |
| I0269 | Review evidence | `I0269-review-evidence.svg` |
| I0270 | Suggested prerequisite | `I0270-suggested-prerequisite.svg` |
| I0271 | Suggested peer | `I0271-suggested-peer.svg` |
| I0272 | Inspect suggestion | `I0272-inspect-suggestion.svg` |
| I0273 | Learning pace | `I0273-learning-pace.svg` |
| I0274 | Path duration | `I0274-path-duration.svg` |
| I0275 | Released capacity | `I0275-released-capacity.svg` |

### i12-proposal-changes Plan proposal changes

Folder `expansion-2000/icons/i12-proposal-changes/`

| ID | Title | File |
| --- | --- | --- |
| I0276 | Proposal inbox | `I0276-proposal-inbox.svg` |
| I0277 | Prepared stage | `I0277-prepared-stage.svg` |
| I0278 | Checkpoint node | `I0278-checkpoint-node.svg` |
| I0279 | Draft checkpoint | `I0279-draft-checkpoint.svg` |
| I0280 | Edit checkpoint | `I0280-edit-checkpoint.svg` |
| I0281 | Add checkpoint | `I0281-add-checkpoint.svg` |
| I0282 | Remove checkpoint | `I0282-remove-checkpoint.svg` |
| I0283 | Reorder stage | `I0283-reorder-stage.svg` |
| I0284 | Branching route | `I0284-branching-route.svg` |
| I0285 | Converging route | `I0285-converging-route.svg` |
| I0286 | Stage boundary | `I0286-stage-boundary.svg` |
| I0287 | Stage sequence | `I0287-stage-sequence.svg` |
| I0288 | Prerequisite change | `I0288-prerequisite-change.svg` |
| I0289 | Add prerequisite | `I0289-add-prerequisite.svg` |
| I0290 | Remove prerequisite | `I0290-remove-prerequisite.svg` |
| I0291 | Draft comparison | `I0291-draft-comparison.svg` |
| I0292 | Current plan | `I0292-current-plan.svg` |
| I0293 | Proposed route | `I0293-proposed-route.svg` |
| I0294 | Keep current stage | `I0294-keep-current-stage.svg` |
| I0295 | Accept proposal | `I0295-accept-proposal.svg` |
| I0296 | Reject proposal | `I0296-reject-proposal.svg` |
| I0297 | Decision pending | `I0297-decision-pending.svg` |
| I0298 | Proposal receipt | `I0298-proposal-receipt.svg` |
| I0299 | Route approval | `I0299-route-approval.svg` |
| I0300 | Draft stage order | `I0300-draft-stage-order.svg` |

### i13-card-scheduling Card scheduling and recall

Folder `expansion-2000/icons/i13-card-scheduling/`

| ID | Title | File |
| --- | --- | --- |
| I0301 | Forgetting curve | `I0301-forgetting-curve.svg` |
| I0302 | Review reset | `I0302-review-reset.svg` |
| I0303 | Recall now | `I0303-recall-now.svg` |
| I0304 | Historical review dot | `I0304-historical-review-dot.svg` |
| I0305 | Grouped review taps | `I0305-grouped-review-taps.svg` |
| I0306 | Review interval | `I0306-review-interval.svg` |
| I0307 | Rollover hour | `I0307-rollover-hour.svg` |
| I0308 | Chronological reviews | `I0308-chronological-reviews.svg` |
| I0309 | Per-card history | `I0309-per-card-history.svg` |
| I0310 | Grade interval preview | `I0310-grade-interval-preview.svg` |
| I0311 | Again rating | `I0311-again-rating.svg` |
| I0312 | Hard rating | `I0312-hard-rating.svg` |
| I0313 | Good rating | `I0313-good-rating.svg` |
| I0314 | Easy rating | `I0314-easy-rating.svg` |
| I0315 | Answer revealed | `I0315-answer-revealed.svg` |
| I0316 | Grade awaiting receipt | `I0316-grade-awaiting-receipt.svg` |
| I0317 | Grade receipt verified | `I0317-grade-receipt-verified.svg` |
| I0318 | Restore review round | `I0318-restore-review-round.svg` |
| I0319 | Paused review round | `I0319-paused-review-round.svg` |
| I0320 | Skipped changed card | `I0320-skipped-changed-card.svg` |
| I0321 | First-try recall | `I0321-first-try-recall.svg` |
| I0322 | Round distribution | `I0322-round-distribution.svg` |
| I0323 | Review time spent | `I0323-review-time-spent.svg` |
| I0324 | Tomorrow's queue | `I0324-tomorrow-s-queue.svg` |
| I0325 | Scratch attempt | `I0325-scratch-attempt.svg` |

### i14-reading-intake Reading library intake

Folder `expansion-2000/icons/i14-reading-intake/`

| ID | Title | File |
| --- | --- | --- |
| I0326 | Import PDF pages | `I0326-import-pdf-pages.svg` |
| I0327 | Import EPUB | `I0327-import-epub.svg` |
| I0328 | Import Markdown | `I0328-import-markdown.svg` |
| I0329 | Import LaTeX | `I0329-import-latex.svg` |
| I0330 | Photograph pages | `I0330-photograph-pages.svg` |
| I0331 | Page order | `I0331-page-order.svg` |
| I0332 | Landscape photo page | `I0332-landscape-photo-page.svg` |
| I0333 | Invalid photo selection | `I0333-invalid-photo-selection.svg` |
| I0334 | Photo PDF bundle | `I0334-photo-pdf-bundle.svg` |
| I0335 | Text-bearing PDF | `I0335-text-bearing-pdf.svg` |
| I0336 | Scanned PDF | `I0336-scanned-pdf.svg` |
| I0337 | Scan density | `I0337-scan-density.svg` |
| I0338 | Mixed PDF source | `I0338-mixed-pdf-source.svg` |
| I0339 | Page extraction | `I0339-page-extraction.svg` |
| I0340 | Section heading | `I0340-section-heading.svg` |
| I0341 | Subsection | `I0341-subsection.svg` |
| I0342 | Table of contents | `I0342-table-of-contents.svg` |
| I0343 | Heading reconciliation | `I0343-heading-reconciliation.svg` |
| I0344 | Book preparation | `I0344-book-preparation.svg` |
| I0345 | Original document | `I0345-original-document.svg` |
| I0346 | Reconstructed book | `I0346-reconstructed-book.svg` |
| I0347 | Page image | `I0347-page-image.svg` |
| I0348 | Prepared source index | `I0348-prepared-source-index.svg` |
| I0349 | Document attachment | `I0349-document-attachment.svg` |
| I0350 | Retry preparation | `I0350-retry-preparation.svg` |

### i15-passage-anchors Reader passage anchors

Folder `expansion-2000/icons/i15-passage-anchors/`

| ID | Title | File |
| --- | --- | --- |
| I0351 | Quote anchor | `I0351-quote-anchor.svg` |
| I0352 | Exact quote match | `I0352-exact-quote-match.svg` |
| I0353 | Context prefix | `I0353-context-prefix.svg` |
| I0354 | Context suffix | `I0354-context-suffix.svg` |
| I0355 | Quote selection | `I0355-quote-selection.svg` |
| I0356 | Unique anchor | `I0356-unique-anchor.svg` |
| I0357 | Repeated quote | `I0357-repeated-quote.svg` |
| I0358 | Ambiguous anchor | `I0358-ambiguous-anchor.svg` |
| I0359 | Missing quote | `I0359-missing-quote.svg` |
| I0360 | Resolved passage | `I0360-resolved-passage.svg` |
| I0361 | Reattach mark | `I0361-reattach-mark.svg` |
| I0362 | Original page anchor | `I0362-original-page-anchor.svg` |
| I0363 | PDF rectangle | `I0363-pdf-rectangle.svg` |
| I0364 | Original text span | `I0364-original-text-span.svg` |
| I0365 | Page coordinate | `I0365-page-coordinate.svg` |
| I0366 | Page evidence | `I0366-page-evidence.svg` |
| I0367 | Reference peek | `I0367-reference-peek.svg` |
| I0368 | Passage citation | `I0368-passage-citation.svg` |
| I0369 | Reference target | `I0369-reference-target.svg` |
| I0370 | Passage question | `I0370-passage-question.svg` |
| I0371 | Passage flashcard | `I0371-passage-flashcard.svg` |
| I0372 | Passage note | `I0372-passage-note.svg` |
| I0373 | Passage quick check | `I0373-passage-quick-check.svg` |
| I0374 | Synchronized panes | `I0374-synchronized-panes.svg` |
| I0375 | Reading position | `I0375-reading-position.svg` |

### i16-mathematical-input Mathematical input and recognition

Folder `expansion-2000/icons/i16-mathematical-input/`

| ID | Title | File |
| --- | --- | --- |
| I0376 | Equation composer | `I0376-equation-composer.svg` |
| I0377 | Math ink stroke | `I0377-math-ink-stroke.svg` |
| I0378 | Group ink strokes | `I0378-group-ink-strokes.svg` |
| I0379 | Erase equation stroke | `I0379-erase-equation-stroke.svg` |
| I0380 | Recognition candidates | `I0380-recognition-candidates.svg` |
| I0381 | Accept recognition | `I0381-accept-recognition.svg` |
| I0382 | Alternate candidate | `I0382-alternate-candidate.svg` |
| I0383 | Equation fraction | `I0383-equation-fraction.svg` |
| I0384 | Equation radical | `I0384-equation-radical.svg` |
| I0385 | Equation exponent | `I0385-equation-exponent.svg` |
| I0386 | Equation subscript | `I0386-equation-subscript.svg` |
| I0387 | Equation bracket | `I0387-equation-bracket.svg` |
| I0388 | Equation relation | `I0388-equation-relation.svg` |
| I0389 | Inequality relation | `I0389-inequality-relation.svg` |
| I0390 | Greek symbol family | `I0390-greek-symbol-family.svg` |
| I0391 | Set symbol family | `I0391-set-symbol-family.svg` |
| I0392 | Integral symbol | `I0392-integral-symbol.svg` |
| I0393 | Summation symbol | `I0393-summation-symbol.svg` |
| I0394 | Matrix entry | `I0394-matrix-entry.svg` |
| I0395 | Symbol insertion | `I0395-symbol-insertion.svg` |
| I0396 | Replace selection | `I0396-replace-selection.svg` |
| I0397 | Math command | `I0397-math-command.svg` |
| I0398 | Equation cursor | `I0398-equation-cursor.svg` |
| I0399 | Handwritten numerator | `I0399-handwritten-numerator.svg` |
| I0400 | Accepted equation | `I0400-accepted-equation.svg` |

### i17-exam-blueprint Exam marks, coverage and topic actions

Folder `expansion-2000/icons/i17-exam-blueprint/`

| ID | Title | File |
| --- | --- | --- |
| I0401 | Blueprint row | `I0401-blueprint-row.svg` |
| I0402 | Marks available | `I0402-marks-available.svg` |
| I0403 | Lower marks bound | `I0403-lower-marks-bound.svg` |
| I0404 | Upper marks bound | `I0404-upper-marks-bound.svg` |
| I0405 | Compulsory row | `I0405-compulsory-row.svg` |
| I0406 | Appearance chance | `I0406-appearance-chance.svg` |
| I0407 | Always appears | `I0407-always-appears.svg` |
| I0408 | Likely appearance | `I0408-likely-appearance.svg` |
| I0409 | Maybe appears | `I0409-maybe-appears.svg` |
| I0410 | Custom appearance | `I0410-custom-appearance.svg` |
| I0411 | Coverage ledger | `I0411-coverage-ledger.svg` |
| I0412 | Scored family | `I0412-scored-family.svg` |
| I0413 | Practice-backed row | `I0413-practice-backed-row.svg` |
| I0414 | Uncovered topic | `I0414-uncovered-topic.svg` |
| I0415 | Competing coverage | `I0415-competing-coverage.svg` |
| I0416 | Topic disposition | `I0416-topic-disposition.svg` |
| I0417 | Defer exam topic | `I0417-defer-exam-topic.svg` |
| I0418 | Skip exam topic | `I0418-skip-exam-topic.svg` |
| I0419 | Restore topic | `I0419-restore-topic.svg` |
| I0420 | Topic recap | `I0420-topic-recap.svg` |
| I0421 | Next exam topic | `I0421-next-exam-topic.svg` |
| I0422 | Runner-up topic | `I0422-runner-up-topic.svg` |
| I0423 | Return to study | `I0423-return-to-study.svg` |
| I0424 | Course next date | `I0424-course-next-date.svg` |
| I0425 | Archive course | `I0425-archive-course.svg` |

### i18-focus-time Focus and scheduled time

Folder `expansion-2000/icons/i18-focus-time/`

| ID | Title | File |
| --- | --- | --- |
| I0426 | Focus intention | `I0426-focus-intention.svg` |
| I0427 | Active focus | `I0427-active-focus.svg` |
| I0428 | Paused focus | `I0428-paused-focus.svg` |
| I0429 | Focus break | `I0429-focus-break.svg` |
| I0430 | Elapsed focus | `I0430-elapsed-focus.svg` |
| I0431 | Break interval | `I0431-break-interval.svg` |
| I0432 | Park thought | `I0432-park-thought.svg` |
| I0433 | Parked thought list | `I0433-parked-thought-list.svg` |
| I0434 | Resume thought | `I0434-resume-thought.svg` |
| I0435 | Thought to task | `I0435-thought-to-task.svg` |
| I0436 | Dismissed thought | `I0436-dismissed-thought.svg` |
| I0437 | Drift prompt | `I0437-drift-prompt.svg` |
| I0438 | Still on task | `I0438-still-on-task.svg` |
| I0439 | Return from drift | `I0439-return-from-drift.svg` |
| I0440 | Overlap interval | `I0440-overlap-interval.svg` |
| I0441 | Adjacent intervals | `I0441-adjacent-intervals.svg` |
| I0442 | Busy calendar interval | `I0442-busy-calendar-interval.svg` |
| I0443 | Manual focus entry | `I0443-manual-focus-entry.svg` |
| I0444 | Logged break | `I0444-logged-break.svg` |
| I0445 | Meeting overlap | `I0445-meeting-overlap.svg` |
| I0446 | Acknowledge overlap | `I0446-acknowledge-overlap.svg` |
| I0447 | Versioned acknowledgement | `I0447-versioned-acknowledgement.svg` |
| I0448 | Free schedule slot | `I0448-free-schedule-slot.svg` |
| I0449 | Suggested study block | `I0449-suggested-study-block.svg` |
| I0450 | Accept study window | `I0450-accept-study-window.svg` |

### i19-omnibox-new-tab Omnibox and new tab

Folder `expansion-2000/icons/i19-omnibox-new-tab/`

| ID | Title | File |
| --- | --- | --- |
| I0451 | Browser address field | `I0451-browser-address-field.svg` |
| I0452 | Visit pasted address | `I0452-visit-pasted-address.svg` |
| I0453 | Search open browser tabs | `I0453-search-open-browser-tabs.svg` |
| I0454 | Search saved bookmarks | `I0454-search-saved-bookmarks.svg` |
| I0455 | Search browser history | `I0455-search-browser-history.svg` |
| I0456 | Search the Lemma workspace | `I0456-search-the-lemma-workspace.svg` |
| I0457 | Search Money entries | `I0457-search-money-entries.svg` |
| I0458 | Search on the web | `I0458-search-on-the-web.svg` |
| I0459 | Open Ask scope | `I0459-open-ask-scope.svg` |
| I0460 | Ask from the address field | `I0460-ask-from-the-address-field.svg` |
| I0461 | Run a browser command | `I0461-run-a-browser-command.svg` |
| I0462 | Use voice in omnibox | `I0462-use-voice-in-omnibox.svg` |
| I0463 | Search using an image | `I0463-search-using-an-image.svg` |
| I0464 | Keep editing the query | `I0464-keep-editing-the-query.svg` |
| I0465 | Choose a suggestion | `I0465-choose-a-suggestion.svg` |
| I0466 | Omnibox over live page | `I0466-omnibox-over-live-page.svg` |
| I0467 | Toolbar at top | `I0467-toolbar-at-top.svg` |
| I0468 | Toolbar at bottom | `I0468-toolbar-at-bottom.svg` |
| I0469 | Pinned new-tab shortcuts | `I0469-pinned-new-tab-shortcuts.svg` |
| I0470 | Native new-tab tile grid | `I0470-native-new-tab-tile-grid.svg` |
| I0471 | Edit a shortcut title | `I0471-edit-a-shortcut-title.svg` |
| I0472 | Hide shortcut section | `I0472-hide-shortcut-section.svg` |
| I0473 | Continue on new tab | `I0473-continue-on-new-tab.svg` |
| I0474 | Retry failed browser load | `I0474-retry-failed-browser-load.svg` |
| I0475 | Stop long page load | `I0475-stop-long-page-load.svg` |

### i20-tab-tray-groups Tab tray and groups

Folder `expansion-2000/icons/i20-tab-tray-groups/`

| ID | Title | File |
| --- | --- | --- |
| I0476 | Grid tab tray | `I0476-grid-tab-tray.svg` |
| I0477 | List tab tray | `I0477-list-tab-tray.svg` |
| I0478 | Find in tab tray | `I0478-find-in-tab-tray.svg` |
| I0479 | Create browser tab group | `I0479-create-browser-tab-group.svg` |
| I0480 | Rename browser tab group | `I0480-rename-browser-tab-group.svg` |
| I0481 | Choose tab group color | `I0481-choose-tab-group-color.svg` |
| I0482 | Pin tab in group | `I0482-pin-tab-in-group.svg` |
| I0483 | Mixed pinned group | `I0483-mixed-pinned-group.svg` |
| I0484 | Expand tab group | `I0484-expand-tab-group.svg` |
| I0485 | Move tab group together | `I0485-move-tab-group-together.svg` |
| I0486 | Hold to group tabs | `I0486-hold-to-group-tabs.svg` |
| I0487 | Remove tab from group | `I0487-remove-tab-from-group.svg` |
| I0488 | Group tab label | `I0488-group-tab-label.svg` |
| I0489 | Keep tab display order | `I0489-keep-tab-display-order.svg` |
| I0490 | Set inactive tab age | `I0490-set-inactive-tab-age.svg` |
| I0491 | Retain closed tab | `I0491-retain-closed-tab.svg` |
| I0492 | Undo last tab closure | `I0492-undo-last-tab-closure.svg` |
| I0493 | Five-second tab reserve | `I0493-five-second-tab-reserve.svg` |
| I0494 | Extend undo interval | `I0494-extend-undo-interval.svg` |
| I0495 | Pause closed media tab | `I0495-pause-closed-media-tab.svg` |
| I0496 | Restore without autoplay | `I0496-restore-without-autoplay.svg` |
| I0497 | One-use private handoff | `I0497-one-use-private-handoff.svg` |
| I0498 | Private closure window | `I0498-private-closure-window.svg` |
| I0499 | Recover tab thumbnails | `I0499-recover-tab-thumbnails.svg` |
| I0500 | Background tab audio | `I0500-background-tab-audio.svg` |

### i21-reader-page-tools Reader and page tools

Folder `expansion-2000/icons/i21-reader-page-tools/`

| ID | Title | File |
| --- | --- | --- |
| I0501 | Open browser Reader | `I0501-open-browser-reader.svg` |
| I0502 | Return to original page | `I0502-return-to-original-page.svg` |
| I0503 | Light reader page | `I0503-light-reader-page.svg` |
| I0504 | Dark reader page | `I0504-dark-reader-page.svg` |
| I0505 | Sepia reader page | `I0505-sepia-reader-page.svg` |
| I0506 | Larger Reader type | `I0506-larger-reader-type.svg` |
| I0507 | Compact Reader spacing | `I0507-compact-reader-spacing.svg` |
| I0508 | Reader line spacing | `I0508-reader-line-spacing.svg` |
| I0509 | Narrate browser article | `I0509-narrate-browser-article.svg` |
| I0510 | Pause page narration | `I0510-pause-page-narration.svg` |
| I0511 | Resume page narration | `I0511-resume-page-narration.svg` |
| I0512 | Seek narration back fifteen seconds | `I0512-seek-narration-back-fifteen-seconds.svg` |
| I0513 | Seek narration forward fifteen seconds | `I0513-seek-narration-forward-fifteen-seconds.svg` |
| I0514 | Narration rate | `I0514-narration-rate.svg` |
| I0515 | Offer page translation | `I0515-offer-page-translation.svg` |
| I0516 | Choose target language | `I0516-choose-target-language.svg` |
| I0517 | Download language package | `I0517-download-language-package.svg` |
| I0518 | Find whole word | `I0518-find-whole-word.svg` |
| I0519 | Match Find case | `I0519-match-find-case.svg` |
| I0520 | Previous page match | `I0520-previous-page-match.svg` |
| I0521 | Next page match | `I0521-next-page-match.svg` |
| I0522 | Per-site zoom | `I0522-per-site-zoom.svg` |
| I0523 | Print browser page | `I0523-print-browser-page.svg` |
| I0524 | Pin site shortcut | `I0524-pin-site-shortcut.svg` |
| I0525 | Share exact page QR | `I0525-share-exact-page-qr.svg` |

### i22-site-choices Site choices and data windows

Folder `expansion-2000/icons/i22-site-choices/`

| ID | Title | File |
| --- | --- | --- |
| I0526 | Site information panel | `I0526-site-information-panel.svg` |
| I0527 | Clear one site's data | `I0527-clear-one-site-s-data.svg` |
| I0528 | Origin camera permission | `I0528-origin-camera-permission.svg` |
| I0529 | Origin microphone permission | `I0529-origin-microphone-permission.svg` |
| I0530 | Origin location permission | `I0530-origin-location-permission.svg` |
| I0531 | Origin clipboard permission | `I0531-origin-clipboard-permission.svg` |
| I0532 | Origin pop-up permission | `I0532-origin-pop-up-permission.svg` |
| I0533 | Origin sound permission | `I0533-origin-sound-permission.svg` |
| I0534 | Audible autoplay rule | `I0534-audible-autoplay-rule.svg` |
| I0535 | Silent autoplay rule | `I0535-silent-autoplay-rule.svg` |
| I0536 | Resolve mixed autoplay | `I0536-resolve-mixed-autoplay.svg` |
| I0537 | Protected site media | `I0537-protected-site-media.svg` |
| I0538 | Persistent site storage | `I0538-persistent-site-storage.svg` |
| I0539 | Site script control | `I0539-site-script-control.svg` |
| I0540 | Unavailable push channel | `I0540-unavailable-push-channel.svg` |
| I0541 | Origin tracking protection | `I0541-origin-tracking-protection.svg` |
| I0542 | Private protection fixed | `I0542-private-protection-fixed.svg` |
| I0543 | Third-party cookie setting | `I0543-third-party-cookie-setting.svg` |
| I0544 | Session-only origin grant | `I0544-session-only-origin-grant.svg` |
| I0545 | Persistent origin grant | `I0545-persistent-origin-grant.svg` |
| I0546 | Revoke origin grant | `I0546-revoke-origin-grant.svg` |
| I0547 | Clear last fifteen minutes | `I0547-clear-last-fifteen-minutes.svg` |
| I0548 | Clear last day of visits | `I0548-clear-last-day-of-visits.svg` |
| I0549 | Clear the last week | `I0549-clear-the-last-week.svg` |
| I0550 | Clear all-time site data | `I0550-clear-all-time-site-data.svg` |

### i23-library-transfers Library and transfers

Folder `expansion-2000/icons/i23-library-transfers/`

| ID | Title | File |
| --- | --- | --- |
| I0551 | Bookmark browser page | `I0551-bookmark-browser-page.svg` |
| I0552 | Open bookmark folder | `I0552-open-bookmark-folder.svg` |
| I0553 | Nested bookmark folders | `I0553-nested-bookmark-folders.svg` |
| I0554 | Open folder as tabs | `I0554-open-folder-as-tabs.svg` |
| I0555 | Import bookmark tree | `I0555-import-bookmark-tree.svg` |
| I0556 | Export bookmark tree | `I0556-export-bookmark-tree.svg` |
| I0557 | Bookmark duplicate link | `I0557-bookmark-duplicate-link.svg` |
| I0558 | Mark reading item read | `I0558-mark-reading-item-read.svg` |
| I0559 | Save offline article | `I0559-save-offline-article.svg` |
| I0560 | Refresh offline copy | `I0560-refresh-offline-copy.svg` |
| I0561 | Offline article missing | `I0561-offline-article-missing.svg` |
| I0562 | History by local day | `I0562-history-by-local-day.svg` |
| I0563 | Local history cluster | `I0563-local-history-cluster.svg` |
| I0564 | Older history window | `I0564-older-history-window.svg` |
| I0565 | Newer history window | `I0565-newer-history-window.svg` |
| I0566 | Private tab from history | `I0566-private-tab-from-history.svg` |
| I0567 | Active browser download | `I0567-active-browser-download.svg` |
| I0568 | Pause retained transfer | `I0568-pause-retained-transfer.svg` |
| I0569 | Verify an exact suffix | `I0569-verify-an-exact-suffix.svg` |
| I0570 | Restart full response | `I0570-restart-full-response.svg` |
| I0571 | Remove transfer row | `I0571-remove-transfer-row.svg` |
| I0572 | Delete saved file | `I0572-delete-saved-file.svg` |
| I0573 | Open transfer viewer | `I0573-open-transfer-viewer.svg` |
| I0574 | Locate saved transfer | `I0574-locate-saved-transfer.svg` |
| I0575 | Transfer risk notice | `I0575-transfer-risk-notice.svg` |

### i24-media-save-routes Media save routes

Folder `expansion-2000/icons/i24-media-save-routes/`

| ID | Title | File |
| --- | --- | --- |
| I0576 | Show media save options | `I0576-show-media-save-options.svg` |
| I0577 | Site-provided media download | `I0577-site-provided-media-download.svg` |
| I0578 | Direct media file | `I0578-direct-media-file.svg` |
| I0579 | Open media externally | `I0579-open-media-externally.svg` |
| I0580 | Read media captions | `I0580-read-media-captions.svg` |
| I0581 | Capture media moment | `I0581-capture-media-moment.svg` |
| I0582 | Return to source player | `I0582-return-to-source-player.svg` |
| I0583 | Explain protected media | `I0583-explain-protected-media.svg` |
| I0584 | Captured player identity | `I0584-captured-player-identity.svg` |
| I0585 | Send moment to Capture | `I0585-send-moment-to-capture.svg` |
| I0586 | Recheck media proof | `I0586-recheck-media-proof.svg` |
| I0587 | Recorded media origin | `I0587-recorded-media-origin.svg` |
| I0588 | Media licence hint | `I0588-media-licence-hint.svg` |
| I0589 | Distinguish media stream | `I0589-distinguish-media-stream.svg` |
| I0590 | Look up media title | `I0590-look-up-media-title.svg` |
| I0591 | Audio file route | `I0591-audio-file-route.svg` |
| I0592 | Video file route | `I0592-video-file-route.svg` |
| I0593 | Media Ask rule | `I0593-media-ask-rule.svg` |
| I0594 | Media action disallowed | `I0594-media-action-disallowed.svg` |
| I0595 | Media publication receipt | `I0595-media-publication-receipt.svg` |
| I0596 | Player currently playing | `I0596-player-currently-playing.svg` |
| I0597 | Player currently paused | `I0597-player-currently-paused.svg` |
| I0598 | Browser fullscreen player | `I0598-browser-fullscreen-player.svg` |
| I0599 | Picture-in-picture playback | `I0599-picture-in-picture-playback.svg` |
| I0600 | Keep moment without file | `I0600-keep-moment-without-file.svg` |

### i25-image-source-evidence Image source evidence

Folder `expansion-2000/icons/i25-image-source-evidence/`

| ID | Title | File |
| --- | --- | --- |
| I0601 | Inspect selected image | `I0601-inspect-selected-image.svg` |
| I0602 | Choose provenance image | `I0602-choose-provenance-image.svg` |
| I0603 | Read image caption | `I0603-read-image-caption.svg` |
| I0604 | Read figure context | `I0604-read-figure-context.svg` |
| I0605 | Read image alternative | `I0605-read-image-alternative.svg` |
| I0606 | Publisher image date | `I0606-publisher-image-date.svg` |
| I0607 | Inspect safe metadata | `I0607-inspect-safe-metadata.svg` |
| I0608 | Normalize image pixels | `I0608-normalize-image-pixels.svg` |
| I0609 | Review upload proof | `I0609-review-upload-proof.svg` |
| I0610 | One-image grant | `I0610-one-image-grant.svg` |
| I0611 | Skip image upload | `I0611-skip-image-upload.svg` |
| I0612 | Find image sources | `I0612-find-image-sources.svg` |
| I0613 | Exact image match | `I0613-exact-image-match.svg` |
| I0614 | Related image evidence | `I0614-related-image-evidence.svg` |
| I0615 | Earliest sourced image appearance | `I0615-earliest-sourced-image-appearance.svg` |
| I0616 | Credited image creator | `I0616-credited-image-creator.svg` |
| I0617 | Image licence evidence | `I0617-image-licence-evidence.svg` |
| I0618 | Quoted provenance source | `I0618-quoted-provenance-source.svg` |
| I0619 | Pictured subject | `I0619-pictured-subject.svg` |
| I0620 | Compare source captions | `I0620-compare-source-captions.svg` |
| I0621 | Conflicting attribution | `I0621-conflicting-attribution.svg` |
| I0622 | Origin unconfirmed | `I0622-origin-unconfirmed.svg` |
| I0623 | Evidence confidence | `I0623-evidence-confidence.svg` |
| I0624 | Open image citation | `I0624-open-image-citation.svg` |
| I0625 | Save provenance to notes | `I0625-save-provenance-to-notes.svg` |

### i26-research-watch-collector Research, Watch and Collector

Folder `expansion-2000/icons/i26-research-watch-collector/`

| ID | Title | File |
| --- | --- | --- |
| I0626 | Edit research brief | `I0626-edit-research-brief.svg` |
| I0627 | Add research subquestion | `I0627-add-research-subquestion.svg` |
| I0628 | Remove research subquestion | `I0628-remove-research-subquestion.svg` |
| I0629 | Short research budget | `I0629-short-research-budget.svg` |
| I0630 | Standard research budget | `I0630-standard-research-budget.svg` |
| I0631 | Deep research budget | `I0631-deep-research-budget.svg` |
| I0632 | Prefer a research domain | `I0632-prefer-a-research-domain.svg` |
| I0633 | Avoid a research domain | `I0633-avoid-a-research-domain.svg` |
| I0634 | Visible research mode | `I0634-visible-research-mode.svg` |
| I0635 | Background research mode | `I0635-background-research-mode.svg` |
| I0636 | Planning research phase | `I0636-planning-research-phase.svg` |
| I0637 | Reading research phase | `I0637-reading-research-phase.svg` |
| I0638 | Checking research phase | `I0638-checking-research-phase.svg` |
| I0639 | Writing research phase | `I0639-writing-research-phase.svg` |
| I0640 | Research source read | `I0640-research-source-read.svg` |
| I0641 | Research source quarantined | `I0641-research-source-quarantined.svg` |
| I0642 | Open citation group | `I0642-open-citation-group.svg` |
| I0643 | Pause research on touch | `I0643-pause-research-on-touch.svg` |
| I0644 | Watch hide result | `I0644-watch-hide-result.svg` |
| I0645 | Watch dim result | `I0645-watch-dim-result.svg` |
| I0646 | Watch highlight result | `I0646-watch-highlight-result.svg` |
| I0647 | Watch reorder result | `I0647-watch-reorder-result.svg` |
| I0648 | Watch reveal hidden results | `I0648-watch-reveal-hidden-results.svg` |
| I0649 | Collector typed columns | `I0649-collector-typed-columns.svg` |
| I0650 | Review Collector draft | `I0650-review-collector-draft.svg` |

### i27-mini-browser-surfaces Mini browser surfaces

Folder `expansion-2000/icons/i27-mini-browser-surfaces/`

| ID | Title | File |
| --- | --- | --- |
| I0651 | Float Mini browser | `I0651-float-mini-browser.svg` |
| I0652 | Bottom dock Mini | `I0652-bottom-dock-mini.svg` |
| I0653 | Side dock Mini | `I0653-side-dock-mini.svg` |
| I0654 | Collapse Mini to bubble | `I0654-collapse-mini-to-bubble.svg` |
| I0655 | Return Mini to full | `I0655-return-mini-to-full.svg` |
| I0656 | Borrow live personal tab | `I0656-borrow-live-personal-tab.svg` |
| I0657 | Mini member stack | `I0657-mini-member-stack.svg` |
| I0658 | Evict oldest Mini tab | `I0658-evict-oldest-mini-tab.svg` |
| I0659 | Keep Mini member age | `I0659-keep-mini-member-age.svg` |
| I0660 | Show borrowed-tab badge | `I0660-show-borrowed-tab-badge.svg` |
| I0661 | Drag floating Mini | `I0661-drag-floating-mini.svg` |
| I0662 | Resize Mini corner | `I0662-resize-mini-corner.svg` |
| I0663 | Move Mini divider | `I0663-move-mini-divider.svg` |
| I0664 | Cancel Mini drag | `I0664-cancel-mini-drag.svg` |
| I0665 | Focus Mini address | `I0665-focus-mini-address.svg` |
| I0666 | Workspace keyboard folds Mini | `I0666-workspace-keyboard-folds-mini.svg` |
| I0667 | Obscure Mini viewport | `I0667-obscure-mini-viewport.svg` |
| I0668 | Locked host bubble | `I0668-locked-host-bubble.svg` |
| I0669 | Resume chosen Mini state | `I0669-resume-chosen-mini-state.svg` |
| I0670 | Visible Mini bounds | `I0670-visible-mini-bounds.svg` |
| I0671 | Find inside Mini | `I0671-find-inside-mini.svg` |
| I0672 | Mini focus boundary | `I0672-mini-focus-boundary.svg` |
| I0673 | Video leaves Mini | `I0673-video-leaves-mini.svg` |
| I0674 | Retain Mini audio | `I0674-retain-mini-audio.svg` |
| I0675 | Return all Mini loans | `I0675-return-all-mini-loans.svg` |

### i28-navigation-actions Navigation actions

Folder `expansion-2000/icons/i28-navigation-actions/`

| ID | Title | File |
| --- | --- | --- |
| I0676 | Go left | `I0676-go-left.svg` |
| I0677 | Go right | `I0677-go-right.svg` |
| I0678 | Go up | `I0678-go-up.svg` |
| I0679 | Go down | `I0679-go-down.svg` |
| I0680 | Previous item | `I0680-previous-item.svg` |
| I0681 | Next item | `I0681-next-item.svg` |
| I0682 | First item | `I0682-first-item.svg` |
| I0683 | Last item | `I0683-last-item.svg` |
| I0684 | Return to home | `I0684-return-to-home.svg` |
| I0685 | Open destination | `I0685-open-destination.svg` |
| I0686 | Return to parent | `I0686-return-to-parent.svg` |
| I0687 | Return to previous view | `I0687-return-to-previous-view.svg` |
| I0688 | Refresh view | `I0688-refresh-view.svg` |
| I0689 | Exchange direction | `I0689-exchange-direction.svg` |
| I0690 | Expand section | `I0690-expand-section.svg` |
| I0691 | Collapse section | `I0691-collapse-section.svg` |
| I0692 | Menu navigation | `I0692-menu-navigation.svg` |
| I0693 | More horizontal | `I0693-more-horizontal.svg` |
| I0694 | More vertical | `I0694-more-vertical.svg` |
| I0695 | Close view | `I0695-close-view.svg` |
| I0696 | Add destination | `I0696-add-destination.svg` |
| I0697 | Remove destination | `I0697-remove-destination.svg` |
| I0698 | Branch route | `I0698-branch-route.svg` |
| I0699 | Flag destination | `I0699-flag-destination.svg` |
| I0700 | Clear destination flag | `I0700-clear-destination-flag.svg` |

### i29-selection-actions Selection and item actions

Folder `expansion-2000/icons/i29-selection-actions/`

| ID | Title | File |
| --- | --- | --- |
| I0701 | Unchecked box | `I0701-unchecked-box.svg` |
| I0702 | Checked box | `I0702-checked-box.svg` |
| I0703 | Mixed selection | `I0703-mixed-selection.svg` |
| I0704 | Unselected option | `I0704-unselected-option.svg` |
| I0705 | Selected option | `I0705-selected-option.svg` |
| I0706 | Select all items | `I0706-select-all-items.svg` |
| I0707 | Clear selection | `I0707-clear-selection.svg` |
| I0708 | Invert selection | `I0708-invert-selection.svg` |
| I0709 | Add item | `I0709-add-item.svg` |
| I0710 | Remove item | `I0710-remove-item.svg` |
| I0711 | Duplicate item | `I0711-duplicate-item.svg` |
| I0712 | Copy content | `I0712-copy-content.svg` |
| I0713 | Paste content | `I0713-paste-content.svg` |
| I0714 | Cut content | `I0714-cut-content.svg` |
| I0715 | Delete item | `I0715-delete-item.svg` |
| I0716 | Restore item | `I0716-restore-item.svg` |
| I0717 | Archive item | `I0717-archive-item.svg` |
| I0718 | Unarchive item | `I0718-unarchive-item.svg` |
| I0719 | Move item | `I0719-move-item.svg` |
| I0720 | Drag handle | `I0720-drag-handle.svg` |
| I0721 | Pin item | `I0721-pin-item.svg` |
| I0722 | Unpin item | `I0722-unpin-item.svg` |
| I0723 | Bookmark item | `I0723-bookmark-item.svg` |
| I0724 | Favorite item | `I0724-favorite-item.svg` |
| I0725 | Heart item | `I0725-heart-item.svg` |

### i30-layout-views Layouts and views

Folder `expansion-2000/icons/i30-layout-views/`

| ID | Title | File |
| --- | --- | --- |
| I0726 | Four-tile view | `I0726-four-tile-view.svg` |
| I0727 | Nine-tile view | `I0727-nine-tile-view.svg` |
| I0728 | Comfortable list | `I0728-comfortable-list.svg` |
| I0729 | Compact list | `I0729-compact-list.svg` |
| I0730 | Two columns | `I0730-two-columns.svg` |
| I0731 | Three columns | `I0731-three-columns.svg` |
| I0732 | Vertical split | `I0732-vertical-split.svg` |
| I0733 | Horizontal split | `I0733-horizontal-split.svg` |
| I0734 | Left sidebar | `I0734-left-sidebar.svg` |
| I0735 | Right sidebar | `I0735-right-sidebar.svg` |
| I0736 | Bottom panel | `I0736-bottom-panel.svg` |
| I0737 | Top panel | `I0737-top-panel.svg` |
| I0738 | Wide feature tile | `I0738-wide-feature-tile.svg` |
| I0739 | Tall feature tile | `I0739-tall-feature-tile.svg` |
| I0740 | Fanned cards | `I0740-fanned-cards.svg` |
| I0741 | Overlapping views | `I0741-overlapping-views.svg` |
| I0742 | Masonry tiles | `I0742-masonry-tiles.svg` |
| I0743 | Table view | `I0743-table-view.svg` |
| I0744 | Detail beside list | `I0744-detail-beside-list.svg` |
| I0745 | Focused center | `I0745-focused-center.svg` |
| I0746 | Focused column | `I0746-focused-column.svg` |
| I0747 | Enter full screen | `I0747-enter-full-screen.svg` |
| I0748 | Leave full screen | `I0748-leave-full-screen.svg` |
| I0749 | Center the canvas | `I0749-center-the-canvas.svg` |
| I0750 | Fit the frame | `I0750-fit-the-frame.svg` |

### i31-typography-editing Typography and text editing

Folder `expansion-2000/icons/i31-typography-editing/`

| ID | Title | File |
| --- | --- | --- |
| I0751 | Bold text | `I0751-bold-text.svg` |
| I0752 | Italic text | `I0752-italic-text.svg` |
| I0753 | Underlined text | `I0753-underlined-text.svg` |
| I0754 | Struck text | `I0754-struck-text.svg` |
| I0755 | Highlight text | `I0755-highlight-text.svg` |
| I0756 | Increase text size | `I0756-increase-text-size.svg` |
| I0757 | Decrease text size | `I0757-decrease-text-size.svg` |
| I0758 | Heading one | `I0758-heading-one.svg` |
| I0759 | Heading two | `I0759-heading-two.svg` |
| I0760 | Align left | `I0760-align-left.svg` |
| I0761 | Align center | `I0761-align-center.svg` |
| I0762 | Align right | `I0762-align-right.svg` |
| I0763 | Justify text | `I0763-justify-text.svg` |
| I0764 | Bulleted list | `I0764-bulleted-list.svg` |
| I0765 | Numbered list | `I0765-numbered-list.svg` |
| I0766 | Indent text | `I0766-indent-text.svg` |
| I0767 | Outdent text | `I0767-outdent-text.svg` |
| I0768 | Quote block | `I0768-quote-block.svg` |
| I0769 | Code text | `I0769-code-text.svg` |
| I0770 | Link text | `I0770-link-text.svg` |
| I0771 | Unlink text | `I0771-unlink-text.svg` |
| I0772 | Subscript text | `I0772-subscript-text.svg` |
| I0773 | Superscript text | `I0773-superscript-text.svg` |
| I0774 | Wrap line | `I0774-wrap-line.svg` |
| I0775 | Clear formatting | `I0775-clear-formatting.svg` |

### i32-drawing-canvas Drawing and canvas tools

Folder `expansion-2000/icons/i32-drawing-canvas/`

| ID | Title | File |
| --- | --- | --- |
| I0776 | Pencil tool | `I0776-pencil-tool.svg` |
| I0777 | Pen nib | `I0777-pen-nib.svg` |
| I0778 | Brush tool | `I0778-brush-tool.svg` |
| I0779 | Highlighter tool | `I0779-highlighter-tool.svg` |
| I0780 | Eraser tool | `I0780-eraser-tool.svg` |
| I0781 | Straight line | `I0781-straight-line.svg` |
| I0782 | Freehand stroke | `I0782-freehand-stroke.svg` |
| I0783 | Bezier curve | `I0783-bezier-curve.svg` |
| I0784 | Rectangle tool | `I0784-rectangle-tool.svg` |
| I0785 | Ellipse tool | `I0785-ellipse-tool.svg` |
| I0786 | Triangle tool | `I0786-triangle-tool.svg` |
| I0787 | Polygon tool | `I0787-polygon-tool.svg` |
| I0788 | Arrow tool | `I0788-arrow-tool.svg` |
| I0789 | Dashed line | `I0789-dashed-line.svg` |
| I0790 | Lasso selection | `I0790-lasso-selection.svg` |
| I0791 | Marquee selection | `I0791-marquee-selection.svg` |
| I0792 | Move selected shape | `I0792-move-selected-shape.svg` |
| I0793 | Rotate shape | `I0793-rotate-shape.svg` |
| I0794 | Resize shape | `I0794-resize-shape.svg` |
| I0795 | Crop canvas | `I0795-crop-canvas.svg` |
| I0796 | Align objects | `I0796-align-objects.svg` |
| I0797 | Distribute objects | `I0797-distribute-objects.svg` |
| I0798 | Bring forward | `I0798-bring-forward.svg` |
| I0799 | Send backward | `I0799-send-backward.svg` |
| I0800 | Drawing layers | `I0800-drawing-layers.svg` |

### i33-color-appearance Color and appearance

Folder `expansion-2000/icons/i33-color-appearance/`

| ID | Title | File |
| --- | --- | --- |
| I0801 | Color palette | `I0801-color-palette.svg` |
| I0802 | Light appearance | `I0802-light-appearance.svg` |
| I0803 | Dark appearance | `I0803-dark-appearance.svg` |
| I0804 | System appearance | `I0804-system-appearance.svg` |
| I0805 | Raise brightness | `I0805-raise-brightness.svg` |
| I0806 | Lower brightness | `I0806-lower-brightness.svg` |
| I0807 | Contrast disc | `I0807-contrast-disc.svg` |
| I0808 | Compare light and dark | `I0808-compare-light-and-dark.svg` |
| I0809 | Invert colors | `I0809-invert-colors.svg` |
| I0810 | Warm palette | `I0810-warm-palette.svg` |
| I0811 | Cool palette | `I0811-cool-palette.svg` |
| I0812 | Hue wheel | `I0812-hue-wheel.svg` |
| I0813 | Color saturation | `I0813-color-saturation.svg` |
| I0814 | Color opacity | `I0814-color-opacity.svg` |
| I0815 | Transparent ground | `I0815-transparent-ground.svg` |
| I0816 | Tonal gradient | `I0816-tonal-gradient.svg` |
| I0817 | Color swatches | `I0817-color-swatches.svg` |
| I0818 | Sample a color | `I0818-sample-a-color.svg` |
| I0819 | Edit appearance | `I0819-edit-appearance.svg` |
| I0820 | Rounded corners | `I0820-rounded-corners.svg` |
| I0821 | Square corners | `I0821-square-corners.svg` |
| I0822 | Surface shadow | `I0822-surface-shadow.svg` |
| I0823 | Paper texture | `I0823-paper-texture.svg` |
| I0824 | Plain paper surface | `I0824-plain-paper-surface.svg` |
| I0825 | Ruled paper surface | `I0825-ruled-paper-surface.svg` |

### i34-feedback-progress Feedback and progress

Folder `expansion-2000/icons/i34-feedback-progress/`

| ID | Title | File |
| --- | --- | --- |
| I0826 | Information status | `I0826-information-status.svg` |
| I0827 | Warning status | `I0827-warning-status.svg` |
| I0828 | Error status | `I0828-error-status.svg` |
| I0829 | Success status | `I0829-success-status.svg` |
| I0830 | Pending status | `I0830-pending-status.svg` |
| I0831 | Loading status | `I0831-loading-status.svg` |
| I0832 | Partial completion | `I0832-partial-completion.svg` |
| I0833 | Completed progress | `I0833-completed-progress.svg` |
| I0834 | Step progress | `I0834-step-progress.svg` |
| I0835 | Bar progress | `I0835-bar-progress.svg` |
| I0836 | Milestone reached | `I0836-milestone-reached.svg` |
| I0837 | Retry this item | `I0837-retry-this-item.svg` |
| I0838 | Help status | `I0838-help-status.svg` |
| I0839 | New notice | `I0839-new-notice.svg` |
| I0840 | Notice group | `I0840-notice-group.svg` |
| I0841 | Toast message | `I0841-toast-message.svg` |
| I0842 | Context hint | `I0842-context-hint.svg` |
| I0843 | Several errors | `I0843-several-errors.svg` |
| I0844 | Empty result tray | `I0844-empty-result-tray.svg` |
| I0845 | Unavailable item | `I0845-unavailable-item.svg` |
| I0846 | Locked status | `I0846-locked-status.svg` |
| I0847 | Unlocked status | `I0847-unlocked-status.svg` |
| I0848 | Offline status | `I0848-offline-status.svg` |
| I0849 | Online status | `I0849-online-status.svg` |
| I0850 | Reconciled status | `I0850-reconciled-status.svg` |

### i35-accessibility-input Accessibility and input

Folder `expansion-2000/icons/i35-accessibility-input/`

| ID | Title | File |
| --- | --- | --- |
| I0851 | Accessibility options | `I0851-accessibility-options.svg` |
| I0852 | Visible content | `I0852-visible-content.svg` |
| I0853 | Hidden content | `I0853-hidden-content.svg` |
| I0854 | Hearing support | `I0854-hearing-support.svg` |
| I0855 | Closed captions | `I0855-closed-captions.svg` |
| I0856 | Keyboard input | `I0856-keyboard-input.svg` |
| I0857 | Keyboard focus | `I0857-keyboard-focus.svg` |
| I0858 | Tab key | `I0858-tab-key.svg` |
| I0859 | Return key | `I0859-return-key.svg` |
| I0860 | Space key | `I0860-space-key.svg` |
| I0861 | Mouse input | `I0861-mouse-input.svg` |
| I0862 | Trackpad input | `I0862-trackpad-input.svg` |
| I0863 | Touch input | `I0863-touch-input.svg` |
| I0864 | Stylus hover | `I0864-stylus-hover.svg` |
| I0865 | Focus outline | `I0865-focus-outline.svg` |
| I0866 | High-contrast text | `I0866-high-contrast-text.svg` |
| I0867 | Large print | `I0867-large-print.svg` |
| I0868 | Reduce motion | `I0868-reduce-motion.svg` |
| I0869 | Sound on | `I0869-sound-on.svg` |
| I0870 | Quiet sound | `I0870-quiet-sound.svg` |
| I0871 | Sound muted | `I0871-sound-muted.svg` |
| I0872 | Headphone listening | `I0872-headphone-listening.svg` |
| I0873 | Audio balance | `I0873-audio-balance.svg` |
| I0874 | Mono audio | `I0874-mono-audio.svg` |
| I0875 | Hide keyboard | `I0875-hide-keyboard.svg` |

### i36-search-filter-sort Search, filter and sort

Folder `expansion-2000/icons/i36-search-filter-sort/`

| ID | Title | File |
| --- | --- | --- |
| I0876 | Search | `I0876-search.svg` |
| I0877 | Zoom in | `I0877-zoom-in.svg` |
| I0878 | Zoom out | `I0878-zoom-out.svg` |
| I0879 | Search history | `I0879-search-history.svg` |
| I0880 | Search within | `I0880-search-within.svg` |
| I0881 | Next search match | `I0881-next-search-match.svg` |
| I0882 | Previous search match | `I0882-previous-search-match.svg` |
| I0883 | Filter results | `I0883-filter-results.svg` |
| I0884 | Add filter | `I0884-add-filter.svg` |
| I0885 | Remove filter | `I0885-remove-filter.svg` |
| I0886 | Applied filter | `I0886-applied-filter.svg` |
| I0887 | Clear filters | `I0887-clear-filters.svg` |
| I0888 | Sort ascending | `I0888-sort-ascending.svg` |
| I0889 | Sort descending | `I0889-sort-descending.svg` |
| I0890 | Sort alphabetically | `I0890-sort-alphabetically.svg` |
| I0891 | Sort by time | `I0891-sort-by-time.svg` |
| I0892 | Sort by size | `I0892-sort-by-size.svg` |
| I0893 | Exact phrase | `I0893-exact-phrase.svg` |
| I0894 | Match case | `I0894-match-case.svg` |
| I0895 | Whole word | `I0895-whole-word.svg` |
| I0896 | Include term | `I0896-include-term.svg` |
| I0897 | Exclude term | `I0897-exclude-term.svg` |
| I0898 | Recent query | `I0898-recent-query.svg` |
| I0899 | Saved query | `I0899-saved-query.svg` |
| I0900 | Reset search | `I0900-reset-search.svg` |

### i37-charts-measures Charts and measures

Folder `expansion-2000/icons/i37-charts-measures/`

| ID | Title | File |
| --- | --- | --- |
| I0901 | Line chart | `I0901-line-chart.svg` |
| I0902 | Area chart | `I0902-area-chart.svg` |
| I0903 | Bar chart | `I0903-bar-chart.svg` |
| I0904 | Stacked bars | `I0904-stacked-bars.svg` |
| I0905 | Grouped bars | `I0905-grouped-bars.svg` |
| I0906 | Pie chart | `I0906-pie-chart.svg` |
| I0907 | Donut chart | `I0907-donut-chart.svg` |
| I0908 | Scatter plot | `I0908-scatter-plot.svg` |
| I0909 | Histogram | `I0909-histogram.svg` |
| I0910 | Box plot | `I0910-box-plot.svg` |
| I0911 | Heat map | `I0911-heat-map.svg` |
| I0912 | Radar chart | `I0912-radar-chart.svg` |
| I0913 | Rising trend | `I0913-rising-trend.svg` |
| I0914 | Falling trend | `I0914-falling-trend.svg` |
| I0915 | Stable trend | `I0915-stable-trend.svg` |
| I0916 | Chart axes | `I0916-chart-axes.svg` |
| I0917 | Target threshold | `I0917-target-threshold.svg` |
| I0918 | Maximum range | `I0918-maximum-range.svg` |
| I0919 | Median marker | `I0919-median-marker.svg` |
| I0920 | Confidence band | `I0920-confidence-band.svg` |
| I0921 | Measure distance | `I0921-measure-distance.svg` |
| I0922 | Percentage | `I0922-percentage.svg` |
| I0923 | Ratio balance | `I0923-ratio-balance.svg` |
| I0924 | Compare bars | `I0924-compare-bars.svg` |
| I0925 | Distribution curve | `I0925-distribution-curve.svg` |

### i38-content-containers Content containers

Folder `expansion-2000/icons/i38-content-containers/`

| ID | Title | File |
| --- | --- | --- |
| I0926 | Closed folder | `I0926-closed-folder.svg` |
| I0927 | Open folder | `I0927-open-folder.svg` |
| I0928 | New folder | `I0928-new-folder.svg` |
| I0929 | Ready folder | `I0929-ready-folder.svg` |
| I0930 | Collection stack | `I0930-collection-stack.svg` |
| I0931 | Notebook | `I0931-notebook.svg` |
| I0932 | Bound book | `I0932-bound-book.svg` |
| I0933 | Text document | `I0933-text-document.svg` |
| I0934 | Blank sheet | `I0934-blank-sheet.svg` |
| I0935 | Note card | `I0935-note-card.svg` |
| I0936 | Image frame | `I0936-image-frame.svg` |
| I0937 | Audio file | `I0937-audio-file.svg` |
| I0938 | Video file | `I0938-video-file.svg` |
| I0939 | Link card | `I0939-link-card.svg` |
| I0940 | Attachment clip | `I0940-attachment-clip.svg` |
| I0941 | Storage archive | `I0941-storage-archive.svg` |
| I0942 | Inbox tray | `I0942-inbox-tray.svg` |
| I0943 | Outbox tray | `I0943-outbox-tray.svg` |
| I0944 | Table file | `I0944-table-file.svg` |
| I0945 | Code file | `I0945-code-file.svg` |
| I0946 | Formula file | `I0946-formula-file.svg` |
| I0947 | Calendar entry | `I0947-calendar-entry.svg` |
| I0948 | Checklist page | `I0948-checklist-page.svg` |
| I0949 | Content tag | `I0949-content-tag.svg` |
| I0950 | Wrapped package | `I0950-wrapped-package.svg` |

### i39-overlays-controls Overlays and controls

Folder `expansion-2000/icons/i39-overlays-controls/`

| ID | Title | File |
| --- | --- | --- |
| I0951 | Action menu | `I0951-action-menu.svg` |
| I0952 | Context menu | `I0952-context-menu.svg` |
| I0953 | Tabbed surface | `I0953-tabbed-surface.svg` |
| I0954 | Accordion rows | `I0954-accordion-rows.svg` |
| I0955 | Tooltip bubble | `I0955-tooltip-bubble.svg` |
| I0956 | Dialog window | `I0956-dialog-window.svg` |
| I0957 | Modal focus | `I0957-modal-focus.svg` |
| I0958 | Bottom sheet | `I0958-bottom-sheet.svg` |
| I0959 | Side drawer | `I0959-side-drawer.svg` |
| I0960 | Value slider | `I0960-value-slider.svg` |
| I0961 | Toggle off | `I0961-toggle-off.svg` |
| I0962 | Toggle on | `I0962-toggle-on.svg` |
| I0963 | Number stepper | `I0963-number-stepper.svg` |
| I0964 | Segmented control | `I0964-segmented-control.svg` |
| I0965 | Dropdown choice | `I0965-dropdown-choice.svg` |
| I0966 | Radio row | `I0966-radio-row.svg` |
| I0967 | Checkbox row | `I0967-checkbox-row.svg` |
| I0968 | Tool strip | `I0968-tool-strip.svg` |
| I0969 | Command palette | `I0969-command-palette.svg` |
| I0970 | Scrollable panel | `I0970-scrollable-panel.svg` |
| I0971 | Move window | `I0971-move-window.svg` |
| I0972 | Drag separator | `I0972-drag-separator.svg` |
| I0973 | Skeleton placeholder | `I0973-skeleton-placeholder.svg` |
| I0974 | Pop-out panel | `I0974-pop-out-panel.svg` |
| I0975 | Dismiss overlay | `I0975-dismiss-overlay.svg` |

### i40-gestures-interaction Gestures and interaction

Folder `expansion-2000/icons/i40-gestures-interaction/`

| ID | Title | File |
| --- | --- | --- |
| I0976 | Tap | `I0976-tap.svg` |
| I0977 | Double tap | `I0977-double-tap.svg` |
| I0978 | Long press | `I0978-long-press.svg` |
| I0979 | Swipe left | `I0979-swipe-left.svg` |
| I0980 | Swipe right | `I0980-swipe-right.svg` |
| I0981 | Swipe up | `I0981-swipe-up.svg` |
| I0982 | Swipe down | `I0982-swipe-down.svg` |
| I0983 | Drag object | `I0983-drag-object.svg` |
| I0984 | Drop object | `I0984-drop-object.svg` |
| I0985 | Two-finger tap | `I0985-two-finger-tap.svg` |
| I0986 | Pinch inward | `I0986-pinch-inward.svg` |
| I0987 | Pinch outward | `I0987-pinch-outward.svg` |
| I0988 | Rotate clockwise | `I0988-rotate-clockwise.svg` |
| I0989 | Rotate counterclockwise | `I0989-rotate-counterclockwise.svg` |
| I0990 | Pan canvas | `I0990-pan-canvas.svg` |
| I0991 | Scroll vertically | `I0991-scroll-vertically.svg` |
| I0992 | Scroll horizontally | `I0992-scroll-horizontally.svg` |
| I0993 | Grab object | `I0993-grab-object.svg` |
| I0994 | Release object | `I0994-release-object.svg` |
| I0995 | Keyboard shortcut | `I0995-keyboard-shortcut.svg` |
| I0996 | Press return | `I0996-press-return.svg` |
| I0997 | Escape key | `I0997-escape-key.svg` |
| I0998 | Focus next | `I0998-focus-next.svg` |
| I0999 | Focus previous | `I0999-focus-previous.svg` |
| I1000 | Gesture help | `I1000-gesture-help.svg` |

## v9.4 SVG assets

v9.4's own editable artwork, used by its frames (illustrations, grounds, marks).

| File |
| --- |
| `v9.4/assets/inherited-v9.2/almanac-leaf.svg` |
| `v9.4/assets/inherited-v9.2/annulus-grid.svg` |
| `v9.4/assets/inherited-v9.2/archive-box.svg` |
| `v9.4/assets/inherited-v9.2/balance-scale.svg` |
| `v9.4/assets/inherited-v9.2/balance-tray.svg` |
| `v9.4/assets/inherited-v9.2/bezier-construction.svg` |
| `v9.4/assets/inherited-v9.2/bookmark-ribbon.svg` |
| `v9.4/assets/inherited-v9.2/breath-ripple.svg` |
| `v9.4/assets/inherited-v9.2/budget-envelope.svg` |
| `v9.4/assets/inherited-v9.2/calendar-dial.svg` |
| `v9.4/assets/inherited-v9.2/cantor-intervals.svg` |
| `v9.4/assets/inherited-v9.2/coin-roll.svg` |
| `v9.4/assets/inherited-v9.2/connection-joint.svg` |
| `v9.4/assets/inherited-v9.2/correspondence.svg` |
| `v9.4/assets/inherited-v9.2/cube-net.svg` |
| `v9.4/assets/inherited-v9.2/day-horizon.svg` |
| `v9.4/assets/inherited-v9.2/desk-arrival.svg` |
| `v9.4/assets/inherited-v9.2/device-handoff.svg` |
| `v9.4/assets/inherited-v9.2/eigen-directions.svg` |
| `v9.4/assets/inherited-v9.2/field-notebook.svg` |
| `v9.4/assets/inherited-v9.2/file-tabs.svg` |
| `v9.4/assets/inherited-v9.2/focus-glass.svg` |
| `v9.4/assets/inherited-v9.2/folded-atlas.svg` |
| `v9.4/assets/inherited-v9.2/forecast-vane.svg` |
| `v9.4/assets/inherited-v9.2/garden-reeds.svg` |
| `v9.4/assets/inherited-v9.2/goal-cairn.svg` |
| `v9.4/assets/inherited-v9.2/goal-waypoints.svg` |
| `v9.4/assets/inherited-v9.2/habit-loom.svg` |
| `v9.4/assets/inherited-v9.2/habit-rings.svg` |
| `v9.4/assets/inherited-v9.2/index-fan.svg` |
| `v9.4/assets/inherited-v9.2/investment-seed.svg` |
| `v9.4/assets/inherited-v9.2/ledger-book.svg` |
| `v9.4/assets/inherited-v9.2/linked-rings.svg` |
| `v9.4/assets/inherited-v9.2/listening-shell.svg` |
| `v9.4/assets/inherited-v9.2/margin-thread.svg` |
| `v9.4/assets/inherited-v9.2/market-basket.svg` |
| `v9.4/assets/inherited-v9.2/mobius-band.svg` |
| `v9.4/assets/inherited-v9.2/nested-levels.svg` |
| `v9.4/assets/inherited-v9.2/night-window.svg` |
| `v9.4/assets/inherited-v9.2/notebook-sprig.svg` |
| `v9.4/assets/inherited-v9.2/open-cover.svg` |
| `v9.4/assets/inherited-v9.2/open-folio.svg` |
| `v9.4/assets/inherited-v9.2/ordinary-object.svg` |
| `v9.4/assets/inherited-v9.2/pace-terraces.svg` |
| `v9.4/assets/inherited-v9.2/pantry-jar.svg` |
| `v9.4/assets/inherited-v9.2/paper-stack.svg` |
| `v9.4/assets/inherited-v9.2/pencil-study.svg` |
| `v9.4/assets/inherited-v9.2/planar-dual.svg` |
| `v9.4/assets/inherited-v9.2/quiet-moon.svg` |
| `v9.4/assets/inherited-v9.2/receipt-slip.svg` |
| `v9.4/assets/inherited-v9.2/reflection-leaf.svg` |
| `v9.4/assets/inherited-v9.2/saddle-grid.svg` |
| `v9.4/assets/inherited-v9.2/seminar-lamp.svg` |
| `v9.4/assets/inherited-v9.2/sewn-signature.svg` |
| `v9.4/assets/inherited-v9.2/simplicial-disk.svg` |
| `v9.4/assets/inherited-v9.2/slipcase-shelf.svg` |
| `v9.4/assets/inherited-v9.2/sound-field.svg` |
| `v9.4/assets/inherited-v9.2/specimen-lens.svg` |
| `v9.4/assets/inherited-v9.2/sphere-atlas.svg` |
| `v9.4/assets/inherited-v9.2/still-water.svg` |
| `v9.4/assets/inherited-v9.2/task-threshold.svg` |
| `v9.4/assets/inherited-v9.2/telescope.svg` |
| `v9.4/assets/inherited-v9.2/tetrahedral-edges.svg` |
| `v9.4/assets/inherited-v9.2/torus-net.svg` |
| `v9.4/assets/inherited-v9.2/trefoil-crossing.svg` |
| `v9.4/assets/inherited-v9.2/walking-path.svg` |
| `v9.4/assets/inherited-v9.2/winding-contour.svg` |
| `v9.4/assets/v9.3/browser/field-notebook.svg` |
| `v9.4/assets/v9.3/browser/private-observatory.svg` |
| `v9.4/assets/v9.3/forms/block.svg` |
| `v9.4/assets/v9.3/forms/capacity.svg` |
| `v9.4/assets/v9.3/forms/card.svg` |
| `v9.4/assets/v9.3/forms/exam.svg` |
| `v9.4/assets/v9.3/forms/lock.svg` |
| `v9.4/assets/v9.3/forms/memory.svg` |
| `v9.4/assets/v9.3/forms/money.svg` |
| `v9.4/assets/v9.3/forms/path.svg` |
| `v9.4/assets/v9.3/forms/plan.svg` |
| `v9.4/assets/v9.3/forms/quick.svg` |
| `v9.4/assets/v9.3/forms/reading.svg` |
| `v9.4/assets/v9.3/forms/settings.svg` |
| `v9.4/assets/v9.3/forms/source.svg` |
| `v9.4/assets/v9.3/forms/spend.svg` |
| `v9.4/assets/v9.3/forms/subject.svg` |
| `v9.4/assets/v9.3/forms/supply.svg` |
| `v9.4/assets/v9.3/forms/task.svg` |
| `v9.4/assets/v9.3/forms/thought.svg` |
| `v9.4/assets/v9.3/forms/voice.svg` |
| `v9.4/assets/v9.3/money-goals/account-folio.svg` |
| `v9.4/assets/v9.3/money-goals/budget-envelope.svg` |
| `v9.4/assets/v9.3/money-goals/holding-certificate.svg` |
| `v9.4/assets/v9.3/money-goals/order-ticket.svg` |
| `v9.4/assets/v9.3/money-goals/practice-book.svg` |
| `v9.4/assets/v9.3/money-goals/practice-flower.svg` |
| `v9.4/assets/v9.3/money-goals/practice-seed.svg` |
| `v9.4/assets/v9.3/money-goals/practice-stem.svg` |
| `v9.4/assets/v9.3/money-goals/return-path.svg` |
| `v9.4/assets/v9.3/money-goals/stock-bin.svg` |
| `v9.4/assets/v9.3/money-goals/three-stems.svg` |
| `v9.4/assets/v9.3/money-goals/transaction-slip.svg` |
| `v9.4/assets/v9.3/shell/calendar.svg` |
| `v9.4/assets/v9.3/shell/terrace.svg` |

## v11 reference

The artwork subset and the calendar v10 copy on `assets-v11` are not repeated here: `artwork/` and `calendar-v10/` above hold the complete sets.

| File | What it is |
| --- | --- |
| `v11/plan/lemma-v11-plan.md` | The v11 plan: header and logo audit, the AppBar tiers, artwork rules and placement map, calendar picks, build tasks |
| `v11/plan/lemma-v11-result-summary.md` | The design chat's summary and its limits |
| `v11/plan/README.md` | Control's notes and decisions on v11 (flag `v11Look`, goldens, V11-10) |
| `v11/README.md` | The assets-v11 README |
| `v11/lemma-mark.svg` | The 28 px mark as a path |
| `v11/screens/00-audit.png` | v11 screen |
| `v11/screens/00-header-system.png` | v11 screen |
| `v11/screens/00-overview.png` | v11 screen |
| `v11/screens/01-today.png` | v11 screen |
| `v11/screens/02-today-first-use.png` | v11 screen |
| `v11/screens/03-study-review.png` | v11 screen |
| `v11/screens/04-tutor-checkpoint.png` | v11 screen |
| `v11/screens/05-money-overview.png` | v11 screen |
| `v11/screens/06-life-activity.png` | v11 screen |
| `v11/screens/07-inbox-empty.png` | v11 screen |
| `v11/screens/08-settings-appearance.png` | v11 screen |
| `v11/screens/c1-calendar-day.png` | v11 screen |
| `v11/screens/c2-calendar-week.png` | v11 screen |
| `v11/screens/c3-calendar-month.png` | v11 screen |
| `v11/screens/c4-calendar-agenda.png` | v11 screen |
| `v11/screens/c5-calendar-new-block-sheet.png` | v11 screen |
| `v11/specs/V11-01.md` | board spec |
| `v11/specs/V11-02.md` | board spec |
| `v11/specs/V11-03.md` | board spec |
| `v11/specs/V11-04a.md` | board spec |
| `v11/specs/V11-04b.md` | board spec |
| `v11/specs/V11-04c.md` | board spec |
| `v11/specs/V11-04d.md` | board spec |
| `v11/specs/V11-05.md` | board spec |
| `v11/specs/V11-06.md` | board spec |
| `v11/specs/V11-07.md` | board spec |
| `v11/specs/V11-08.md` | board spec |
| `v11/specs/V11-09.md` | board spec |

## Not included

- `source-v9.4/source/` from the v9.4 zip (the frozen v9.3 deck and the original v9 HTML, 45 MB) and `source-v10/input/` from the calendar zip (another v9.3 deck copy, 23.9 MB): build inputs only. Ask Control if one is needed.
- `lemma-icons-1000.zip` from the Drive folder: the same 1,000 icons and manifest as `expansion-2000/icons/` (checked file by file), so the zip is not copied; `icons/` is the guide to them.
- Nothing else was left out of the four packages.
