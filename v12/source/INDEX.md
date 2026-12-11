# Lemma v12 source: index

Branch `assets-v12`, folder `v12/source/`. Prepared by Control on 11 December 2026 for the v12 redesign: the v9.4 screens in v9.4's own organisation, the calendar v10 recommended route, the full artwork collection, and the v11 plan and screens for reference. Paths below are relative to `v12/source/`.

Sources, downloaded in full from the Owner's Drive links: `lemma-v9.4-complete-2026-12-10.zip` (100.5 MB), `lemma-artwork-1000.zip` (23.0 MB), `lemma-calendar-v10-complete-2026-12-10.zip` (51.9 MB). v11: lemma-control `assets-v11` (`v11/`) and `main` (`plan/v11/`, `specs/V11-*.md`). Sample data only: no real accounts or people.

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

| ID | Title | File |
| --- | --- | --- |
| L0001 | Sunlit drafting alcove | `artwork/artwork/01-study-workspace/L0001-sunlit-drafting-alcove.svg` |
| L0002 | The circulating atlas shelf | `artwork/artwork/01-study-workspace/L0002-the-circulating-atlas-shelf.svg` |
| L0003 | The opened commuter satchel | `artwork/artwork/01-study-workspace/L0003-the-opened-commuter-satchel.svg` |
| L0004 | Observatory after supper | `artwork/artwork/01-study-workspace/L0004-observatory-after-supper.svg` |
| L0005 | A working pad in blue | `artwork/artwork/01-study-workspace/L0005-a-working-pad-in-blue.svg` |
| L0006 | Three subjects on the bench | `artwork/artwork/01-study-workspace/L0006-three-subjects-on-the-bench.svg` |
| L0007 | The study week in miniature | `artwork/artwork/01-study-workspace/L0007-the-study-week-in-miniature.svg` |
| L0008 | Tea before the round | `artwork/artwork/01-study-workspace/L0008-tea-before-the-round.svg` |
| L0009 | The correspondence corner | `artwork/artwork/01-study-workspace/L0009-the-correspondence-corner.svg` |
| L0010 | A place for two readers | `artwork/artwork/01-study-workspace/L0010-a-place-for-two-readers.svg` |
| L0011 | A drawer for source material | `artwork/artwork/01-study-workspace/L0011-a-drawer-for-source-material.svg` |
| L0012 | The time log counter | `artwork/artwork/01-study-workspace/L0012-the-time-log-counter.svg` |
| L0013 | Pinned connections | `artwork/artwork/01-study-workspace/L0013-pinned-connections.svg` |
| L0014 | Return to the marked page | `artwork/artwork/01-study-workspace/L0014-return-to-the-marked-page.svg` |
| L0015 | A small press for ideas | `artwork/artwork/01-study-workspace/L0015-a-small-press-for-ideas.svg` |
| L0016 | The source finder | `artwork/artwork/01-study-workspace/L0016-the-source-finder.svg` |
| L0017 | Tools in their roll | `artwork/artwork/01-study-workspace/L0017-tools-in-their-roll.svg` |
| L0018 | Two plans in transmitted light | `artwork/artwork/01-study-workspace/L0018-two-plans-in-transmitted-light.svg` |
| L0019 | Supplies within reach | `artwork/artwork/01-study-workspace/L0019-supplies-within-reach.svg` |
| L0020 | The library trolley | `artwork/artwork/01-study-workspace/L0020-the-library-trolley.svg` |
| L0021 | The offline writing kit | `artwork/artwork/01-study-workspace/L0021-the-offline-writing-kit.svg` |
| L0022 | A subject taking root | `artwork/artwork/01-study-workspace/L0022-a-subject-taking-root.svg` |
| L0023 | The open checkpoint doorway | `artwork/artwork/01-study-workspace/L0023-the-open-checkpoint-doorway.svg` |
| L0024 | A record of the session | `artwork/artwork/01-study-workspace/L0024-a-record-of-the-session.svg` |
| L0025 | Ready for the next sitting | `artwork/artwork/01-study-workspace/L0025-ready-for-the-next-sitting.svg` |

### 02-learning-paths Learning paths

| ID | Title | File |
| --- | --- | --- |
| L0026 | The first switchback | `artwork/artwork/02-learning-paths/L0026-the-first-switchback.svg` |
| L0027 | Crossing at the reading stones | `artwork/artwork/02-learning-paths/L0027-crossing-at-the-reading-stones.svg` |
| L0028 | Bridge to the next checkpoint | `artwork/artwork/02-learning-paths/L0028-bridge-to-the-next-checkpoint.svg` |
| L0029 | A route among the shelves | `artwork/artwork/02-learning-paths/L0029-a-route-among-the-shelves.svg` |
| L0030 | The rolling checkpoint line | `artwork/artwork/02-learning-paths/L0030-the-rolling-checkpoint-line.svg` |
| L0031 | New directions at the fork | `artwork/artwork/02-learning-paths/L0031-new-directions-at-the-fork.svg` |
| L0032 | Sailing the source channel | `artwork/artwork/02-learning-paths/L0032-sailing-the-source-channel.svg` |
| L0033 | The proposed stair | `artwork/artwork/02-learning-paths/L0033-the-proposed-stair.svg` |
| L0034 | An atlas in folds | `artwork/artwork/02-learning-paths/L0034-an-atlas-in-folds.svg` |
| L0035 | Suspended lesson cabins | `artwork/artwork/02-learning-paths/L0035-suspended-lesson-cabins.svg` |
| L0036 | The marked cairns | `artwork/artwork/02-learning-paths/L0036-the-marked-cairns.svg` |
| L0037 | Threads across a path map | `artwork/artwork/02-learning-paths/L0037-threads-across-a-path-map.svg` |
| L0038 | Beacon for the final unit | `artwork/artwork/02-learning-paths/L0038-beacon-for-the-final-unit.svg` |
| L0039 | Paths pinned in cork | `artwork/artwork/02-learning-paths/L0039-paths-pinned-in-cork.svg` |
| L0040 | A plan carried forward | `artwork/artwork/02-learning-paths/L0040-a-plan-carried-forward.svg` |
| L0041 | A checkpoint behind the arch | `artwork/artwork/02-learning-paths/L0041-a-checkpoint-behind-the-arch.svg` |
| L0042 | Railway exchange | `artwork/artwork/02-learning-paths/L0042-railway-exchange.svg` |
| L0043 | The garden of prerequisites | `artwork/artwork/02-learning-paths/L0043-the-garden-of-prerequisites.svg` |
| L0044 | The chapter viaduct | `artwork/artwork/02-learning-paths/L0044-the-chapter-viaduct.svg` |
| L0045 | Paused at the wayside | `artwork/artwork/02-learning-paths/L0045-paused-at-the-wayside.svg` |
| L0046 | Source tributaries | `artwork/artwork/02-learning-paths/L0046-source-tributaries.svg` |
| L0047 | The checkpoint windmill | `artwork/artwork/02-learning-paths/L0047-the-checkpoint-windmill.svg` |
| L0048 | Sources on the horizon | `artwork/artwork/02-learning-paths/L0048-sources-on-the-horizon.svg` |
| L0049 | Three paths to one landing | `artwork/artwork/02-learning-paths/L0049-three-paths-to-one-landing.svg` |
| L0050 | A crest for the completed path | `artwork/artwork/02-learning-paths/L0050-a-crest-for-the-completed-path.svg` |

### 03-textbooks-reading Textbooks & reading

| ID | Title | File |
| --- | --- | --- |
| L0051 | The pressed fern spread | `artwork/artwork/03-textbooks-reading/L0051-the-pressed-fern-spread.svg` |
| L0052 | The gold-leaf binding | `artwork/artwork/03-textbooks-reading/L0052-the-gold-leaf-binding.svg` |
| L0053 | A cradle for the original | `artwork/artwork/03-textbooks-reading/L0053-a-cradle-for-the-original.svg` |
| L0054 | Counterclockwise in the margin | `artwork/artwork/03-textbooks-reading/L0054-counterclockwise-in-the-margin.svg` |
| L0055 | The compactness section | `artwork/artwork/03-textbooks-reading/L0055-the-compactness-section.svg` |
| L0056 | Chapters in a fan | `artwork/artwork/03-textbooks-reading/L0056-chapters-in-a-fan.svg` |
| L0057 | Material at the intake desk | `artwork/artwork/03-textbooks-reading/L0057-material-at-the-intake-desk.svg` |
| L0058 | A place for the first volume | `artwork/artwork/03-textbooks-reading/L0058-a-place-for-the-first-volume.svg` |
| L0059 | Preparing the reading material | `artwork/artwork/03-textbooks-reading/L0059-preparing-the-reading-material.svg` |
| L0060 | A page through the loupe | `artwork/artwork/03-textbooks-reading/L0060-a-page-through-the-loupe.svg` |
| L0061 | Reading in parallel | `artwork/artwork/03-textbooks-reading/L0061-reading-in-parallel.svg` |
| L0062 | A crash plan in sections | `artwork/artwork/03-textbooks-reading/L0062-a-crash-plan-in-sections.svg` |
| L0063 | A clear mark at the edge | `artwork/artwork/03-textbooks-reading/L0063-a-clear-mark-at-the-edge.svg` |
| L0064 | The preceding theorem | `artwork/artwork/03-textbooks-reading/L0064-the-preceding-theorem.svg` |
| L0065 | Counting a turn | `artwork/artwork/03-textbooks-reading/L0065-counting-a-turn.svg` |
| L0066 | An interval under cover | `artwork/artwork/03-textbooks-reading/L0066-an-interval-under-cover.svg` |
| L0067 | Finite choices in a folio | `artwork/artwork/03-textbooks-reading/L0067-finite-choices-in-a-folio.svg` |
| L0068 | The reader’s question | `artwork/artwork/03-textbooks-reading/L0068-the-reader-s-question.svg` |
| L0069 | An example comes into focus | `artwork/artwork/03-textbooks-reading/L0069-an-example-comes-into-focus.svg` |
| L0070 | The portable chapter library | `artwork/artwork/03-textbooks-reading/L0070-the-portable-chapter-library.svg` |
| L0071 | Between the two pages | `artwork/artwork/03-textbooks-reading/L0071-between-the-two-pages.svg` |
| L0072 | A source ready for editing | `artwork/artwork/03-textbooks-reading/L0072-a-source-ready-for-editing.svg` |
| L0073 | Checked and shelved | `artwork/artwork/03-textbooks-reading/L0073-checked-and-shelved.svg` |
| L0074 | The open-book lantern | `artwork/artwork/03-textbooks-reading/L0074-the-open-book-lantern.svg` |
| L0075 | The library map case | `artwork/artwork/03-textbooks-reading/L0075-the-library-map-case.svg` |

### 04-annotations-notes Annotations & notes

| ID | Title | File |
| --- | --- | --- |
| L0076 | A thread in the margin | `artwork/artwork/04-annotations-notes/L0076-a-thread-in-the-margin.svg` |
| L0077 | The pinboard notebook | `artwork/artwork/04-annotations-notes/L0077-the-pinboard-notebook.svg` |
| L0078 | Signals along the fore edge | `artwork/artwork/04-annotations-notes/L0078-signals-along-the-fore-edge.svg` |
| L0079 | Ink pulled across the proof | `artwork/artwork/04-annotations-notes/L0079-ink-pulled-across-the-proof.svg` |
| L0080 | The view through traced paper | `artwork/artwork/04-annotations-notes/L0080-the-view-through-traced-paper.svg` |
| L0081 | An overlay for the contour | `artwork/artwork/04-annotations-notes/L0081-an-overlay-for-the-contour.svg` |
| L0082 | The pressed-flower note | `artwork/artwork/04-annotations-notes/L0082-the-pressed-flower-note.svg` |
| L0083 | Paired proof impressions | `artwork/artwork/04-annotations-notes/L0083-paired-proof-impressions.svg` |
| L0084 | The rewritten line | `artwork/artwork/04-annotations-notes/L0084-the-rewritten-line.svg` |
| L0085 | The scratch pad at an angle | `artwork/artwork/04-annotations-notes/L0085-the-scratch-pad-at-an-angle.svg` |
| L0086 | The page saved twice | `artwork/artwork/04-annotations-notes/L0086-the-page-saved-twice.svg` |
| L0087 | A box for loose notes | `artwork/artwork/04-annotations-notes/L0087-a-box-for-loose-notes.svg` |
| L0088 | The inks of three subjects | `artwork/artwork/04-annotations-notes/L0088-the-inks-of-three-subjects.svg` |
| L0089 | The flagged comparison | `artwork/artwork/04-annotations-notes/L0089-the-flagged-comparison.svg` |
| L0090 | A clean edge for a thought | `artwork/artwork/04-annotations-notes/L0090-a-clean-edge-for-a-thought.svg` |
| L0091 | Notes on the light table | `artwork/artwork/04-annotations-notes/L0091-notes-on-the-light-table.svg` |
| L0092 | A letter to the next session | `artwork/artwork/04-annotations-notes/L0092-a-letter-to-the-next-session.svg` |
| L0093 | The moving window | `artwork/artwork/04-annotations-notes/L0093-the-moving-window.svg` |
| L0094 | A constellation of citations | `artwork/artwork/04-annotations-notes/L0094-a-constellation-of-citations.svg` |
| L0095 | The notebook of small fragments | `artwork/artwork/04-annotations-notes/L0095-the-notebook-of-small-fragments.svg` |
| L0096 | Kept under glass | `artwork/artwork/04-annotations-notes/L0096-kept-under-glass.svg` |
| L0097 | A new page in the binder | `artwork/artwork/04-annotations-notes/L0097-a-new-page-in-the-binder.svg` |
| L0098 | The ink listening station | `artwork/artwork/04-annotations-notes/L0098-the-ink-listening-station.svg` |
| L0099 | Bookmarks on a carousel | `artwork/artwork/04-annotations-notes/L0099-bookmarks-on-a-carousel.svg` |
| L0100 | The assembled margin notebook | `artwork/artwork/04-annotations-notes/L0100-the-assembled-margin-notebook.svg` |

### 05-flashcards-recall Flashcards & recall

| ID | Title | File |
| --- | --- | --- |
| L0101 | The carousel of cues | `artwork/artwork/05-flashcards-recall/L0101-the-carousel-of-cues.svg` |
| L0102 | The answer under the flap | `artwork/artwork/05-flashcards-recall/L0102-the-answer-under-the-flap.svg` |
| L0103 | An interval in brass | `artwork/artwork/05-flashcards-recall/L0103-an-interval-in-brass.svg` |
| L0104 | Sorting the review round | `artwork/artwork/05-flashcards-recall/L0104-sorting-the-review-round.svg` |
| L0105 | A ring of first questions | `artwork/artwork/05-flashcards-recall/L0105-a-ring-of-first-questions.svg` |
| L0106 | Cards in a field case | `artwork/artwork/05-flashcards-recall/L0106-cards-in-a-field-case.svg` |
| L0107 | The recall balance | `artwork/artwork/05-flashcards-recall/L0107-the-recall-balance.svg` |
| L0108 | Three impressions of a cue | `artwork/artwork/05-flashcards-recall/L0108-three-impressions-of-a-cue.svg` |
| L0109 | Prompt and scratch space | `artwork/artwork/05-flashcards-recall/L0109-prompt-and-scratch-space.svg` |
| L0110 | The four-color rating dial | `artwork/artwork/05-flashcards-recall/L0110-the-four-color-rating-dial.svg` |
| L0111 | The card catalog drum | `artwork/artwork/05-flashcards-recall/L0111-the-card-catalog-drum.svg` |
| L0112 | A cascade of memory | `artwork/artwork/05-flashcards-recall/L0112-a-cascade-of-memory.svg` |
| L0113 | Back through the flipbook | `artwork/artwork/05-flashcards-recall/L0113-back-through-the-flipbook.svg` |
| L0114 | A deck behind glass | `artwork/artwork/05-flashcards-recall/L0114-a-deck-behind-glass.svg` |
| L0115 | Five rings of related ideas | `artwork/artwork/05-flashcards-recall/L0115-five-rings-of-related-ideas.svg` |
| L0116 | The small round counter | `artwork/artwork/05-flashcards-recall/L0116-the-small-round-counter.svg` |
| L0117 | Spaced around the clock | `artwork/artwork/05-flashcards-recall/L0117-spaced-around-the-clock.svg` |
| L0118 | A fresh prompt at the threshold | `artwork/artwork/05-flashcards-recall/L0118-a-fresh-prompt-at-the-threshold.svg` |
| L0119 | The self-check mirror | `artwork/artwork/05-flashcards-recall/L0119-the-self-check-mirror.svg` |
| L0120 | The repeating brass cylinder | `artwork/artwork/05-flashcards-recall/L0120-the-repeating-brass-cylinder.svg` |
| L0121 | A box for tomorrow’s cards | `artwork/artwork/05-flashcards-recall/L0121-a-box-for-tomorrow-s-cards.svg` |
| L0122 | Sifting the familiar | `artwork/artwork/05-flashcards-recall/L0122-sifting-the-familiar.svg` |
| L0123 | Ten more by the bell | `artwork/artwork/05-flashcards-recall/L0123-ten-more-by-the-bell.svg` |
| L0124 | The last card is turned | `artwork/artwork/05-flashcards-recall/L0124-the-last-card-is-turned.svg` |
| L0125 | Review return shelf | `artwork/artwork/05-flashcards-recall/L0125-review-return-shelf.svg` |

### 06-practice-problems Practice problems

| ID | Title | File |
| --- | --- | --- |
| L0126 | The triangular dissection | `artwork/artwork/06-practice-problems/L0126-the-triangular-dissection.svg` |
| L0127 | A problem on the pegboard | `artwork/artwork/06-practice-problems/L0127-a-problem-on-the-pegboard.svg` |
| L0128 | The projection bench | `artwork/artwork/06-practice-problems/L0128-the-projection-bench.svg` |
| L0129 | The measured fold | `artwork/artwork/06-practice-problems/L0129-the-measured-fold.svg` |
| L0130 | The move before the proof | `artwork/artwork/06-practice-problems/L0130-the-move-before-the-proof.svg` |
| L0131 | One column at a time | `artwork/artwork/06-practice-problems/L0131-one-column-at-a-time.svg` |
| L0132 | The prism experiment | `artwork/artwork/06-practice-problems/L0132-the-prism-experiment.svg` |
| L0133 | Working from the base | `artwork/artwork/06-practice-problems/L0133-working-from-the-base.svg` |
| L0134 | The balance of two sides | `artwork/artwork/06-practice-problems/L0134-the-balance-of-two-sides.svg` |
| L0135 | A chalkboard for counterexamples | `artwork/artwork/06-practice-problems/L0135-a-chalkboard-for-counterexamples.svg` |
| L0136 | Before the final piece | `artwork/artwork/06-practice-problems/L0136-before-the-final-piece.svg` |
| L0137 | The mirrored construction | `artwork/artwork/06-practice-problems/L0137-the-mirrored-construction.svg` |
| L0138 | A little machine for steps | `artwork/artwork/06-practice-problems/L0138-a-little-machine-for-steps.svg` |
| L0139 | Marbles and the order of moves | `artwork/artwork/06-practice-problems/L0139-marbles-and-the-order-of-moves.svg` |
| L0140 | An eye for the pattern | `artwork/artwork/06-practice-problems/L0140-an-eye-for-the-pattern.svg` |
| L0141 | The sliding scale | `artwork/artwork/06-practice-problems/L0141-the-sliding-scale.svg` |
| L0142 | The receding pendulum | `artwork/artwork/06-practice-problems/L0142-the-receding-pendulum.svg` |
| L0143 | A problem in perspective | `artwork/artwork/06-practice-problems/L0143-a-problem-in-perspective.svg` |
| L0144 | The practice lab microscope | `artwork/artwork/06-practice-problems/L0144-the-practice-lab-microscope.svg` |
| L0145 | Three ways through the exercise | `artwork/artwork/06-practice-problems/L0145-three-ways-through-the-exercise.svg` |
| L0146 | Rebuild the colored square | `artwork/artwork/06-practice-problems/L0146-rebuild-the-colored-square.svg` |
| L0147 | The trial on graph paper | `artwork/artwork/06-practice-problems/L0147-the-trial-on-graph-paper.svg` |
| L0148 | From a hint to a clean proof | `artwork/artwork/06-practice-problems/L0148-from-a-hint-to-a-clean-proof.svg` |
| L0149 | The measure of a solution | `artwork/artwork/06-practice-problems/L0149-the-measure-of-a-solution.svg` |
| L0150 | A fresh board for tomorrow | `artwork/artwork/06-practice-problems/L0150-a-fresh-board-for-tomorrow.svg` |

### 07-tutors-explanations Tutors & explanations

| ID | Title | File |
| --- | --- | --- |
| L0151 | A tutor at the easel | `artwork/artwork/07-tutors-explanations/L0151-a-tutor-at-the-easel.svg` |
| L0152 | The listening corner | `artwork/artwork/07-tutors-explanations/L0152-the-listening-corner.svg` |
| L0153 | The speaking tubes | `artwork/artwork/07-tutors-explanations/L0153-the-speaking-tubes.svg` |
| L0154 | An example on the lectern | `artwork/artwork/07-tutors-explanations/L0154-an-example-on-the-lectern.svg` |
| L0155 | The finite-cover conversation | `artwork/artwork/07-tutors-explanations/L0155-the-finite-cover-conversation.svg` |
| L0156 | From audio to a written line | `artwork/artwork/07-tutors-explanations/L0156-from-audio-to-a-written-line.svg` |
| L0157 | The first hint opens | `artwork/artwork/07-tutors-explanations/L0157-the-first-hint-opens.svg` |
| L0158 | Show the step slowly | `artwork/artwork/07-tutors-explanations/L0158-show-the-step-slowly.svg` |
| L0159 | Two voices in the room | `artwork/artwork/07-tutors-explanations/L0159-two-voices-in-the-room.svg` |
| L0160 | A chart and its source | `artwork/artwork/07-tutors-explanations/L0160-a-chart-and-its-source.svg` |
| L0161 | At the checkpoint table | `artwork/artwork/07-tutors-explanations/L0161-at-the-checkpoint-table.svg` |
| L0162 | Unpacking the proof | `artwork/artwork/07-tutors-explanations/L0162-unpacking-the-proof.svg` |
| L0163 | The tutor’s comparison mirror | `artwork/artwork/07-tutors-explanations/L0163-the-tutor-s-comparison-mirror.svg` |
| L0164 | The demonstration wheel | `artwork/artwork/07-tutors-explanations/L0164-the-demonstration-wheel.svg` |
| L0165 | A source read aloud | `artwork/artwork/07-tutors-explanations/L0165-a-source-read-aloud.svg` |
| L0166 | The counterexample cabinet | `artwork/artwork/07-tutors-explanations/L0166-the-counterexample-cabinet.svg` |
| L0167 | A question held open | `artwork/artwork/07-tutors-explanations/L0167-a-question-held-open.svg` |
| L0168 | The geometric explanation | `artwork/artwork/07-tutors-explanations/L0168-the-geometric-explanation.svg` |
| L0169 | One idea leads to the next | `artwork/artwork/07-tutors-explanations/L0169-one-idea-leads-to-the-next.svg` |
| L0170 | The drawing shared back | `artwork/artwork/07-tutors-explanations/L0170-the-drawing-shared-back.svg` |
| L0171 | A worked example on film | `artwork/artwork/07-tutors-explanations/L0171-a-worked-example-on-film.svg` |
| L0172 | The recap listening desk | `artwork/artwork/07-tutors-explanations/L0172-the-recap-listening-desk.svg` |
| L0173 | From a diagram to a reason | `artwork/artwork/07-tutors-explanations/L0173-from-a-diagram-to-a-reason.svg` |
| L0174 | The unaided attempt | `artwork/artwork/07-tutors-explanations/L0174-the-unaided-attempt.svg` |
| L0175 | A session tied together | `artwork/artwork/07-tutors-explanations/L0175-a-session-tied-together.svg` |

### 08-exams-checkpoints Exams & checkpoints

| ID | Title | File |
| --- | --- | --- |
| L0176 | The examination desk | `artwork/artwork/08-exams-checkpoints/L0176-the-examination-desk.svg` |
| L0177 | Counting down in sand | `artwork/artwork/08-exams-checkpoints/L0177-counting-down-in-sand.svg` |
| L0178 | The entry ticket | `artwork/artwork/08-exams-checkpoints/L0178-the-entry-ticket.svg` |
| L0179 | The preparation ledger | `artwork/artwork/08-exams-checkpoints/L0179-the-preparation-ledger.svg` |
| L0180 | Topics still on the table | `artwork/artwork/08-exams-checkpoints/L0180-topics-still-on-the-table.svg` |
| L0181 | Waiting at the exam arch | `artwork/artwork/08-exams-checkpoints/L0181-waiting-at-the-exam-arch.svg` |
| L0182 | The compactness checkpoint | `artwork/artwork/08-exams-checkpoints/L0182-the-compactness-checkpoint.svg` |
| L0183 | A timed proof attempt | `artwork/artwork/08-exams-checkpoints/L0183-a-timed-proof-attempt.svg` |
| L0184 | A map of the sitting | `artwork/artwork/08-exams-checkpoints/L0184-a-map-of-the-sitting.svg` |
| L0185 | The priority balance | `artwork/artwork/08-exams-checkpoints/L0185-the-priority-balance.svg` |
| L0186 | A shelf for examinable sources | `artwork/artwork/08-exams-checkpoints/L0186-a-shelf-for-examinable-sources.svg` |
| L0187 | The mock sitting kit | `artwork/artwork/08-exams-checkpoints/L0187-the-mock-sitting-kit.svg` |
| L0188 | Before the bell rings | `artwork/artwork/08-exams-checkpoints/L0188-before-the-bell-rings.svg` |
| L0189 | A checkpoint on the ridge | `artwork/artwork/08-exams-checkpoints/L0189-a-checkpoint-on-the-ridge.svg` |
| L0190 | At the recap podium | `artwork/artwork/08-exams-checkpoints/L0190-at-the-recap-podium.svg` |
| L0191 | A change of basis rehearsal | `artwork/artwork/08-exams-checkpoints/L0191-a-change-of-basis-rehearsal.svg` |
| L0192 | The last practice interval | `artwork/artwork/08-exams-checkpoints/L0192-the-last-practice-interval.svg` |
| L0193 | A proof without the notes | `artwork/artwork/08-exams-checkpoints/L0193-a-proof-without-the-notes.svg` |
| L0194 | The answer-sheet seal | `artwork/artwork/08-exams-checkpoints/L0194-the-answer-sheet-seal.svg` |
| L0195 | The four-part checkpoint | `artwork/artwork/08-exams-checkpoints/L0195-the-four-part-checkpoint.svg` |
| L0196 | What remains to revise | `artwork/artwork/08-exams-checkpoints/L0196-what-remains-to-revise.svg` |
| L0197 | The capstone model | `artwork/artwork/08-exams-checkpoints/L0197-the-capstone-model.svg` |
| L0198 | The sitting on record | `artwork/artwork/08-exams-checkpoints/L0198-the-sitting-on-record.svg` |
| L0199 | The closed examination folio | `artwork/artwork/08-exams-checkpoints/L0199-the-closed-examination-folio.svg` |
| L0200 | A checkpoint in bloom | `artwork/artwork/08-exams-checkpoints/L0200-a-checkpoint-in-bloom.svg` |

### 09-math-analysis Mathematical analysis

| ID | Title | File |
| --- | --- | --- |
| L0201 | Steps under a smooth curve | `artwork/artwork/09-math-analysis/L0201-steps-under-a-smooth-curve.svg` |
| L0202 | Nested glass intervals | `artwork/artwork/09-math-analysis/L0202-nested-glass-intervals.svg` |
| L0203 | Alternating into a band | `artwork/artwork/09-math-analysis/L0203-alternating-into-a-band.svg` |
| L0204 | Crossing the intermediate height | `artwork/artwork/09-math-analysis/L0204-crossing-the-intermediate-height.svg` |
| L0205 | The two extreme pins | `artwork/artwork/09-math-analysis/L0205-the-two-extreme-pins.svg` |
| L0206 | One width all along the wave | `artwork/artwork/09-math-analysis/L0206-one-width-all-along-the-wave.svg` |
| L0207 | Tails in a narrowing gauge | `artwork/artwork/09-math-analysis/L0207-tails-in-a-narrowing-gauge.svg` |
| L0208 | The shortest ribbon | `artwork/artwork/09-math-analysis/L0208-the-shortest-ribbon.svg` |
| L0209 | Choosing an even subsequence | `artwork/artwork/09-math-analysis/L0209-choosing-an-even-subsequence.svg` |
| L0210 | A stair that approaches a ceiling | `artwork/artwork/09-math-analysis/L0210-a-stair-that-approaches-a-ceiling.svg` |
| L0211 | Held between two envelopes | `artwork/artwork/09-math-analysis/L0211-held-between-two-envelopes.svg` |
| L0212 | Secants at the brass pin | `artwork/artwork/09-math-analysis/L0212-secants-at-the-brass-pin.svg` |
| L0213 | The fading exponential tail | `artwork/artwork/09-math-analysis/L0213-the-fading-exponential-tail.svg` |
| L0214 | A chord above the parabola | `artwork/artwork/09-math-analysis/L0214-a-chord-above-the-parabola.svg` |
| L0215 | The quilt of halves | `artwork/artwork/09-math-analysis/L0215-the-quilt-of-halves.svg` |
| L0216 | Three unit neighborhoods | `artwork/artwork/09-math-analysis/L0216-three-unit-neighborhoods.svg` |
| L0217 | Two slopes at one corner | `artwork/artwork/09-math-analysis/L0217-two-slopes-at-one-corner.svg` |
| L0218 | A boundary layer at one | `artwork/artwork/09-math-analysis/L0218-a-boundary-layer-at-one.svg` |
| L0219 | Two turns in the argument | `artwork/artwork/09-math-analysis/L0219-two-turns-in-the-argument.svg` |
| L0220 | Inside and outside the contour | `artwork/artwork/09-math-analysis/L0220-inside-and-outside-the-contour.svg` |
| L0221 | A rectangle opens into a sector | `artwork/artwork/09-math-analysis/L0221-a-rectangle-opens-into-a-sector.svg` |
| L0222 | The edge of the geometric series | `artwork/artwork/09-math-analysis/L0222-the-edge-of-the-geometric-series.svg` |
| L0223 | Three harmonic voices | `artwork/artwork/09-math-analysis/L0223-three-harmonic-voices.svg` |
| L0224 | A gradient across the levels | `artwork/artwork/09-math-analysis/L0224-a-gradient-across-the-levels.svg` |
| L0225 | Between lower and upper stairs | `artwork/artwork/09-math-analysis/L0225-between-lower-and-upper-stairs.svg` |

### 10-math-topology Topology

| ID | Title | File |
| --- | --- | --- |
| L0226 | One side of a ribbon | `artwork/artwork/10-math-topology/L0226-one-side-of-a-ribbon.svg` |
| L0227 | Two rings in a Hopf link | `artwork/artwork/10-math-topology/L0227-two-rings-in-a-hopf-link.svg` |
| L0228 | A sphere over its chart | `artwork/artwork/10-math-topology/L0228-a-sphere-over-its-chart.svg` |
| L0229 | Sewing the torus square | `artwork/artwork/10-math-topology/L0229-sewing-the-torus-square.svg` |
| L0230 | A triangulated disk | `artwork/artwork/10-math-topology/L0230-a-triangulated-disk.svg` |
| L0231 | Four intervals cover the ribbon | `artwork/artwork/10-math-topology/L0231-four-intervals-cover-the-ribbon.svg` |
| L0232 | Room between two neighborhoods | `artwork/artwork/10-math-topology/L0232-room-between-two-neighborhoods.svg` |
| L0233 | An open arc in a subspace | `artwork/artwork/10-math-topology/L0233-an-open-arc-in-a-subspace.svg` |
| L0234 | A rectangle from two intervals | `artwork/artwork/10-math-topology/L0234-a-rectangle-from-two-intervals.svg` |
| L0235 | Three connected constellations | `artwork/artwork/10-math-topology/L0235-three-connected-constellations.svg` |
| L0236 | Both open and closed | `artwork/artwork/10-math-topology/L0236-both-open-and-closed.svg` |
| L0237 | A neighborhood misses the diagonal | `artwork/artwork/10-math-topology/L0237-a-neighborhood-misses-the-diagonal.svg` |
| L0238 | A sheet becomes a cylinder | `artwork/artwork/10-math-topology/L0238-a-sheet-becomes-a-cylinder.svg` |
| L0239 | The two ends meet | `artwork/artwork/10-math-topology/L0239-the-two-ends-meet.svg` |
| L0240 | One point at infinity | `artwork/artwork/10-math-topology/L0240-one-point-at-infinity.svg` |
| L0241 | The annulus finds its middle | `artwork/artwork/10-math-topology/L0241-the-annulus-finds-its-middle.svg` |
| L0242 | Two loops share a point | `artwork/artwork/10-math-topology/L0242-two-loops-share-a-point.svg` |
| L0243 | Meridian and longitude | `artwork/artwork/10-math-topology/L0243-meridian-and-longitude.svg` |
| L0244 | A vertex along the same edge | `artwork/artwork/10-math-topology/L0244-a-vertex-along-the-same-edge.svg` |
| L0245 | Three crossings in enamel | `artwork/artwork/10-math-topology/L0245-three-crossings-in-enamel.svg` |
| L0246 | Four faces around a sphere | `artwork/artwork/10-math-topology/L0246-four-faces-around-a-sphere.svg` |
| L0247 | A loop and a missing center | `artwork/artwork/10-math-topology/L0247-a-loop-and-a-missing-center.svg` |
| L0248 | The antipodal correspondence | `artwork/artwork/10-math-topology/L0248-the-antipodal-correspondence.svg` |
| L0249 | Three boundary hems | `artwork/artwork/10-math-topology/L0249-three-boundary-hems.svg` |
| L0250 | The nerve of a circle cover | `artwork/artwork/10-math-topology/L0250-the-nerve-of-a-circle-cover.svg` |

### 11-math-linear-algebra Linear algebra

| ID | Title | File |
| --- | --- | --- |
| L0251 | The sliding lattice | `artwork/artwork/11-math-linear-algebra/L0251-the-sliding-lattice.svg` |
| L0252 | Foot of the perpendicular | `artwork/artwork/11-math-linear-algebra/L0252-foot-of-the-perpendicular.svg` |
| L0253 | A shadow on the tilted plane | `artwork/artwork/11-math-linear-algebra/L0253-a-shadow-on-the-tilted-plane.svg` |
| L0254 | Tied to an oblique basis | `artwork/artwork/11-math-linear-algebra/L0254-tied-to-an-oblique-basis.svg` |
| L0255 | One vector in two frames | `artwork/artwork/11-math-linear-algebra/L0255-one-vector-in-two-frames.svg` |
| L0256 | When a grid becomes a line | `artwork/artwork/11-math-linear-algebra/L0256-when-a-grid-becomes-a-line.svg` |
| L0257 | Colored fibers of a projection | `artwork/artwork/11-math-linear-algebra/L0257-colored-fibers-of-a-projection.svg` |
| L0258 | The plane of zero sums | `artwork/artwork/11-math-linear-algebra/L0258-the-plane-of-zero-sums.svg` |
| L0259 | Directions that stay their course | `artwork/artwork/11-math-linear-algebra/L0259-directions-that-stay-their-course.svg` |
| L0260 | The area multiplier | `artwork/artwork/11-math-linear-algebra/L0260-the-area-multiplier.svg` |
| L0261 | A reflection reverses the turn | `artwork/artwork/11-math-linear-algebra/L0261-a-reflection-reverses-the-turn.svg` |
| L0262 | A quarter turn about the pin | `artwork/artwork/11-math-linear-algebra/L0262-a-quarter-turn-about-the-pin.svg` |
| L0263 | A right angle from a skew pair | `artwork/artwork/11-math-linear-algebra/L0263-a-right-angle-from-a-skew-pair.svg` |
| L0264 | The singular-value lens | `artwork/artwork/11-math-linear-algebra/L0264-the-singular-value-lens.svg` |
| L0265 | Contours of a quadratic form | `artwork/artwork/11-math-linear-algebra/L0265-contours-of-a-quadratic-form.svg` |
| L0266 | A chain ends at zero | `artwork/artwork/11-math-linear-algebra/L0266-a-chain-ends-at-zero.svg` |
| L0267 | A tripod of independent vectors | `artwork/artwork/11-math-linear-algebra/L0267-a-tripod-of-independent-vectors.svg` |
| L0268 | The plane spanned by two arrows | `artwork/artwork/11-math-linear-algebra/L0268-the-plane-spanned-by-two-arrows.svg` |
| L0269 | Volume from three edges | `artwork/artwork/11-math-linear-algebra/L0269-volume-from-three-edges.svg` |
| L0270 | Order changes the outcome | `artwork/artwork/11-math-linear-algebra/L0270-order-changes-the-outcome.svg` |
| L0271 | Where the two planes meet | `artwork/artwork/11-math-linear-algebra/L0271-where-the-two-planes-meet.svg` |
| L0272 | A cube casts a hexagon | `artwork/artwork/11-math-linear-algebra/L0272-a-cube-casts-a-hexagon.svg` |
| L0273 | Counting a matrix action | `artwork/artwork/11-math-linear-algebra/L0273-counting-a-matrix-action.svg` |
| L0274 | Two pivots and two free columns | `artwork/artwork/11-math-linear-algebra/L0274-two-pivots-and-two-free-columns.svg` |
| L0275 | A basis cycles through three places | `artwork/artwork/11-math-linear-algebra/L0275-a-basis-cycles-through-three-places.svg` |

### 12-math-foundations Mathematical foundations

| ID | Title | File |
| --- | --- | --- |
| L0276 | The cabinet of nested sets | `artwork/artwork/12-math-foundations/L0276-the-cabinet-of-nested-sets.svg` |
| L0277 | Gathering a union | `artwork/artwork/12-math-foundations/L0277-gathering-a-union.svg` |
| L0278 | The common lens | `artwork/artwork/12-math-foundations/L0278-the-common-lens.svg` |
| L0279 | Exactly one membership | `artwork/artwork/12-math-foundations/L0279-exactly-one-membership.svg` |
| L0280 | Outside the selected set | `artwork/artwork/12-math-foundations/L0280-outside-the-selected-set.svg` |
| L0281 | Six products in a tray | `artwork/artwork/12-math-foundations/L0281-six-products-in-a-tray.svg` |
| L0282 | The eight subsets | `artwork/artwork/12-math-foundations/L0282-the-eight-subsets.svg` |
| L0283 | A perfect correspondence | `artwork/artwork/12-math-foundations/L0283-a-perfect-correspondence.svg` |
| L0284 | One seat left empty | `artwork/artwork/12-math-foundations/L0284-one-seat-left-empty.svg` |
| L0285 | Every bell has a cord | `artwork/artwork/12-math-foundations/L0285-every-bell-has-a-cord.svg` |
| L0286 | Residues in three drawers | `artwork/artwork/12-math-foundations/L0286-residues-in-three-drawers.svg` |
| L0287 | Diagonals through a grid | `artwork/artwork/12-math-foundations/L0287-diagonals-through-a-grid.svg` |
| L0288 | The induction staircase | `artwork/artwork/12-math-foundations/L0288-the-induction-staircase.svg` |
| L0289 | Euclid’s rectangle cabinet | `artwork/artwork/12-math-foundations/L0289-euclid-s-rectangle-cabinet.svg` |
| L0290 | The prime sieve | `artwork/artwork/12-math-foundations/L0290-the-prime-sieve.svg` |
| L0291 | A triangle of choices | `artwork/artwork/12-math-foundations/L0291-a-triangle-of-choices.svg` |
| L0292 | Eight leaves from three choices | `artwork/artwork/12-math-foundations/L0292-eight-leaves-from-three-choices.svg` |
| L0293 | Pins in the divisibility relation | `artwork/artwork/12-math-foundations/L0293-pins-in-the-divisibility-relation.svg` |
| L0294 | The single false implication | `artwork/artwork/12-math-foundations/L0294-the-single-false-implication.svg` |
| L0295 | Thirteen in four weights | `artwork/artwork/12-math-foundations/L0295-thirteen-in-four-weights.svg` |
| L0296 | A fraction between neighbors | `artwork/artwork/12-math-foundations/L0296-a-fraction-between-neighbors.svg` |
| L0297 | A witness for every row | `artwork/artwork/12-math-foundations/L0297-a-witness-for-every-row.svg` |
| L0298 | Seven bridges for eight places | `artwork/artwork/12-math-foundations/L0298-seven-bridges-for-eight-places.svg` |
| L0299 | The diagonal changes its color | `artwork/artwork/12-math-foundations/L0299-the-diagonal-changes-its-color.svg` |
| L0300 | Ten ways to pair five pegs | `artwork/artwork/12-math-foundations/L0300-ten-ways-to-pair-five-pegs.svg` |

### 13-today-daily-rhythm Today & daily rhythm

| ID | Title | File |
| --- | --- | --- |
| L0301 | The morning sundial | `artwork/artwork/13-today-daily-rhythm/L0301-the-morning-sundial.svg` |
| L0302 | Before the kettle sings | `artwork/artwork/13-today-daily-rhythm/L0302-before-the-kettle-sings.svg` |
| L0303 | Keys at the threshold | `artwork/artwork/13-today-daily-rhythm/L0303-keys-at-the-threshold.svg` |
| L0304 | The first tram out | `artwork/artwork/13-today-daily-rhythm/L0304-the-first-tram-out.svg` |
| L0305 | The south-facing casement | `artwork/artwork/13-today-daily-rhythm/L0305-the-south-facing-casement.svg` |
| L0306 | Lantern after study | `artwork/artwork/13-today-daily-rhythm/L0306-lantern-after-study.svg` |
| L0307 | Breakfast on the cloth | `artwork/artwork/13-today-daily-rhythm/L0307-breakfast-on-the-cloth.svg` |
| L0308 | Tomorrow tucked away | `artwork/artwork/13-today-daily-rhythm/L0308-tomorrow-tucked-away.svg` |
| L0309 | The last grain of daylight | `artwork/artwork/13-today-daily-rhythm/L0309-the-last-grain-of-daylight.svg` |
| L0310 | Morning at the landing | `artwork/artwork/13-today-daily-rhythm/L0310-morning-at-the-landing.svg` |
| L0311 | The midday carrier | `artwork/artwork/13-today-daily-rhythm/L0311-the-midday-carrier.svg` |
| L0312 | Home before the lights | `artwork/artwork/13-today-daily-rhythm/L0312-home-before-the-lights.svg` |
| L0313 | Pocket for intentions | `artwork/artwork/13-today-daily-rhythm/L0313-pocket-for-intentions.svg` |
| L0314 | A reply in the hall | `artwork/artwork/13-today-daily-rhythm/L0314-a-reply-in-the-hall.svg` |
| L0315 | The blue-hour reading pool | `artwork/artwork/13-today-daily-rhythm/L0315-the-blue-hour-reading-pool.svg` |
| L0316 | The twin bells ring | `artwork/artwork/13-today-daily-rhythm/L0316-the-twin-bells-ring.svg` |
| L0317 | Sunday in the margins | `artwork/artwork/13-today-daily-rhythm/L0317-sunday-in-the-margins.svg` |
| L0318 | Under the station arcade | `artwork/artwork/13-today-daily-rhythm/L0318-under-the-station-arcade.svg` |
| L0319 | The packed morning | `artwork/artwork/13-today-daily-rhythm/L0319-the-packed-morning.svg` |
| L0320 | First light through glass | `artwork/artwork/13-today-daily-rhythm/L0320-first-light-through-glass.svg` |
| L0321 | One small next step | `artwork/artwork/13-today-daily-rhythm/L0321-one-small-next-step.svg` |
| L0322 | Chronicle in motion | `artwork/artwork/13-today-daily-rhythm/L0322-chronicle-in-motion.svg` |
| L0323 | Second crossing at dusk | `artwork/artwork/13-today-daily-rhythm/L0323-second-crossing-at-dusk.svg` |
| L0324 | The waiting signal | `artwork/artwork/13-today-daily-rhythm/L0324-the-waiting-signal.svg` |
| L0325 | The day filed away | `artwork/artwork/13-today-daily-rhythm/L0325-the-day-filed-away.svg` |

### 14-calendar-planning Calendar & planning

| ID | Title | File |
| --- | --- | --- |
| L0326 | A week on the sill | `artwork/artwork/14-calendar-planning/L0326-a-week-on-the-sill.svg` |
| L0327 | The exposed minute train | `artwork/artwork/14-calendar-planning/L0327-the-exposed-minute-train.svg` |
| L0328 | Seven flags in a week | `artwork/artwork/14-calendar-planning/L0328-seven-flags-in-a-week.svg` |
| L0329 | The departure board | `artwork/artwork/14-calendar-planning/L0329-the-departure-board.svg` |
| L0330 | The perpetual date stand | `artwork/artwork/14-calendar-planning/L0330-the-perpetual-date-stand.svg` |
| L0331 | The full span unfolded | `artwork/artwork/14-calendar-planning/L0331-the-full-span-unfolded.svg` |
| L0332 | The tower at noon | `artwork/artwork/14-calendar-planning/L0332-the-tower-at-noon.svg` |
| L0333 | An orbit for each month | `artwork/artwork/14-calendar-planning/L0333-an-orbit-for-each-month.svg` |
| L0334 | Ticket for the next block | `artwork/artwork/14-calendar-planning/L0334-ticket-for-the-next-block.svg` |
| L0335 | Woven weekdays | `artwork/artwork/14-calendar-planning/L0335-woven-weekdays.svg` |
| L0336 | Measured by the drop | `artwork/artwork/14-calendar-planning/L0336-measured-by-the-drop.svg` |
| L0337 | Blocks across the fold | `artwork/artwork/14-calendar-planning/L0337-blocks-across-the-fold.svg` |
| L0338 | Minute hand at the station | `artwork/artwork/14-calendar-planning/L0338-minute-hand-at-the-station.svg` |
| L0339 | Pin the open afternoon | `artwork/artwork/14-calendar-planning/L0339-pin-the-open-afternoon.svg` |
| L0340 | Butterfly folds | `artwork/artwork/14-calendar-planning/L0340-butterfly-folds.svg` |
| L0341 | Space between appointments | `artwork/artwork/14-calendar-planning/L0341-space-between-appointments.svg` |
| L0342 | The selected day | `artwork/artwork/14-calendar-planning/L0342-the-selected-day.svg` |
| L0343 | Morning to evening | `artwork/artwork/14-calendar-planning/L0343-morning-to-evening.svg` |
| L0344 | A place for the seminar | `artwork/artwork/14-calendar-planning/L0344-a-place-for-the-seminar.svg` |
| L0345 | A spare quarter hour | `artwork/artwork/14-calendar-planning/L0345-a-spare-quarter-hour.svg` |
| L0346 | The week’s cross-station | `artwork/artwork/14-calendar-planning/L0346-the-week-s-cross-station.svg` |
| L0347 | Plans on the drafting bench | `artwork/artwork/14-calendar-planning/L0347-plans-on-the-drafting-bench.svg` |
| L0348 | The month turns over | `artwork/artwork/14-calendar-planning/L0348-the-month-turns-over.svg` |
| L0349 | River of appointments | `artwork/artwork/14-calendar-planning/L0349-river-of-appointments.svg` |
| L0350 | A block put back | `artwork/artwork/14-calendar-planning/L0350-a-block-put-back.svg` |

### 15-tasks-capture Tasks & capture

| ID | Title | File |
| --- | --- | --- |
| L0351 | A line on the platen | `artwork/artwork/15-tasks-capture/L0351-a-line-on-the-platen.svg` |
| L0352 | A thought in the grille | `artwork/artwork/15-tasks-capture/L0352-a-thought-in-the-grille.svg` |
| L0353 | Paper ready for dispatch | `artwork/artwork/15-tasks-capture/L0353-paper-ready-for-dispatch.svg` |
| L0354 | A task under the clip | `artwork/artwork/15-tasks-capture/L0354-a-task-under-the-clip.svg` |
| L0355 | Cards in three directions | `artwork/artwork/15-tasks-capture/L0355-cards-in-three-directions.svg` |
| L0356 | The camera bellows opens | `artwork/artwork/15-tasks-capture/L0356-the-camera-bellows-opens.svg` |
| L0357 | First ink on rag paper | `artwork/artwork/15-tasks-capture/L0357-first-ink-on-rag-paper.svg` |
| L0358 | The interrupted call | `artwork/artwork/15-tasks-capture/L0358-the-interrupted-call.svg` |
| L0359 | The pin and the place | `artwork/artwork/15-tasks-capture/L0359-the-pin-and-the-place.svg` |
| L0360 | Drawer of open loops | `artwork/artwork/15-tasks-capture/L0360-drawer-of-open-loops.svg` |
| L0361 | An impression of done | `artwork/artwork/15-tasks-capture/L0361-an-impression-of-done.svg` |
| L0362 | Put a time around it | `artwork/artwork/15-tasks-capture/L0362-put-a-time-around-it.svg` |
| L0363 | A slip for the register | `artwork/artwork/15-tasks-capture/L0363-a-slip-for-the-register.svg` |
| L0364 | A thought takes light | `artwork/artwork/15-tasks-capture/L0364-a-thought-takes-light.svg` |
| L0365 | The pencil case unzips | `artwork/artwork/15-tasks-capture/L0365-the-pencil-case-unzips.svg` |
| L0366 | The folded reply | `artwork/artwork/15-tasks-capture/L0366-the-folded-reply.svg` |
| L0367 | The take recorded | `artwork/artwork/15-tasks-capture/L0367-the-take-recorded.svg` |
| L0368 | A letterpress pull | `artwork/artwork/15-tasks-capture/L0368-a-letterpress-pull.svg` |
| L0369 | Card fronts and backs | `artwork/artwork/15-tasks-capture/L0369-card-fronts-and-backs.svg` |
| L0370 | Fresh page by the window | `artwork/artwork/15-tasks-capture/L0370-fresh-page-by-the-window.svg` |
| L0371 | Sort the day’s scraps | `artwork/artwork/15-tasks-capture/L0371-sort-the-day-s-scraps.svg` |
| L0372 | A quick note in transit | `artwork/artwork/15-tasks-capture/L0372-a-quick-note-in-transit.svg` |
| L0373 | The rolling time slip | `artwork/artwork/15-tasks-capture/L0373-the-rolling-time-slip.svg` |
| L0374 | Open at the near edge | `artwork/artwork/15-tasks-capture/L0374-open-at-the-near-edge.svg` |
| L0375 | Capture cabinet | `artwork/artwork/15-tasks-capture/L0375-capture-cabinet.svg` |

### 16-goals-habits Goals & habits

| ID | Title | File |
| --- | --- | --- |
| L0376 | The propagation house | `artwork/artwork/16-goals-habits/L0376-the-propagation-house.svg` |
| L0377 | The metronome returns | `artwork/artwork/16-goals-habits/L0377-the-metronome-returns.svg` |
| L0378 | The practice woven in | `artwork/artwork/16-goals-habits/L0378-the-practice-woven-in.svg` |
| L0379 | A trail of small returns | `artwork/artwork/16-goals-habits/L0379-a-trail-of-small-returns.svg` |
| L0380 | Set the weekly count | `artwork/artwork/16-goals-habits/L0380-set-the-weekly-count.svg` |
| L0381 | The seed drawer | `artwork/artwork/16-goals-habits/L0381-the-seed-drawer.svg` |
| L0382 | The next turn of the wheel | `artwork/artwork/16-goals-habits/L0382-the-next-turn-of-the-wheel.svg` |
| L0383 | A stitch kept | `artwork/artwork/16-goals-habits/L0383-a-stitch-kept.svg` |
| L0384 | The open practice book | `artwork/artwork/16-goals-habits/L0384-the-open-practice-book.svg` |
| L0385 | A secure next foothold | `artwork/artwork/16-goals-habits/L0385-a-secure-next-foothold.svg` |
| L0386 | A smaller watering | `artwork/artwork/16-goals-habits/L0386-a-smaller-watering.svg` |
| L0387 | The practice impression | `artwork/artwork/16-goals-habits/L0387-the-practice-impression.svg` |
| L0388 | Choose the range | `artwork/artwork/16-goals-habits/L0388-choose-the-range.svg` |
| L0389 | Under the soil line | `artwork/artwork/16-goals-habits/L0389-under-the-soil-line.svg` |
| L0390 | The rope holds | `artwork/artwork/16-goals-habits/L0390-the-rope-holds.svg` |
| L0391 | Proof in the pocket | `artwork/artwork/16-goals-habits/L0391-proof-in-the-pocket.svg` |
| L0392 | One rung at a time | `artwork/artwork/16-goals-habits/L0392-one-rung-at-a-time.svg` |
| L0393 | Back in the groove | `artwork/artwork/16-goals-habits/L0393-back-in-the-groove.svg` |
| L0394 | The chosen rhythm | `artwork/artwork/16-goals-habits/L0394-the-chosen-rhythm.svg` |
| L0395 | Seven days in tile | `artwork/artwork/16-goals-habits/L0395-seven-days-in-tile.svg` |
| L0396 | The route back | `artwork/artwork/16-goals-habits/L0396-the-route-back.svg` |
| L0397 | The choice of sources | `artwork/artwork/16-goals-habits/L0397-the-choice-of-sources.svg` |
| L0398 | The yarn gathered | `artwork/artwork/16-goals-habits/L0398-the-yarn-gathered.svg` |
| L0399 | A mark for the work | `artwork/artwork/16-goals-habits/L0399-a-mark-for-the-work.svg` |
| L0400 | A fresh week on the frame | `artwork/artwork/16-goals-habits/L0400-a-fresh-week-on-the-frame.svg` |

### 17-analytics-progress Analytics & progress

| ID | Title | File |
| --- | --- | --- |
| L0401 | Measured in columns | `artwork/artwork/17-analytics-progress/L0401-measured-in-columns.svg` |
| L0402 | The porcelain interval | `artwork/artwork/17-analytics-progress/L0402-the-porcelain-interval.svg` |
| L0403 | Contour of the week | `artwork/artwork/17-analytics-progress/L0403-contour-of-the-week.svg` |
| L0404 | Profile ribbons | `artwork/artwork/17-analytics-progress/L0404-profile-ribbons.svg` |
| L0405 | A month in tesserae | `artwork/artwork/17-analytics-progress/L0405-a-month-in-tesserae.svg` |
| L0406 | Ink through the week | `artwork/artwork/17-analytics-progress/L0406-ink-through-the-week.svg` |
| L0407 | Calibrated to the sample | `artwork/artwork/17-analytics-progress/L0407-calibrated-to-the-sample.svg` |
| L0408 | One turn of the counter | `artwork/artwork/17-analytics-progress/L0408-one-turn-of-the-counter.svg` |
| L0409 | An even measure | `artwork/artwork/17-analytics-progress/L0409-an-even-measure.svg` |
| L0410 | The record in layers | `artwork/artwork/17-analytics-progress/L0410-the-record-in-layers.svg` |
| L0411 | A close look across time | `artwork/artwork/17-analytics-progress/L0411-a-close-look-across-time.svg` |
| L0412 | The range unspooled | `artwork/artwork/17-analytics-progress/L0412-the-range-unspooled.svg` |
| L0413 | Beads behind the bars | `artwork/artwork/17-analytics-progress/L0413-beads-behind-the-bars.svg` |
| L0414 | From entries to trace | `artwork/artwork/17-analytics-progress/L0414-from-entries-to-trace.svg` |
| L0415 | The moving cross-section | `artwork/artwork/17-analytics-progress/L0415-the-moving-cross-section.svg` |
| L0416 | Check the week’s evidence | `artwork/artwork/17-analytics-progress/L0416-check-the-week-s-evidence.svg` |
| L0417 | An interval in glass | `artwork/artwork/17-analytics-progress/L0417-an-interval-in-glass.svg` |
| L0418 | Five peaks in the archive | `artwork/artwork/17-analytics-progress/L0418-five-peaks-in-the-archive.svg` |
| L0419 | A study of sectors | `artwork/artwork/17-analytics-progress/L0419-a-study-of-sectors.svg` |
| L0420 | The weekly weave | `artwork/artwork/17-analytics-progress/L0420-the-weekly-weave.svg` |
| L0421 | Reading the dial | `artwork/artwork/17-analytics-progress/L0421-reading-the-dial.svg` |
| L0422 | The near and far banks | `artwork/artwork/17-analytics-progress/L0422-the-near-and-far-banks.svg` |
| L0423 | Daily grains | `artwork/artwork/17-analytics-progress/L0423-daily-grains.svg` |
| L0424 | Look behind the total | `artwork/artwork/17-analytics-progress/L0424-look-behind-the-total.svg` |
| L0425 | The last mark of the period | `artwork/artwork/17-analytics-progress/L0425-the-last-mark-of-the-period.svg` |

### 18-money-accounts Money & accounts

| ID | Title | File |
| --- | --- | --- |
| L0426 | The colonnaded account house | `artwork/artwork/18-money-accounts/L0426-the-colonnaded-account-house.svg` |
| L0427 | In the folded leather | `artwork/artwork/18-money-accounts/L0427-in-the-folded-leather.svg` |
| L0428 | The brass-clasp purse | `artwork/artwork/18-money-accounts/L0428-the-brass-clasp-purse.svg` |
| L0429 | The numbered vault | `artwork/artwork/18-money-accounts/L0429-the-numbered-vault.svg` |
| L0430 | Three media of payment | `artwork/artwork/18-money-accounts/L0430-three-media-of-payment.svg` |
| L0431 | Engraved reserves | `artwork/artwork/18-money-accounts/L0431-engraved-reserves.svg` |
| L0432 | Chip and contact | `artwork/artwork/18-money-accounts/L0432-chip-and-contact.svg` |
| L0433 | The deposit seal | `artwork/artwork/18-money-accounts/L0433-the-deposit-seal.svg` |
| L0434 | Bound in paper | `artwork/artwork/18-money-accounts/L0434-bound-in-paper.svg` |
| L0435 | The glazed savings pig | `artwork/artwork/18-money-accounts/L0435-the-glazed-savings-pig.svg` |
| L0436 | The till drawer opened | `artwork/artwork/18-money-accounts/L0436-the-till-drawer-opened.svg` |
| L0437 | At the payment kiosk | `artwork/artwork/18-money-accounts/L0437-at-the-payment-kiosk.svg` |
| L0438 | The open passbook | `artwork/artwork/18-money-accounts/L0438-the-open-passbook.svg` |
| L0439 | A plaque on the counter | `artwork/artwork/18-money-accounts/L0439-a-plaque-on-the-counter.svg` |
| L0440 | The paired books | `artwork/artwork/18-money-accounts/L0440-the-paired-books.svg` |
| L0441 | The key to the reserve | `artwork/artwork/18-money-accounts/L0441-the-key-to-the-reserve.svg` |
| L0442 | Counterfoil and change | `artwork/artwork/18-money-accounts/L0442-counterfoil-and-change.svg` |
| L0443 | A card kept apart | `artwork/artwork/18-money-accounts/L0443-a-card-kept-apart.svg` |
| L0444 | The balanced drawer | `artwork/artwork/18-money-accounts/L0444-the-balanced-drawer.svg` |
| L0445 | The street-corner branch | `artwork/artwork/18-money-accounts/L0445-the-street-corner-branch.svg` |
| L0446 | Secured at dusk | `artwork/artwork/18-money-accounts/L0446-secured-at-dusk.svg` |
| L0447 | Four corners of the folio | `artwork/artwork/18-money-accounts/L0447-four-corners-of-the-folio.svg` |
| L0448 | The merchant’s drawer | `artwork/artwork/18-money-accounts/L0448-the-merchant-s-drawer.svg` |
| L0449 | When the link rests | `artwork/artwork/18-money-accounts/L0449-when-the-link-rests.svg` |
| L0450 | Accounts in the cabinet | `artwork/artwork/18-money-accounts/L0450-accounts-in-the-cabinet.svg` |

### 19-budgets-bills Budgets & bills

| ID | Title | File |
| --- | --- | --- |
| L0451 | The envelope organizer | `artwork/artwork/19-budgets-bills/L0451-the-envelope-organizer.svg` |
| L0452 | A stack of due slips | `artwork/artwork/19-budgets-bills/L0452-a-stack-of-due-slips.svg` |
| L0453 | The service meter | `artwork/artwork/19-budgets-bills/L0453-the-service-meter.svg` |
| L0454 | The water envelope | `artwork/artwork/19-budgets-bills/L0454-the-water-envelope.svg` |
| L0455 | Rent under the roof | `artwork/artwork/19-budgets-bills/L0455-rent-under-the-roof.svg` |
| L0456 | The electricity register | `artwork/artwork/19-budgets-bills/L0456-the-electricity-register.svg` |
| L0457 | Three jars for the month | `artwork/artwork/19-budgets-bills/L0457-three-jars-for-the-month.svg` |
| L0458 | The coin sorter | `artwork/artwork/19-budgets-bills/L0458-the-coin-sorter.svg` |
| L0459 | The address on the fob | `artwork/artwork/19-budgets-bills/L0459-the-address-on-the-fob.svg` |
| L0460 | A pocket for discounts | `artwork/artwork/19-budgets-bills/L0460-a-pocket-for-discounts.svg` |
| L0461 | What stays in the envelope | `artwork/artwork/19-budgets-bills/L0461-what-stays-in-the-envelope.svg` |
| L0462 | The due-date mechanism | `artwork/artwork/19-budgets-bills/L0462-the-due-date-mechanism.svg` |
| L0463 | Household light at dusk | `artwork/artwork/19-budgets-bills/L0463-household-light-at-dusk.svg` |
| L0464 | An envelope for the market | `artwork/artwork/19-budgets-bills/L0464-an-envelope-for-the-market.svg` |
| L0465 | Shelter and services | `artwork/artwork/19-budgets-bills/L0465-shelter-and-services.svg` |
| L0466 | First claim on the month | `artwork/artwork/19-budgets-bills/L0466-first-claim-on-the-month.svg` |
| L0467 | Divide the available amount | `artwork/artwork/19-budgets-bills/L0467-divide-the-available-amount.svg` |
| L0468 | The current reading | `artwork/artwork/19-budgets-bills/L0468-the-current-reading.svg` |
| L0469 | Guarded reserve | `artwork/artwork/19-budgets-bills/L0469-guarded-reserve.svg` |
| L0470 | The smaller bill | `artwork/artwork/19-budgets-bills/L0470-the-smaller-bill.svg` |
| L0471 | A year of small payments | `artwork/artwork/19-budgets-bills/L0471-a-year-of-small-payments.svg` |
| L0472 | The utility shelf | `artwork/artwork/19-budgets-bills/L0472-the-utility-shelf.svg` |
| L0473 | Envelope evidence | `artwork/artwork/19-budgets-bills/L0473-envelope-evidence.svg` |
| L0474 | After the fixed costs | `artwork/artwork/19-budgets-bills/L0474-after-the-fixed-costs.svg` |
| L0475 | The settled file | `artwork/artwork/19-budgets-bills/L0475-the-settled-file.svg` |

### 20-transactions-receipts Transactions & receipts

| ID | Title | File |
| --- | --- | --- |
| L0476 | The receipt counter | `artwork/artwork/20-transactions-receipts/L0476-the-receipt-counter.svg` |
| L0477 | A line from the printer | `artwork/artwork/20-transactions-receipts/L0477-a-line-from-the-printer.svg` |
| L0478 | The merchant’s paper fan | `artwork/artwork/20-transactions-receipts/L0478-the-merchant-s-paper-fan.svg` |
| L0479 | Flatbed evidence | `artwork/artwork/20-transactions-receipts/L0479-flatbed-evidence.svg` |
| L0480 | Loupe over the line item | `artwork/artwork/20-transactions-receipts/L0480-loupe-over-the-line-item.svg` |
| L0481 | The punched price tag | `artwork/artwork/20-transactions-receipts/L0481-the-punched-price-tag.svg` |
| L0482 | Verified with a punch | `artwork/artwork/20-transactions-receipts/L0482-verified-with-a-punch.svg` |
| L0483 | The crank adds up | `artwork/artwork/20-transactions-receipts/L0483-the-crank-adds-up.svg` |
| L0484 | Held for checking | `artwork/artwork/20-transactions-receipts/L0484-held-for-checking.svg` |
| L0485 | Unrolled statement | `artwork/artwork/20-transactions-receipts/L0485-unrolled-statement.svg` |
| L0486 | Measured at the market | `artwork/artwork/20-transactions-receipts/L0486-measured-at-the-market.svg` |
| L0487 | A reason for the correction | `artwork/artwork/20-transactions-receipts/L0487-a-reason-for-the-correction.svg` |
| L0488 | Incoming and checked | `artwork/artwork/20-transactions-receipts/L0488-incoming-and-checked.svg` |
| L0489 | From till to record | `artwork/artwork/20-transactions-receipts/L0489-from-till-to-record.svg` |
| L0490 | The statement seal | `artwork/artwork/20-transactions-receipts/L0490-the-statement-seal.svg` |
| L0491 | The two entries meet | `artwork/artwork/20-transactions-receipts/L0491-the-two-entries-meet.svg` |
| L0492 | Receipt of a repeat purchase | `artwork/artwork/20-transactions-receipts/L0492-receipt-of-a-repeat-purchase.svg` |
| L0493 | The source under glass | `artwork/artwork/20-transactions-receipts/L0493-the-source-under-glass.svg` |
| L0494 | A receipt kept with stock | `artwork/artwork/20-transactions-receipts/L0494-a-receipt-kept-with-stock.svg` |
| L0495 | The closing check | `artwork/artwork/20-transactions-receipts/L0495-the-closing-check.svg` |
| L0496 | The ledger’s margin | `artwork/artwork/20-transactions-receipts/L0496-the-ledger-s-margin.svg` |
| L0497 | The import bay | `artwork/artwork/20-transactions-receipts/L0497-the-import-bay.svg` |
| L0498 | Cash against the slip | `artwork/artwork/20-transactions-receipts/L0498-cash-against-the-slip.svg` |
| L0499 | The corrected impression | `artwork/artwork/20-transactions-receipts/L0499-the-corrected-impression.svg` |
| L0500 | The checked receipt cabinet | `artwork/artwork/20-transactions-receipts/L0500-the-checked-receipt-cabinet.svg` |

### 21-investments-portfolio Investments & portfolio

| ID | Title | File |
| --- | --- | --- |
| L0501 | The holding certificate | `artwork/artwork/21-investments-portfolio/L0501-the-holding-certificate.svg` |
| L0502 | Gold in the mix | `artwork/artwork/21-investments-portfolio/L0502-gold-in-the-mix.svg` |
| L0503 | Three compartments | `artwork/artwork/21-investments-portfolio/L0503-three-compartments.svg` |
| L0504 | Beneath the allocation | `artwork/artwork/21-investments-portfolio/L0504-beneath-the-allocation.svg` |
| L0505 | The kite connection | `artwork/artwork/21-investments-portfolio/L0505-the-kite-connection.svg` |
| L0506 | Two sides of the order | `artwork/artwork/21-investments-portfolio/L0506-two-sides-of-the-order.svg` |
| L0507 | Move the slider | `artwork/artwork/21-investments-portfolio/L0507-move-the-slider.svg` |
| L0508 | A sector set aside | `artwork/artwork/21-investments-portfolio/L0508-a-sector-set-aside.svg` |
| L0509 | The protected reserve | `artwork/artwork/21-investments-portfolio/L0509-the-protected-reserve.svg` |
| L0510 | Lots in the tax folio | `artwork/artwork/21-investments-portfolio/L0510-lots-in-the-tax-folio.svg` |
| L0511 | The quotation drum | `artwork/artwork/21-investments-portfolio/L0511-the-quotation-drum.svg` |
| L0512 | Market under the arcade | `artwork/artwork/21-investments-portfolio/L0512-market-under-the-arcade.svg` |
| L0513 | The import specimen | `artwork/artwork/21-investments-portfolio/L0513-the-import-specimen.svg` |
| L0514 | A plan on the slate | `artwork/artwork/21-investments-portfolio/L0514-a-plan-on-the-slate.svg` |
| L0515 | The next contribution | `artwork/artwork/21-investments-portfolio/L0515-the-next-contribution.svg` |
| L0516 | Outside the order scope | `artwork/artwork/21-investments-portfolio/L0516-outside-the-order-scope.svg` |
| L0517 | The two-ticket basket | `artwork/artwork/21-investments-portfolio/L0517-the-two-ticket-basket.svg` |
| L0518 | A sloop across the mix | `artwork/artwork/21-investments-portfolio/L0518-a-sloop-across-the-mix.svg` |
| L0519 | A cost recorded | `artwork/artwork/21-investments-portfolio/L0519-a-cost-recorded.svg` |
| L0520 | Target and current | `artwork/artwork/21-investments-portfolio/L0520-target-and-current.svg` |
| L0521 | The dated valuation | `artwork/artwork/21-investments-portfolio/L0521-the-dated-valuation.svg` |
| L0522 | The funding mark | `artwork/artwork/21-investments-portfolio/L0522-the-funding-mark.svg` |
| L0523 | To the broker window | `artwork/artwork/21-investments-portfolio/L0523-to-the-broker-window.svg` |
| L0524 | Gold behind glass | `artwork/artwork/21-investments-portfolio/L0524-gold-behind-glass.svg` |
| L0525 | The portfolio cabinet | `artwork/artwork/21-investments-portfolio/L0525-the-portfolio-cabinet.svg` |

### 22-decisions-forecasts Decisions & forecasts

| ID | Title | File |
| --- | --- | --- |
| L0526 | The cash barometer | `artwork/artwork/22-decisions-forecasts/L0526-the-cash-barometer.svg` |
| L0527 | The gel-pen decision | `artwork/artwork/22-decisions-forecasts/L0527-the-gel-pen-decision.svg` |
| L0528 | Cab or train to campus | `artwork/artwork/22-decisions-forecasts/L0528-cab-or-train-to-campus.svg` |
| L0529 | Chai at home or to go | `artwork/artwork/22-decisions-forecasts/L0529-chai-at-home-or-to-go.svg` |
| L0530 | The lamp on the wishlist | `artwork/artwork/22-decisions-forecasts/L0530-the-lamp-on-the-wishlist.svg` |
| L0531 | When pay arrives later | `artwork/artwork/22-decisions-forecasts/L0531-when-pay-arrives-later.svg` |
| L0532 | Which way the vane turns | `artwork/artwork/22-decisions-forecasts/L0532-which-way-the-vane-turns.svg` |
| L0533 | At the railway points | `artwork/artwork/22-decisions-forecasts/L0533-at-the-railway-points.svg` |
| L0534 | Keep it for later | `artwork/artwork/22-decisions-forecasts/L0534-keep-it-for-later.svg` |
| L0535 | Two vessels of evidence | `artwork/artwork/22-decisions-forecasts/L0535-two-vessels-of-evidence.svg` |
| L0536 | A seven-day experiment | `artwork/artwork/22-decisions-forecasts/L0536-a-seven-day-experiment.svg` |
| L0537 | The protected line | `artwork/artwork/22-decisions-forecasts/L0537-the-protected-line.svg` |
| L0538 | The spending limit | `artwork/artwork/22-decisions-forecasts/L0538-the-spending-limit.svg` |
| L0539 | The weekday chai trial | `artwork/artwork/22-decisions-forecasts/L0539-the-weekday-chai-trial.svg` |
| L0540 | Fare at the arcade | `artwork/artwork/22-decisions-forecasts/L0540-fare-at-the-arcade.svg` |
| L0541 | The delayed envelope | `artwork/artwork/22-decisions-forecasts/L0541-the-delayed-envelope.svg` |
| L0542 | A price worth revisiting | `artwork/artwork/22-decisions-forecasts/L0542-a-price-worth-revisiting.svg` |
| L0543 | The journal of alternatives | `artwork/artwork/22-decisions-forecasts/L0543-the-journal-of-alternatives.svg` |
| L0544 | A night to consider | `artwork/artwork/22-decisions-forecasts/L0544-a-night-to-consider.svg` |
| L0545 | A page for the trial | `artwork/artwork/22-decisions-forecasts/L0545-a-page-for-the-trial.svg` |
| L0546 | Over the forecast bridge | `artwork/artwork/22-decisions-forecasts/L0546-over-the-forecast-bridge.svg` |
| L0547 | The compared routes | `artwork/artwork/22-decisions-forecasts/L0547-the-compared-routes.svg` |
| L0548 | The cash assumption | `artwork/artwork/22-decisions-forecasts/L0548-the-cash-assumption.svg` |
| L0549 | One change at a time | `artwork/artwork/22-decisions-forecasts/L0549-one-change-at-a-time.svg` |
| L0550 | The choices cabinet | `artwork/artwork/22-decisions-forecasts/L0550-the-choices-cabinet.svg` |

### 23-supplies-shopping Supplies & shopping

| ID | Title | File |
| --- | --- | --- |
| L0551 | Market day in willow | `artwork/artwork/23-supplies-shopping/L0551-market-day-in-willow.svg` |
| L0552 | The milk measure | `artwork/artwork/23-supplies-shopping/L0552-the-milk-measure.svg` |
| L0553 | Curd under cotton | `artwork/artwork/23-supplies-shopping/L0553-curd-under-cotton.svg` |
| L0554 | Rice below the seal | `artwork/artwork/23-supplies-shopping/L0554-rice-below-the-seal.svg` |
| L0555 | Soap for the wash | `artwork/artwork/23-supplies-shopping/L0555-soap-for-the-wash.svg` |
| L0556 | Pens in the study drawer | `artwork/artwork/23-supplies-shopping/L0556-pens-in-the-study-drawer.svg` |
| L0557 | The spice circle | `artwork/artwork/23-supplies-shopping/L0557-the-spice-circle.svg` |
| L0558 | The market bicycle | `artwork/artwork/23-supplies-shopping/L0558-the-market-bicycle.svg` |
| L0559 | The wheeled list | `artwork/artwork/23-supplies-shopping/L0559-the-wheeled-list.svg` |
| L0560 | The produce crate | `artwork/artwork/23-supplies-shopping/L0560-the-produce-crate.svg` |
| L0561 | Tea on the stock shelf | `artwork/artwork/23-supplies-shopping/L0561-tea-on-the-stock-shelf.svg` |
| L0562 | Measured by the scoop | `artwork/artwork/23-supplies-shopping/L0562-measured-by-the-scoop.svg` |
| L0563 | The cool cabinet | `artwork/artwork/23-supplies-shopping/L0563-the-cool-cabinet.svg` |
| L0564 | Under the merchant awning | `artwork/artwork/23-supplies-shopping/L0564-under-the-merchant-awning.svg` |
| L0565 | The nearer date | `artwork/artwork/23-supplies-shopping/L0565-the-nearer-date.svg` |
| L0566 | Milk in the log | `artwork/artwork/23-supplies-shopping/L0566-milk-in-the-log.svg` |
| L0567 | What the unit cost | `artwork/artwork/23-supplies-shopping/L0567-what-the-unit-cost.svg` |
| L0568 | The empty soap dish | `artwork/artwork/23-supplies-shopping/L0568-the-empty-soap-dish.svg` |
| L0569 | A fresh bottle recorded | `artwork/artwork/23-supplies-shopping/L0569-a-fresh-bottle-recorded.svg` |
| L0570 | Three areas of stock | `artwork/artwork/23-supplies-shopping/L0570-three-areas-of-stock.svg` |
| L0571 | Add it to the trolley | `artwork/artwork/23-supplies-shopping/L0571-add-it-to-the-trolley.svg` |
| L0572 | From slip to shelf | `artwork/artwork/23-supplies-shopping/L0572-from-slip-to-shelf.svg` |
| L0573 | A date by the jar | `artwork/artwork/23-supplies-shopping/L0573-a-date-by-the-jar.svg` |
| L0574 | Ready for a stock check | `artwork/artwork/23-supplies-shopping/L0574-ready-for-a-stock-check.svg` |
| L0575 | A basket for the week | `artwork/artwork/23-supplies-shopping/L0575-a-basket-for-the-week.svg` |

### 24-money-handoffs Money handoffs

| ID | Title | File |
| --- | --- | --- |
| L0576 | The payment preview | `artwork/artwork/24-money-handoffs/L0576-the-payment-preview.svg` |
| L0577 | The destination register | `artwork/artwork/24-money-handoffs/L0577-the-destination-register.svg` |
| L0578 | An hour of access | `artwork/artwork/24-money-handoffs/L0578-an-hour-of-access.svg` |
| L0579 | The proposed metro fare | `artwork/artwork/24-money-handoffs/L0579-the-proposed-metro-fare.svg` |
| L0580 | The sealed capsule | `artwork/artwork/24-money-handoffs/L0580-the-sealed-capsule.svg` |
| L0581 | Wings for the dispatch | `artwork/artwork/24-money-handoffs/L0581-wings-for-the-dispatch.svg` |
| L0582 | The approval key | `artwork/artwork/24-money-handoffs/L0582-the-approval-key.svg` |
| L0583 | Inspect the address | `artwork/artwork/24-money-handoffs/L0583-inspect-the-address.svg` |
| L0584 | The read-only shackle | `artwork/artwork/24-money-handoffs/L0584-the-read-only-shackle.svg` |
| L0585 | Two semaphore positions | `artwork/artwork/24-money-handoffs/L0585-two-semaphore-positions.svg` |
| L0586 | The paired connectors | `artwork/artwork/24-money-handoffs/L0586-the-paired-connectors.svg` |
| L0587 | The document pouch | `artwork/artwork/24-money-handoffs/L0587-the-document-pouch.svg` |
| L0588 | Through the station gate | `artwork/artwork/24-money-handoffs/L0588-through-the-station-gate.svg` |
| L0589 | An entry in the registry | `artwork/artwork/24-money-handoffs/L0589-an-entry-in-the-registry.svg` |
| L0590 | The crate on the gantry | `artwork/artwork/24-money-handoffs/L0590-the-crate-on-the-gantry.svg` |
| L0591 | The broker’s basket | `artwork/artwork/24-money-handoffs/L0591-the-broker-s-basket.svg` |
| L0592 | A shopfront to verify | `artwork/artwork/24-money-handoffs/L0592-a-shopfront-to-verify.svg` |
| L0593 | The transfer bridge | `artwork/artwork/24-money-handoffs/L0593-the-transfer-bridge.svg` |
| L0594 | A grant with a return route | `artwork/artwork/24-money-handoffs/L0594-a-grant-with-a-return-route.svg` |
| L0595 | Preview before recording | `artwork/artwork/24-money-handoffs/L0595-preview-before-recording.svg` |
| L0596 | Held at the signal | `artwork/artwork/24-money-handoffs/L0596-held-at-the-signal.svg` |
| L0597 | The incoming file | `artwork/artwork/24-money-handoffs/L0597-the-incoming-file.svg` |
| L0598 | Read and suggest | `artwork/artwork/24-money-handoffs/L0598-read-and-suggest.svg` |
| L0599 | The reviewed return | `artwork/artwork/24-money-handoffs/L0599-the-reviewed-return.svg` |
| L0600 | The handoff cabinet | `artwork/artwork/24-money-handoffs/L0600-the-handoff-cabinet.svg` |

### 25-browser-discovery Browser discovery

| ID | Title | File |
| --- | --- | --- |
| L0601 | The searchlight cape | `artwork/artwork/25-browser-discovery/L0601-the-searchlight-cape.svg` |
| L0602 | The orchid in the search glass | `artwork/artwork/25-browser-discovery/L0602-the-orchid-in-the-search-glass.svg` |
| L0603 | Atlas of an address | `artwork/artwork/25-browser-discovery/L0603-atlas-of-an-address.svg` |
| L0604 | From the window seat | `artwork/artwork/25-browser-discovery/L0604-from-the-window-seat.svg` |
| L0605 | Orbits of a question | `artwork/artwork/25-browser-discovery/L0605-orbits-of-a-question.svg` |
| L0606 | The first ferry out | `artwork/artwork/25-browser-discovery/L0606-the-first-ferry-out.svg` |
| L0607 | A field guide opens | `artwork/artwork/25-browser-discovery/L0607-a-field-guide-opens.svg` |
| L0608 | The branching address | `artwork/artwork/25-browser-discovery/L0608-the-branching-address.svg` |
| L0609 | Find the overlooked leaf | `artwork/artwork/25-browser-discovery/L0609-find-the-overlooked-leaf.svg` |
| L0610 | Between two languages | `artwork/artwork/25-browser-discovery/L0610-between-two-languages.svg` |
| L0611 | A quiet listening room | `artwork/artwork/25-browser-discovery/L0611-a-quiet-listening-room.svg` |
| L0612 | The afternoon understory | `artwork/artwork/25-browser-discovery/L0612-the-afternoon-understory.svg` |
| L0613 | Choose the next landing | `artwork/artwork/25-browser-discovery/L0613-choose-the-next-landing.svg` |
| L0614 | Focus within the round frame | `artwork/artwork/25-browser-discovery/L0614-focus-within-the-round-frame.svg` |
| L0615 | The selected passage | `artwork/artwork/25-browser-discovery/L0615-the-selected-passage.svg` |
| L0616 | The nursery doorway | `artwork/artwork/25-browser-discovery/L0616-the-nursery-doorway.svg` |
| L0617 | Compass for a page | `artwork/artwork/25-browser-discovery/L0617-compass-for-a-page.svg` |
| L0618 | Notes across the footbridge | `artwork/artwork/25-browser-discovery/L0618-notes-across-the-footbridge.svg` |
| L0619 | A closer look at the source | `artwork/artwork/25-browser-discovery/L0619-a-closer-look-at-the-source.svg` |
| L0620 | The long view | `artwork/artwork/25-browser-discovery/L0620-the-long-view.svg` |
| L0621 | Living room in miniature | `artwork/artwork/25-browser-discovery/L0621-living-room-in-miniature.svg` |
| L0622 | Thread of yesterday | `artwork/artwork/25-browser-discovery/L0622-thread-of-yesterday.svg` |
| L0623 | The unwritten itinerary | `artwork/artwork/25-browser-discovery/L0623-the-unwritten-itinerary.svg` |
| L0624 | Return by the beacon | `artwork/artwork/25-browser-discovery/L0624-return-by-the-beacon.svg` |
| L0625 | The house of shortcuts | `artwork/artwork/25-browser-discovery/L0625-the-house-of-shortcuts.svg` |

### 26-tabs-navigation Tabs & navigation

| ID | Title | File |
| --- | --- | --- |
| L0626 | The revolving tab index | `artwork/artwork/26-tabs-navigation/L0626-the-revolving-tab-index.svg` |
| L0627 | Switch at the junction | `artwork/artwork/26-tabs-navigation/L0627-switch-at-the-junction.svg` |
| L0628 | Windows in a fan | `artwork/artwork/26-tabs-navigation/L0628-windows-in-a-fan.svg` |
| L0629 | The private cable car | `artwork/artwork/26-tabs-navigation/L0629-the-private-cable-car.svg` |
| L0630 | A room beside the reader | `artwork/artwork/26-tabs-navigation/L0630-a-room-beside-the-reader.svg` |
| L0631 | Spotlight on one tab | `artwork/artwork/26-tabs-navigation/L0631-spotlight-on-one-tab.svg` |
| L0632 | A dock for the tutor | `artwork/artwork/26-tabs-navigation/L0632-a-dock-for-the-tutor.svg` |
| L0633 | The bubble mooring | `artwork/artwork/26-tabs-navigation/L0633-the-bubble-mooring.svg` |
| L0634 | Alongside the keyboard | `artwork/artwork/26-tabs-navigation/L0634-alongside-the-keyboard.svg` |
| L0635 | A shelf for small controls | `artwork/artwork/26-tabs-navigation/L0635-a-shelf-for-small-controls.svg` |
| L0636 | The two-pane easel | `artwork/artwork/26-tabs-navigation/L0636-the-two-pane-easel.svg` |
| L0637 | The window lifts free | `artwork/artwork/26-tabs-navigation/L0637-the-window-lifts-free.svg` |
| L0638 | A stair between sessions | `artwork/artwork/26-tabs-navigation/L0638-a-stair-between-sessions.svg` |
| L0639 | Search along the spine | `artwork/artwork/26-tabs-navigation/L0639-search-along-the-spine.svg` |
| L0640 | Tabs under one roof | `artwork/artwork/26-tabs-navigation/L0640-tabs-under-one-roof.svg` |
| L0641 | The last page visited | `artwork/artwork/26-tabs-navigation/L0641-the-last-page-visited.svg` |
| L0642 | The bridge between devices | `artwork/artwork/26-tabs-navigation/L0642-the-bridge-between-devices.svg` |
| L0643 | Clearing a place to begin | `artwork/artwork/26-tabs-navigation/L0643-clearing-a-place-to-begin.svg` |
| L0644 | A window over the film | `artwork/artwork/26-tabs-navigation/L0644-a-window-over-the-film.svg` |
| L0645 | The travelling tab | `artwork/artwork/26-tabs-navigation/L0645-the-travelling-tab.svg` |
| L0646 | Switchback kiosk | `artwork/artwork/26-tabs-navigation/L0646-switchback-kiosk.svg` |
| L0647 | The notebook landing | `artwork/artwork/26-tabs-navigation/L0647-the-notebook-landing.svg` |
| L0648 | Borrowed corner of the desk | `artwork/artwork/26-tabs-navigation/L0648-borrowed-corner-of-the-desk.svg` |
| L0649 | Search the tab strata | `artwork/artwork/26-tabs-navigation/L0649-search-the-tab-strata.svg` |
| L0650 | The route home | `artwork/artwork/26-tabs-navigation/L0650-the-route-home.svg` |

### 27-bookmarks-collections Bookmarks & collections

| ID | Title | File |
| --- | --- | --- |
| L0651 | The orchid index | `artwork/artwork/27-bookmarks-collections/L0651-the-orchid-index.svg` |
| L0652 | A folder for houseplants | `artwork/artwork/27-bookmarks-collections/L0652-a-folder-for-houseplants.svg` |
| L0653 | The reading-list trolley | `artwork/artwork/27-bookmarks-collections/L0653-the-reading-list-trolley.svg` |
| L0654 | The ribbon finds its page | `artwork/artwork/27-bookmarks-collections/L0654-the-ribbon-finds-its-page.svg` |
| L0655 | The nursery seed packet | `artwork/artwork/27-bookmarks-collections/L0655-the-nursery-seed-packet.svg` |
| L0656 | Care notes in green | `artwork/artwork/27-bookmarks-collections/L0656-care-notes-in-green.svg` |
| L0657 | The collection cartographer | `artwork/artwork/27-bookmarks-collections/L0657-the-collection-cartographer.svg` |
| L0658 | Books in the clerestory | `artwork/artwork/27-bookmarks-collections/L0658-books-in-the-clerestory.svg` |
| L0659 | Save the pressed leaf | `artwork/artwork/27-bookmarks-collections/L0659-save-the-pressed-leaf.svg` |
| L0660 | Reading slips in rotation | `artwork/artwork/27-bookmarks-collections/L0660-reading-slips-in-rotation.svg` |
| L0661 | The annotated shelf | `artwork/artwork/27-bookmarks-collections/L0661-the-annotated-shelf.svg` |
| L0662 | Nursery in a basket | `artwork/artwork/27-bookmarks-collections/L0662-nursery-in-a-basket.svg` |
| L0663 | Cuttings in the catalog | `artwork/artwork/27-bookmarks-collections/L0663-cuttings-in-the-catalog.svg` |
| L0664 | The saved image slip | `artwork/artwork/27-bookmarks-collections/L0664-the-saved-image-slip.svg` |
| L0665 | A link at the quay | `artwork/artwork/27-bookmarks-collections/L0665-a-link-at-the-quay.svg` |
| L0666 | Index of the reading room | `artwork/artwork/27-bookmarks-collections/L0666-index-of-the-reading-room.svg` |
| L0667 | The paper record mark | `artwork/artwork/27-bookmarks-collections/L0667-the-paper-record-mark.svg` |
| L0668 | Bookmarks under the lens | `artwork/artwork/27-bookmarks-collections/L0668-bookmarks-under-the-lens.svg` |
| L0669 | The bookshelf passage | `artwork/artwork/27-bookmarks-collections/L0669-the-bookshelf-passage.svg` |
| L0670 | The wrapped collection | `artwork/artwork/27-bookmarks-collections/L0670-the-wrapped-collection.svg` |
| L0671 | A shelf of sources | `artwork/artwork/27-bookmarks-collections/L0671-a-shelf-of-sources.svg` |
| L0672 | The entry takes root | `artwork/artwork/27-bookmarks-collections/L0672-the-entry-takes-root.svg` |
| L0673 | The short-list balance | `artwork/artwork/27-bookmarks-collections/L0673-the-short-list-balance.svg` |
| L0674 | Saved links after dusk | `artwork/artwork/27-bookmarks-collections/L0674-saved-links-after-dusk.svg` |
| L0675 | Carry the archive | `artwork/artwork/27-bookmarks-collections/L0675-carry-the-archive.svg` |

### 28-downloads-media Downloads & media

| ID | Title | File |
| --- | --- | --- |
| L0676 | The film archive projector | `artwork/artwork/28-downloads-media/L0676-the-film-archive-projector.svg` |
| L0677 | Parachute for a paper bundle | `artwork/artwork/28-downloads-media/L0677-parachute-for-a-paper-bundle.svg` |
| L0678 | Sound in the earcups | `artwork/artwork/28-downloads-media/L0678-sound-in-the-earcups.svg` |
| L0679 | The orchid photograph | `artwork/artwork/28-downloads-media/L0679-the-orchid-photograph.svg` |
| L0680 | The archive winding room | `artwork/artwork/28-downloads-media/L0680-the-archive-winding-room.svg` |
| L0681 | Paused on the turntable | `artwork/artwork/28-downloads-media/L0681-paused-on-the-turntable.svg` |
| L0682 | A lecture in the pocket | `artwork/artwork/28-downloads-media/L0682-a-lecture-in-the-pocket.svg` |
| L0683 | Files on the receiving dock | `artwork/artwork/28-downloads-media/L0683-files-on-the-receiving-dock.svg` |
| L0684 | The rooftop document | `artwork/artwork/28-downloads-media/L0684-the-rooftop-document.svg` |
| L0685 | A cloud takes the lower route | `artwork/artwork/28-downloads-media/L0685-a-cloud-takes-the-lower-route.svg` |
| L0686 | Respool the lecture | `artwork/artwork/28-downloads-media/L0686-respool-the-lecture.svg` |
| L0687 | Frame from the nursery | `artwork/artwork/28-downloads-media/L0687-frame-from-the-nursery.svg` |
| L0688 | Chapters through the horn | `artwork/artwork/28-downloads-media/L0688-chapters-through-the-horn.svg` |
| L0689 | A small screen afloat | `artwork/artwork/28-downloads-media/L0689-a-small-screen-afloat.svg` |
| L0690 | The removable drive | `artwork/artwork/28-downloads-media/L0690-the-removable-drive.svg` |
| L0691 | Drop through the file sorter | `artwork/artwork/28-downloads-media/L0691-drop-through-the-file-sorter.svg` |
| L0692 | The listening signal | `artwork/artwork/28-downloads-media/L0692-the-listening-signal.svg` |
| L0693 | Bring the sound back | `artwork/artwork/28-downloads-media/L0693-bring-the-sound-back.svg` |
| L0694 | Take the saved film | `artwork/artwork/28-downloads-media/L0694-take-the-saved-film.svg` |
| L0695 | Playback at full span | `artwork/artwork/28-downloads-media/L0695-playback-at-full-span.svg` |
| L0696 | Image provenance cabinet | `artwork/artwork/28-downloads-media/L0696-image-provenance-cabinet.svg` |
| L0697 | Offline listening pack | `artwork/artwork/28-downloads-media/L0697-offline-listening-pack.svg` |
| L0698 | The new take | `artwork/artwork/28-downloads-media/L0698-the-new-take.svg` |
| L0699 | The saved waveform | `artwork/artwork/28-downloads-media/L0699-the-saved-waveform.svg` |
| L0700 | The media shelf | `artwork/artwork/28-downloads-media/L0700-the-media-shelf.svg` |

### 29-privacy-security Privacy & security

| ID | Title | File |
| --- | --- | --- |
| L0701 | Lantern at the private gate | `artwork/artwork/29-privacy-security/L0701-lantern-at-the-private-gate.svg` |
| L0702 | The consent seal | `artwork/artwork/29-privacy-security/L0702-the-consent-seal.svg` |
| L0703 | The garden latch | `artwork/artwork/29-privacy-security/L0703-the-garden-latch.svg` |
| L0704 | Authorization through the keyhole | `artwork/artwork/29-privacy-security/L0704-authorization-through-the-keyhole.svg` |
| L0705 | The three held keys | `artwork/artwork/29-privacy-security/L0705-the-three-held-keys.svg` |
| L0706 | A shrouded view | `artwork/artwork/29-privacy-security/L0706-a-shrouded-view.svg` |
| L0707 | Give the scope a closer look | `artwork/artwork/29-privacy-security/L0707-give-the-scope-a-closer-look.svg` |
| L0708 | The closed iris | `artwork/artwork/29-privacy-security/L0708-the-closed-iris.svg` |
| L0709 | The local vault | `artwork/artwork/29-privacy-security/L0709-the-local-vault.svg` |
| L0710 | Private tabs in folds | `artwork/artwork/29-privacy-security/L0710-private-tabs-in-folds.svg` |
| L0711 | The clean paper trail | `artwork/artwork/29-privacy-security/L0711-the-clean-paper-trail.svg` |
| L0712 | The trusted crossing | `artwork/artwork/29-privacy-security/L0712-the-trusted-crossing.svg` |
| L0713 | The locked keepsake | `artwork/artwork/29-privacy-security/L0713-the-locked-keepsake.svg` |
| L0714 | The bounds of access | `artwork/artwork/29-privacy-security/L0714-the-bounds-of-access.svg` |
| L0715 | Permission in the glasshouse | `artwork/artwork/29-privacy-security/L0715-permission-in-the-glasshouse.svg` |
| L0716 | Private search at the rim | `artwork/artwork/29-privacy-security/L0716-private-search-at-the-rim.svg` |
| L0717 | The return credential | `artwork/artwork/29-privacy-security/L0717-the-return-credential.svg` |
| L0718 | A box for a single session | `artwork/artwork/29-privacy-security/L0718-a-box-for-a-single-session.svg` |
| L0719 | The permission balance | `artwork/artwork/29-privacy-security/L0719-the-permission-balance.svg` |
| L0720 | Scope of the site | `artwork/artwork/29-privacy-security/L0720-scope-of-the-site.svg` |
| L0721 | The protected handoff | `artwork/artwork/29-privacy-security/L0721-the-protected-handoff.svg` |
| L0722 | Shelter the health record | `artwork/artwork/29-privacy-security/L0722-shelter-the-health-record.svg` |
| L0723 | The locked drawer review | `artwork/artwork/29-privacy-security/L0723-the-locked-drawer-review.svg` |
| L0724 | The visible stop lever | `artwork/artwork/29-privacy-security/L0724-the-visible-stop-lever.svg` |
| L0725 | The removable record | `artwork/artwork/29-privacy-security/L0725-the-removable-record.svg` |

### 30-companion-research Companion research

| ID | Title | File |
| --- | --- | --- |
| L0726 | The rooftop solar study | `artwork/artwork/30-companion-research/L0726-the-rooftop-solar-study.svg` |
| L0727 | The field question | `artwork/artwork/30-companion-research/L0727-the-field-question.svg` |
| L0728 | Pick the specimen | `artwork/artwork/30-companion-research/L0728-pick-the-specimen.svg` |
| L0729 | The markup drawing desk | `artwork/artwork/30-companion-research/L0729-the-markup-drawing-desk.svg` |
| L0730 | An annotated page flies | `artwork/artwork/30-companion-research/L0730-an-annotated-page-flies.svg` |
| L0731 | The pinboard reply | `artwork/artwork/30-companion-research/L0731-the-pinboard-reply.svg` |
| L0732 | Hand over the field notes | `artwork/artwork/30-companion-research/L0732-hand-over-the-field-notes.svg` |
| L0733 | Ask beside the article | `artwork/artwork/30-companion-research/L0733-ask-beside-the-article.svg` |
| L0734 | Weigh two answers | `artwork/artwork/30-companion-research/L0734-weigh-two-answers.svg` |
| L0735 | Pinned answer constellation | `artwork/artwork/30-companion-research/L0735-pinned-answer-constellation.svg` |
| L0736 | The source-view tripod | `artwork/artwork/30-companion-research/L0736-the-source-view-tripod.svg` |
| L0737 | The portrait attribution lens | `artwork/artwork/30-companion-research/L0737-the-portrait-attribution-lens.svg` |
| L0738 | Set the scope of the survey | `artwork/artwork/30-companion-research/L0738-set-the-scope-of-the-survey.svg` |
| L0739 | Trace the live investigation | `artwork/artwork/30-companion-research/L0739-trace-the-live-investigation.svg` |
| L0740 | The unverified margin | `artwork/artwork/30-companion-research/L0740-the-unverified-margin.svg` |
| L0741 | The solar measurement | `artwork/artwork/30-companion-research/L0741-the-solar-measurement.svg` |
| L0742 | Evidence from different heights | `artwork/artwork/30-companion-research/L0742-evidence-from-different-heights.svg` |
| L0743 | The research funnel | `artwork/artwork/30-companion-research/L0743-the-research-funnel.svg` |
| L0744 | Alternative energy horizon | `artwork/artwork/30-companion-research/L0744-alternative-energy-horizon.svg` |
| L0745 | The map of open questions | `artwork/artwork/30-companion-research/L0745-the-map-of-open-questions.svg` |
| L0746 | Research in a side window | `artwork/artwork/30-companion-research/L0746-research-in-a-side-window.svg` |
| L0747 | A saved moment in the stream | `artwork/artwork/30-companion-research/L0747-a-saved-moment-in-the-stream.svg` |
| L0748 | The evidence keeper | `artwork/artwork/30-companion-research/L0748-the-evidence-keeper.svg` |
| L0749 | The operating band | `artwork/artwork/30-companion-research/L0749-the-operating-band.svg` |
| L0750 | Keep the chosen output | `artwork/artwork/30-companion-research/L0750-keep-the-chosen-output.svg` |

### 31-life-mail Life mail

| ID | Title | File |
| --- | --- | --- |
| L0751 | The seminar pigeonholes | `artwork/artwork/31-life-mail/L0751-the-seminar-pigeonholes.svg` |
| L0752 | The last hand-in | `artwork/artwork/31-life-mail/L0752-the-last-hand-in.svg` |
| L0753 | The notebook in transit | `artwork/artwork/31-life-mail/L0753-the-notebook-in-transit.svg` |
| L0754 | Post from the institute | `artwork/artwork/31-life-mail/L0754-post-from-the-institute.svg` |
| L0755 | Room on the calendar | `artwork/artwork/31-life-mail/L0755-room-on-the-calendar.svg` |
| L0756 | Proofs before the bell | `artwork/artwork/31-life-mail/L0756-proofs-before-the-bell.svg` |
| L0757 | A delivery across water | `artwork/artwork/31-life-mail/L0757-a-delivery-across-water.svg` |
| L0758 | Three letters ready for sorting | `artwork/artwork/31-life-mail/L0758-three-letters-ready-for-sorting.svg` |
| L0759 | The travelling seminar notice | `artwork/artwork/31-life-mail/L0759-the-travelling-seminar-notice.svg` |
| L0760 | The addressed paper plane | `artwork/artwork/31-life-mail/L0760-the-addressed-paper-plane.svg` |
| L0761 | Carry the reading list | `artwork/artwork/31-life-mail/L0761-carry-the-reading-list.svg` |
| L0762 | The assignment stamp | `artwork/artwork/31-life-mail/L0762-the-assignment-stamp.svg` |
| L0763 | The delivery counterfoil | `artwork/artwork/31-life-mail/L0763-the-delivery-counterfoil.svg` |
| L0764 | The post office shelf | `artwork/artwork/31-life-mail/L0764-the-post-office-shelf.svg` |
| L0765 | The source credential | `artwork/artwork/31-life-mail/L0765-the-source-credential.svg` |
| L0766 | Return to the mail index | `artwork/artwork/31-life-mail/L0766-return-to-the-mail-index.svg` |
| L0767 | Mail for the next block | `artwork/artwork/31-life-mail/L0767-mail-for-the-next-block.svg` |
| L0768 | Margin of a problem notice | `artwork/artwork/31-life-mail/L0768-margin-of-a-problem-notice.svg` |
| L0769 | The parcel veil lifts | `artwork/artwork/31-life-mail/L0769-the-parcel-veil-lifts.svg` |
| L0770 | The open correspondence ledger | `artwork/artwork/31-life-mail/L0770-the-open-correspondence-ledger.svg` |
| L0771 | Two sources at the bridge | `artwork/artwork/31-life-mail/L0771-two-sources-at-the-bridge.svg` |
| L0772 | Indexed under one seal | `artwork/artwork/31-life-mail/L0772-indexed-under-one-seal.svg` |
| L0773 | Bring the follow-up home | `artwork/artwork/31-life-mail/L0773-bring-the-follow-up-home.svg` |
| L0774 | The delivery lookout | `artwork/artwork/31-life-mail/L0774-the-delivery-lookout.svg` |
| L0775 | The week in the mailbag | `artwork/artwork/31-life-mail/L0775-the-week-in-the-mailbag.svg` |

### 32-memory-reflection Memory & reflection

| ID | Title | File |
| --- | --- | --- |
| L0776 | The kept orchid | `artwork/artwork/32-memory-reflection/L0776-the-kept-orchid.svg` |
| L0777 | Threads of a remembered week | `artwork/artwork/32-memory-reflection/L0777-threads-of-a-remembered-week.svg` |
| L0778 | An album of small observations | `artwork/artwork/32-memory-reflection/L0778-an-album-of-small-observations.svg` |
| L0779 | The memory under review | `artwork/artwork/32-memory-reflection/L0779-the-memory-under-review.svg` |
| L0780 | The amended margin | `artwork/artwork/32-memory-reflection/L0780-the-amended-margin.svg` |
| L0781 | A seed for later | `artwork/artwork/32-memory-reflection/L0781-a-seed-for-later.svg` |
| L0782 | The dismissed slip | `artwork/artwork/32-memory-reflection/L0782-the-dismissed-slip.svg` |
| L0783 | A cabinet of interests | `artwork/artwork/32-memory-reflection/L0783-a-cabinet-of-interests.svg` |
| L0784 | The long lecture reel | `artwork/artwork/32-memory-reflection/L0784-the-long-lecture-reel.svg` |
| L0785 | The retained cutting | `artwork/artwork/32-memory-reflection/L0785-the-retained-cutting.svg` |
| L0786 | What the page suggested | `artwork/artwork/32-memory-reflection/L0786-what-the-page-suggested.svg` |
| L0787 | The unkept paper boat | `artwork/artwork/32-memory-reflection/L0787-the-unkept-paper-boat.svg` |
| L0788 | The orchid in the locket | `artwork/artwork/32-memory-reflection/L0788-the-orchid-in-the-locket.svg` |
| L0789 | A collection for listening | `artwork/artwork/32-memory-reflection/L0789-a-collection-for-listening.svg` |
| L0790 | The private category gate | `artwork/artwork/32-memory-reflection/L0790-the-private-category-gate.svg` |
| L0791 | A notebook sets down roots | `artwork/artwork/32-memory-reflection/L0791-a-notebook-sets-down-roots.svg` |
| L0792 | The flower in the dossier | `artwork/artwork/32-memory-reflection/L0792-the-flower-in-the-dossier.svg` |
| L0793 | Seven days in a spiral | `artwork/artwork/32-memory-reflection/L0793-seven-days-in-a-spiral.svg` |
| L0794 | The kept-thread bobbin | `artwork/artwork/32-memory-reflection/L0794-the-kept-thread-bobbin.svg` |
| L0795 | Separate the story from the source | `artwork/artwork/32-memory-reflection/L0795-separate-the-story-from-the-source.svg` |
| L0796 | Orchid by the north window | `artwork/artwork/32-memory-reflection/L0796-orchid-by-the-north-window.svg` |
| L0797 | The saved packet shelf | `artwork/artwork/32-memory-reflection/L0797-the-saved-packet-shelf.svg` |
| L0798 | The changing shoreline | `artwork/artwork/32-memory-reflection/L0798-the-changing-shoreline.svg` |
| L0799 | A different label | `artwork/artwork/32-memory-reflection/L0799-a-different-label.svg` |
| L0800 | The quiet path home | `artwork/artwork/32-memory-reflection/L0800-the-quiet-path-home.svg` |

### 33-connections-sync Connections & sync

| ID | Title | File |
| --- | --- | --- |
| L0801 | The public-source switchboard | `artwork/artwork/33-connections-sync/L0801-the-public-source-switchboard.svg` |
| L0802 | The arXiv reading bridge | `artwork/artwork/33-connections-sync/L0802-the-arxiv-reading-bridge.svg` |
| L0803 | The public branch | `artwork/artwork/33-connections-sync/L0803-the-public-branch.svg` |
| L0804 | Clips from the subscribed channel | `artwork/artwork/33-connections-sync/L0804-clips-from-the-subscribed-channel.svg` |
| L0805 | The mail source reconnects | `artwork/artwork/33-connections-sync/L0805-the-mail-source-reconnects.svg` |
| L0806 | Source boxes on the shelf | `artwork/artwork/33-connections-sync/L0806-source-boxes-on-the-shelf.svg` |
| L0807 | Two shores, one ferry | `artwork/artwork/33-connections-sync/L0807-two-shores-one-ferry.svg` |
| L0808 | Phone on the handoff platform | `artwork/artwork/33-connections-sync/L0808-phone-on-the-handoff-platform.svg` |
| L0809 | The health access gate | `artwork/artwork/33-connections-sync/L0809-the-health-access-gate.svg` |
| L0810 | A clock for screen time | `artwork/artwork/33-connections-sync/L0810-a-clock-for-screen-time.svg` |
| L0811 | The institute mail relay | `artwork/artwork/33-connections-sync/L0811-the-institute-mail-relay.svg` |
| L0812 | Permission before the channel opens | `artwork/artwork/33-connections-sync/L0812-permission-before-the-channel-opens.svg` |
| L0813 | The paper-query index | `artwork/artwork/33-connections-sync/L0813-the-paper-query-index.svg` |
| L0814 | Following the source route | `artwork/artwork/33-connections-sync/L0814-following-the-source-route.svg` |
| L0815 | The channel tuning dial | `artwork/artwork/33-connections-sync/L0815-the-channel-tuning-dial.svg` |
| L0816 | A credential for the tutor | `artwork/artwork/33-connections-sync/L0816-a-credential-for-the-tutor.svg` |
| L0817 | A source to follow | `artwork/artwork/33-connections-sync/L0817-a-source-to-follow.svg` |
| L0818 | The paused pipeline | `artwork/artwork/33-connections-sync/L0818-the-paused-pipeline.svg` |
| L0819 | The inspected backup | `artwork/artwork/33-connections-sync/L0819-the-inspected-backup.svg` |
| L0820 | The safe capture token | `artwork/artwork/33-connections-sync/L0820-the-safe-capture-token.svg` |
| L0821 | Workspace data in transit | `artwork/artwork/33-connections-sync/L0821-workspace-data-in-transit.svg` |
| L0822 | A woven connection | `artwork/artwork/33-connections-sync/L0822-a-woven-connection.svg` |
| L0823 | A source in the private room | `artwork/artwork/33-connections-sync/L0823-a-source-in-the-private-room.svg` |
| L0824 | Return the signal | `artwork/artwork/33-connections-sync/L0824-return-the-signal.svg` |
| L0825 | Endpoints in formation | `artwork/artwork/33-connections-sync/L0825-endpoints-in-formation.svg` |

### 34-settings-personalization Settings & personalization

| ID | Title | File |
| --- | --- | --- |
| L0826 | Fan of workspace colors | `artwork/artwork/34-settings-personalization/L0826-fan-of-workspace-colors.svg` |
| L0827 | Graphite after dusk | `artwork/artwork/34-settings-personalization/L0827-graphite-after-dusk.svg` |
| L0828 | Dial the workspace in | `artwork/artwork/34-settings-personalization/L0828-dial-the-workspace-in.svg` |
| L0829 | The reminder instrument | `artwork/artwork/34-settings-personalization/L0829-the-reminder-instrument.svg` |
| L0830 | The study capacity meter | `artwork/artwork/34-settings-personalization/L0830-the-study-capacity-meter.svg` |
| L0831 | A subject on the shelf | `artwork/artwork/34-settings-personalization/L0831-a-subject-on-the-shelf.svg` |
| L0832 | Compass for the study plan | `artwork/artwork/34-settings-personalization/L0832-compass-for-the-study-plan.svg` |
| L0833 | Choose the practice rhythm | `artwork/artwork/34-settings-personalization/L0833-choose-the-practice-rhythm.svg` |
| L0834 | A tutorial conversation | `artwork/artwork/34-settings-personalization/L0834-a-tutorial-conversation.svg` |
| L0835 | The experimental workbench | `artwork/artwork/34-settings-personalization/L0835-the-experimental-workbench.svg` |
| L0836 | The structured export | `artwork/artwork/34-settings-personalization/L0836-the-structured-export.svg` |
| L0837 | The controlled capture key | `artwork/artwork/34-settings-personalization/L0837-the-controlled-capture-key.svg` |
| L0838 | The account archive | `artwork/artwork/34-settings-personalization/L0838-the-account-archive.svg` |
| L0839 | The difficult decision | `artwork/artwork/34-settings-personalization/L0839-the-difficult-decision.svg` |
| L0840 | Kaleidoscope of appearance | `artwork/artwork/34-settings-personalization/L0840-kaleidoscope-of-appearance.svg` |
| L0841 | The tutor connection patch | `artwork/artwork/34-settings-personalization/L0841-the-tutor-connection-patch.svg` |
| L0842 | Analysis in the notebook | `artwork/artwork/34-settings-personalization/L0842-analysis-in-the-notebook.svg` |
| L0843 | A knot of subject links | `artwork/artwork/34-settings-personalization/L0843-a-knot-of-subject-links.svg` |
| L0844 | A balance for algebra | `artwork/artwork/34-settings-personalization/L0844-a-balance-for-algebra.svg` |
| L0845 | The new subject seed | `artwork/artwork/34-settings-personalization/L0845-the-new-subject-seed.svg` |
| L0846 | Mechanism behind the dial | `artwork/artwork/34-settings-personalization/L0846-mechanism-behind-the-dial.svg` |
| L0847 | Study settings in detail | `artwork/artwork/34-settings-personalization/L0847-study-settings-in-detail.svg` |
| L0848 | A plan that breathes | `artwork/artwork/34-settings-personalization/L0848-a-plan-that-breathes.svg` |
| L0849 | The reminder doorway | `artwork/artwork/34-settings-personalization/L0849-the-reminder-doorway.svg` |
| L0850 | The personal settings folio | `artwork/artwork/34-settings-personalization/L0850-the-personal-settings-folio.svg` |

### 35-onboarding-support Onboarding & support

| ID | Title | File |
| --- | --- | --- |
| L0851 | The first open door | `artwork/artwork/35-onboarding-support/L0851-the-first-open-door.svg` |
| L0852 | A guide to the tutor connection | `artwork/artwork/35-onboarding-support/L0852-a-guide-to-the-tutor-connection.svg` |
| L0853 | One choice on the worktable | `artwork/artwork/35-onboarding-support/L0853-one-choice-on-the-worktable.svg` |
| L0854 | The empty shelf awaits | `artwork/artwork/35-onboarding-support/L0854-the-empty-shelf-awaits.svg` |
| L0855 | Setting out from the shore | `artwork/artwork/35-onboarding-support/L0855-setting-out-from-the-shore.svg` |
| L0856 | The support buoy | `artwork/artwork/35-onboarding-support/L0856-the-support-buoy.svg` |
| L0857 | Practice with the toolkit | `artwork/artwork/35-onboarding-support/L0857-practice-with-the-toolkit.svg` |
| L0858 | The tutor greeting | `artwork/artwork/35-onboarding-support/L0858-the-tutor-greeting.svg` |
| L0859 | The first path marker | `artwork/artwork/35-onboarding-support/L0859-the-first-path-marker.svg` |
| L0860 | The welcome light | `artwork/artwork/35-onboarding-support/L0860-the-welcome-light.svg` |
| L0861 | The provider threshold | `artwork/artwork/35-onboarding-support/L0861-the-provider-threshold.svg` |
| L0862 | A note on consent | `artwork/artwork/35-onboarding-support/L0862-a-note-on-consent.svg` |
| L0863 | Three stations to the tutor | `artwork/artwork/35-onboarding-support/L0863-three-stations-to-the-tutor.svg` |
| L0864 | Open your reading room | `artwork/artwork/35-onboarding-support/L0864-open-your-reading-room.svg` |
| L0865 | Add the first material | `artwork/artwork/35-onboarding-support/L0865-add-the-first-material.svg` |
| L0866 | A seed in the study path | `artwork/artwork/35-onboarding-support/L0866-a-seed-in-the-study-path.svg` |
| L0867 | The empty command line | `artwork/artwork/35-onboarding-support/L0867-the-empty-command-line.svg` |
| L0868 | The help signal climbs | `artwork/artwork/35-onboarding-support/L0868-the-help-signal-climbs.svg` |
| L0869 | The offline companion | `artwork/artwork/35-onboarding-support/L0869-the-offline-companion.svg` |
| L0870 | Route back to Today | `artwork/artwork/35-onboarding-support/L0870-route-back-to-today.svg` |
| L0871 | The first mail connection | `artwork/artwork/35-onboarding-support/L0871-the-first-mail-connection.svg` |
| L0872 | One choice at the gate | `artwork/artwork/35-onboarding-support/L0872-one-choice-at-the-gate.svg` |
| L0873 | Start with a small note | `artwork/artwork/35-onboarding-support/L0873-start-with-a-small-note.svg` |
| L0874 | The setup tool roll | `artwork/artwork/35-onboarding-support/L0874-the-setup-tool-roll.svg` |
| L0875 | The next chapter opens | `artwork/artwork/35-onboarding-support/L0875-the-next-chapter-opens.svg` |

### 36-app-states-feedback App states & feedback

| ID | Title | File |
| --- | --- | --- |
| L0876 | A bench before the beginning | `artwork/artwork/36-app-states-feedback/L0876-a-bench-before-the-beginning.svg` |
| L0877 | The sand still falls | `artwork/artwork/36-app-states-feedback/L0877-the-sand-still-falls.svg` |
| L0878 | Recover the saved route | `artwork/artwork/36-app-states-feedback/L0878-recover-the-saved-route.svg` |
| L0879 | The pressed return key | `artwork/artwork/36-app-states-feedback/L0879-the-pressed-return-key.svg` |
| L0880 | The sleeping toggle | `artwork/artwork/36-app-states-feedback/L0880-the-sleeping-toggle.svg` |
| L0881 | The ready signal | `artwork/artwork/36-app-states-feedback/L0881-the-ready-signal.svg` |
| L0882 | The next clear step | `artwork/artwork/36-app-states-feedback/L0882-the-next-clear-step.svg` |
| L0883 | A retry at the winch | `artwork/artwork/36-app-states-feedback/L0883-a-retry-at-the-winch.svg` |
| L0884 | Waiting for the source | `artwork/artwork/36-app-states-feedback/L0884-waiting-for-the-source.svg` |
| L0885 | The connection can return | `artwork/artwork/36-app-states-feedback/L0885-the-connection-can-return.svg` |
| L0886 | The first record arrives | `artwork/artwork/36-app-states-feedback/L0886-the-first-record-arrives.svg` |
| L0887 | The empty reader cradle | `artwork/artwork/36-app-states-feedback/L0887-the-empty-reader-cradle.svg` |
| L0888 | A quiet temporary harbor | `artwork/artwork/36-app-states-feedback/L0888-a-quiet-temporary-harbor.svg` |
| L0889 | The chosen control | `artwork/artwork/36-app-states-feedback/L0889-the-chosen-control.svg` |
| L0890 | Signal in the mist | `artwork/artwork/36-app-states-feedback/L0890-signal-in-the-mist.svg` |
| L0891 | The saved backup lamp | `artwork/artwork/36-app-states-feedback/L0891-the-saved-backup-lamp.svg` |
| L0892 | Reroute at the fork | `artwork/artwork/36-app-states-feedback/L0892-reroute-at-the-fork.svg` |
| L0893 | The unfinished weave | `artwork/artwork/36-app-states-feedback/L0893-the-unfinished-weave.svg` |
| L0894 | A little local repair | `artwork/artwork/36-app-states-feedback/L0894-a-little-local-repair.svg` |
| L0895 | A seat for the new intention | `artwork/artwork/36-app-states-feedback/L0895-a-seat-for-the-new-intention.svg` |
| L0896 | The feedback relay | `artwork/artwork/36-app-states-feedback/L0896-the-feedback-relay.svg` |
| L0897 | All signs in alignment | `artwork/artwork/36-app-states-feedback/L0897-all-signs-in-alignment.svg` |
| L0898 | The path opens again | `artwork/artwork/36-app-states-feedback/L0898-the-path-opens-again.svg` |
| L0899 | The last available plan | `artwork/artwork/36-app-states-feedback/L0899-the-last-available-plan.svg` |
| L0900 | Welcome back to the shell | `artwork/artwork/36-app-states-feedback/L0900-welcome-back-to-the-shell.svg` |

### 37-focus-deep-work Focus & deep work

| ID | Title | File |
| --- | --- | --- |
| L0901 | Amber hourglass | `artwork/artwork/37-focus-deep-work/L0901-amber-hourglass.svg` |
| L0902 | Listening cove | `artwork/artwork/37-focus-deep-work/L0902-listening-cove.svg` |
| L0903 | The intention desk | `artwork/artwork/37-focus-deep-work/L0903-the-intention-desk.svg` |
| L0904 | A lamp for one page | `artwork/artwork/37-focus-deep-work/L0904-a-lamp-for-one-page.svg` |
| L0905 | Offline sketchbook | `artwork/artwork/37-focus-deep-work/L0905-offline-sketchbook.svg` |
| L0906 | The rain-window ritual | `artwork/artwork/37-focus-deep-work/L0906-the-rain-window-ritual.svg` |
| L0907 | The telescope session | `artwork/artwork/37-focus-deep-work/L0907-the-telescope-session.svg` |
| L0908 | Tea before the task | `artwork/artwork/37-focus-deep-work/L0908-tea-before-the-task.svg` |
| L0909 | The quiet metronome | `artwork/artwork/37-focus-deep-work/L0909-the-quiet-metronome.svg` |
| L0910 | Beneath the reading canopy | `artwork/artwork/37-focus-deep-work/L0910-beneath-the-reading-canopy.svg` |
| L0911 | The deep-work island | `artwork/artwork/37-focus-deep-work/L0911-the-deep-work-island.svg` |
| L0912 | Focus by candlelight | `artwork/artwork/37-focus-deep-work/L0912-focus-by-candlelight.svg` |
| L0913 | The parked-thought basket | `artwork/artwork/37-focus-deep-work/L0913-the-parked-thought-basket.svg` |
| L0914 | The focus dial | `artwork/artwork/37-focus-deep-work/L0914-the-focus-dial.svg` |
| L0915 | Return to the desk | `artwork/artwork/37-focus-deep-work/L0915-return-to-the-desk.svg` |
| L0916 | A break in the garden | `artwork/artwork/37-focus-deep-work/L0916-a-break-in-the-garden.svg` |
| L0917 | The forest listening post | `artwork/artwork/37-focus-deep-work/L0917-the-forest-listening-post.svg` |
| L0918 | The analogue workbench | `artwork/artwork/37-focus-deep-work/L0918-the-analogue-workbench.svg` |
| L0919 | The night-shift alcove | `artwork/artwork/37-focus-deep-work/L0919-the-night-shift-alcove.svg` |
| L0920 | Three deliberate steps | `artwork/artwork/37-focus-deep-work/L0920-three-deliberate-steps.svg` |
| L0921 | The paper-crane pause | `artwork/artwork/37-focus-deep-work/L0921-the-paper-crane-pause.svg` |
| L0922 | One-tab sanctuary | `artwork/artwork/37-focus-deep-work/L0922-one-tab-sanctuary.svg` |
| L0923 | The writing cabin | `artwork/artwork/37-focus-deep-work/L0923-the-writing-cabin.svg` |
| L0924 | The last page | `artwork/artwork/37-focus-deep-work/L0924-the-last-page.svg` |
| L0925 | A clear surface | `artwork/artwork/37-focus-deep-work/L0925-a-clear-surface.svg` |

### 38-mindful-practices Mindful practices

| ID | Title | File |
| --- | --- | --- |
| L0926 | Breath across still water | `artwork/artwork/38-mindful-practices/L0926-breath-across-still-water.svg` |
| L0927 | A breath between stones | `artwork/artwork/38-mindful-practices/L0927-a-breath-between-stones.svg` |
| L0928 | The bamboo path | `artwork/artwork/38-mindful-practices/L0928-the-bamboo-path.svg` |
| L0929 | The unhurried tea ceremony | `artwork/artwork/38-mindful-practices/L0929-the-unhurried-tea-ceremony.svg` |
| L0930 | Clouds with nowhere to be | `artwork/artwork/38-mindful-practices/L0930-clouds-with-nowhere-to-be.svg` |
| L0931 | A circle of sound | `artwork/artwork/38-mindful-practices/L0931-a-circle-of-sound.svg` |
| L0932 | Room to breathe in the forest | `artwork/artwork/38-mindful-practices/L0932-room-to-breathe-in-the-forest.svg` |
| L0933 | The moon kept in water | `artwork/artwork/38-mindful-practices/L0933-the-moon-kept-in-water.svg` |
| L0934 | An arch of desert quiet | `artwork/artwork/38-mindful-practices/L0934-an-arch-of-desert-quiet.svg` |
| L0935 | The shore at first light | `artwork/artwork/38-mindful-practices/L0935-the-shore-at-first-light.svg` |
| L0936 | Rain resting on a leaf | `artwork/artwork/38-mindful-practices/L0936-rain-resting-on-a-leaf.svg` |
| L0937 | Seven points of warmth | `artwork/artwork/38-mindful-practices/L0937-seven-points-of-warmth.svg` |
| L0938 | The slow spiral garden | `artwork/artwork/38-mindful-practices/L0938-the-slow-spiral-garden.svg` |
| L0939 | Water through the quiet gate | `artwork/artwork/38-mindful-practices/L0939-water-through-the-quiet-gate.svg` |
| L0940 | Crossing the still pond | `artwork/artwork/38-mindful-practices/L0940-crossing-the-still-pond.svg` |
| L0941 | A pause among lavender | `artwork/artwork/38-mindful-practices/L0941-a-pause-among-lavender.svg` |
| L0942 | The hush after snowfall | `artwork/artwork/38-mindful-practices/L0942-the-hush-after-snowfall.svg` |
| L0943 | A whole world in one drop | `artwork/artwork/38-mindful-practices/L0943-a-whole-world-in-one-drop.svg` |
| L0944 | The rhythm of the tide | `artwork/artwork/38-mindful-practices/L0944-the-rhythm-of-the-tide.svg` |
| L0945 | Two notes in the branches | `artwork/artwork/38-mindful-practices/L0945-two-notes-in-the-branches.svg` |
| L0946 | Bells on the veranda | `artwork/artwork/38-mindful-practices/L0946-bells-on-the-veranda.svg` |
| L0947 | A paper crane comes to rest | `artwork/artwork/38-mindful-practices/L0947-a-paper-crane-comes-to-rest.svg` |
| L0948 | The reflection journal | `artwork/artwork/38-mindful-practices/L0948-the-reflection-journal.svg` |
| L0949 | Chambers of a quiet shell | `artwork/artwork/38-mindful-practices/L0949-chambers-of-a-quiet-shell.svg` |
| L0950 | Lanterns after the rain | `artwork/artwork/38-mindful-practices/L0950-lanterns-after-the-rain.svg` |

### 39-botanical-milestones Botanical milestones

| ID | Title | File |
| --- | --- | --- |
| L0951 | The first living root | `artwork/artwork/39-botanical-milestones/L0951-the-first-living-root.svg` |
| L0952 | The unfurling fern | `artwork/artwork/39-botanical-milestones/L0952-the-unfurling-fern.svg` |
| L0953 | The orchid learns the light | `artwork/artwork/39-botanical-milestones/L0953-the-orchid-learns-the-light.svg` |
| L0954 | A branch full of lemons | `artwork/artwork/39-botanical-milestones/L0954-a-branch-full-of-lemons.svg` |
| L0955 | The wide-leaf milestone | `artwork/artwork/39-botanical-milestones/L0955-the-wide-leaf-milestone.svg` |
| L0956 | A constellation of succulents | `artwork/artwork/39-botanical-milestones/L0956-a-constellation-of-succulents.svg` |
| L0957 | The patient little tree | `artwork/artwork/39-botanical-milestones/L0957-the-patient-little-tree.svg` |
| L0958 | Four stems held together | `artwork/artwork/39-botanical-milestones/L0958-four-stems-held-together.svg` |
| L0959 | Turning toward the sun | `artwork/artwork/39-botanical-milestones/L0959-turning-toward-the-sun.svg` |
| L0960 | A ribbon around lavender | `artwork/artwork/39-botanical-milestones/L0960-a-ribbon-around-lavender.svg` |
| L0961 | Magnolia at the open window | `artwork/artwork/39-botanical-milestones/L0961-magnolia-at-the-open-window.svg` |
| L0962 | The layered camellia | `artwork/artwork/39-botanical-milestones/L0962-the-layered-camellia.svg` |
| L0963 | The water garden opens | `artwork/artwork/39-botanical-milestones/L0963-the-water-garden-opens.svg` |
| L0964 | Poppies at their own pace | `artwork/artwork/39-botanical-milestones/L0964-poppies-at-their-own-pace.svg` |
| L0965 | A world under glass | `artwork/artwork/39-botanical-milestones/L0965-a-world-under-glass.svg` |
| L0966 | The softness of cotton | `artwork/artwork/39-botanical-milestones/L0966-the-softness-of-cotton.svg` |
| L0967 | The oak and its beginning | `artwork/artwork/39-botanical-milestones/L0967-the-oak-and-its-beginning.svg` |
| L0968 | Golden fans of ginkgo | `artwork/artwork/39-botanical-milestones/L0968-golden-fans-of-ginkgo.svg` |
| L0969 | A harvest of small berries | `artwork/artwork/39-botanical-milestones/L0969-a-harvest-of-small-berries.svg` |
| L0970 | The maple turns a page | `artwork/artwork/39-botanical-milestones/L0970-the-maple-turns-a-page.svg` |
| L0971 | An olive branch for today | `artwork/artwork/39-botanical-milestones/L0971-an-olive-branch-for-today.svg` |
| L0972 | A flower in the dry season | `artwork/artwork/39-botanical-milestones/L0972-a-flower-in-the-dry-season.svg` |
| L0973 | The air-plant orbit | `artwork/artwork/39-botanical-milestones/L0973-the-air-plant-orbit.svg` |
| L0974 | The waterlily held in glass | `artwork/artwork/39-botanical-milestones/L0974-the-waterlily-held-in-glass.svg` |
| L0975 | A garden of small wins | `artwork/artwork/39-botanical-milestones/L0975-a-garden-of-small-wins.svg` |

### 40-environments-seasons Environments & seasons

| ID | Title | File |
| --- | --- | --- |
| L0976 | The evening observatory | `artwork/artwork/40-environments-seasons/L0976-the-evening-observatory.svg` |
| L0977 | The sunlit archive | `artwork/artwork/40-environments-seasons/L0977-the-sunlit-archive.svg` |
| L0978 | A terrace above the clouds | `artwork/artwork/40-environments-seasons/L0978-a-terrace-above-the-clouds.svg` |
| L0979 | Rain on the glasshouse | `artwork/artwork/40-environments-seasons/L0979-rain-on-the-glasshouse.svg` |
| L0980 | A library in the paper mountains | `artwork/artwork/40-environments-seasons/L0980-a-library-in-the-paper-mountains.svg` |
| L0981 | The coastal compass cabin | `artwork/artwork/40-environments-seasons/L0981-the-coastal-compass-cabin.svg` |
| L0982 | Lanterns along the river | `artwork/artwork/40-environments-seasons/L0982-lanterns-along-the-river.svg` |
| L0983 | The desert astronomy tent | `artwork/artwork/40-environments-seasons/L0983-the-desert-astronomy-tent.svg` |
| L0984 | The winter reading chalet | `artwork/artwork/40-environments-seasons/L0984-the-winter-reading-chalet.svg` |
| L0985 | The midnight rooftop garden | `artwork/artwork/40-environments-seasons/L0985-the-midnight-rooftop-garden.svg` |
| L0986 | A saffron orchard afternoon | `artwork/artwork/40-environments-seasons/L0986-a-saffron-orchard-afternoon.svg` |
| L0987 | The alpine suspension bridge | `artwork/artwork/40-environments-seasons/L0987-the-alpine-suspension-bridge.svg` |
| L0988 | Mist in the bamboo courtyard | `artwork/artwork/40-environments-seasons/L0988-mist-in-the-bamboo-courtyard.svg` |
| L0989 | The lakeside boathouse | `artwork/artwork/40-environments-seasons/L0989-the-lakeside-boathouse.svg` |
| L0990 | The seaside windmill | `artwork/artwork/40-environments-seasons/L0990-the-seaside-windmill.svg` |
| L0991 | The violet planetarium | `artwork/artwork/40-environments-seasons/L0991-the-violet-planetarium.svg` |
| L0992 | The floating map islands | `artwork/artwork/40-environments-seasons/L0992-the-floating-map-islands.svg` |
| L0993 | The coral canyon staircase | `artwork/artwork/40-environments-seasons/L0993-the-coral-canyon-staircase.svg` |
| L0994 | The city at blue hour | `artwork/artwork/40-environments-seasons/L0994-the-city-at-blue-hour.svg` |
| L0995 | The garden under the skylight | `artwork/artwork/40-environments-seasons/L0995-the-garden-under-the-skylight.svg` |
| L0996 | The spring boardwalk | `artwork/artwork/40-environments-seasons/L0996-the-spring-boardwalk.svg` |
| L0997 | The autumn reading station | `artwork/artwork/40-environments-seasons/L0997-the-autumn-reading-station.svg` |
| L0998 | The summer notebook dock | `artwork/artwork/40-environments-seasons/L0998-the-summer-notebook-dock.svg` |
| L0999 | The monsoon study balcony | `artwork/artwork/40-environments-seasons/L0999-the-monsoon-study-balcony.svg` |
| L1000 | The solstice amphitheater | `artwork/artwork/40-environments-seasons/L1000-the-solstice-amphitheater.svg` |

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
- Nothing else was left out.
