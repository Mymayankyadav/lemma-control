# v12 parity map: notes (Step 1)

Companion to `map.md` in this folder: how the map was made, what it does not check, and a one-line-per-family index for filing tasks.

## Method

1. **Frames.** Listed `v12/png/day` and `v12/png/night` at lemma-control assets-v12 172431d6a0: 1,039 PNGs each, the same ids in both, sizes measured from the PNG headers. Joined each id to `v12/data/map.json` for its family, section and device. `map.json` has 24 more ids with no PNG (the 8 superseded v9.4 calendar families); they are not rows. Cross-check with `v12/data/v12-coverage-checklist.csv` (the v9.4 list, 343 families): every checklist family has v12 frames except those 8, and the 40 calendar picks are the only v12 families not on it.
2. **Frame chrome.** Parsed every frame HTML (`v12/frames/day/<id>.html` and `v12/frames/night/<id>.html`): the `data-v12-*` attributes on `<html>`; `header.v12-appbar` (tier, lead, title, parent line, actions); the row under it (tabs, chips, calendar strip, browser row); `nav.v12-nav` and `nav.v12-rail` with the current item; sheet and dialog titles in `.v12-sheet-layer`; full-height sheet tops; page tab and chip rows; artwork ids; the first headings in the viewport. Tab rows and headings marked `data-v12-retired` or `data-v12-hidden` were skipped. Day and night were extracted separately: apart from the mode, the 1,039 pairs are identical.
3. **Spec check.** Checked the extracted chrome against spec §6 and §8: hub bars carry exactly Search, Inbox and More; detail bars Back and at most two actions, never Inbox; focus bars Close and at most one action; exactly one current nav or rail item (none on the Settings stack). No frame breaks these rules.
4. **Real screens.** Core: the route tables (`src/app/routes.tsx`, `src/app/App.tsx`, `src/app/v7/routeScreens.ts`, `src/features/money/Page.tsx`, `src/features/reader/read/routes.tsx`), the v12 chrome (`src/ui/v12/AppBar.tsx`, `src/ui/v8/AppBar.tsx`, `src/app/v7/PageHeaders.tsx`, `src/app/v12/Navigation.tsx`), each feature page, `docs/current/V12.md` and the specs `tests/e2e/v12-golden.spec.ts`, `v12-audit.spec.ts`, `v12-tutor.spec.ts`. Kit: `docs/current/B42.md`, `V12Chrome.kt` and each feature module with its strings. App: `docs/current/A28.md` to `A31.md`, `V12Look.java`, `V12NativeBars.java`, the activities and the manifest; the unmerged A32 branch only for context.
5. **Copy evidence.** Grepped each frame’s headings and sheet titles in the owning repo’s sources to see whether the frame’s sections and titles exist in code; the evidence column quotes the differences found.
6. **Paths.** Every source path cited in the map was checked to exist at the commits listed in `map.md` (core paths exactly; kit and app paths by file name): 829 path references, all found; `V12PaneLook.java` exists only on the unmerged A32 branch and is labelled so.

## What the map does not check

- Nothing was built, run or captured, and no frame was compared with a screenshot. PNGs were measured, not looked at, apart from one spot check.
- **v12 implemented** is a chrome-level judgement (bar, tabs, nav, sheet head, artwork) backed by the repo’s own v12 docs; bodies, spacing, colours and type are unverified until Step 2.
- States that need data (exam countdowns, Drive runs, Health or Usage Access granted, IMSc connected, Money locked) were mapped by code path, not by reaching them.
- Copy checks are grep-based: a heading counted as present if its text appears in the repo’s sources, so a generic heading can match code that renders it elsewhere.

## Things I could not read or do

- `gh` was not signed in (the token was rejected), so no PR, issue or workflow data was read; plain HTTPS `git clone` worked for all four repos.
- `git fetch origin claude/a32-xuuq-walk` failed (exit 128); `claude/a32-xuuq` itself was fetched and read. Nothing else was unreadable.

## Family index (375 families)

Status per size as in `map.md` (— means the family has no frame at that size).

| Family | Section | Repo | Task | Phone | Tablet | Desktop |
|---|---|---|---|---|---|---|
| `today-after` | Today | lemma (core) | VP10 | partly | partly | partly |
| `tasks` | Today | lemma (core) | VP19 | partly | partly | partly |
| `close-day` | Today | lemma (core) | VP10 | partly | partly | partly |
| `today-first-use` | Today | lemma (core) | VP10 | partly | partly | partly |
| `today-capture` | Today | lemma (core) | VP10 | partly | partly | partly |
| `today-morning-brief` | Today | lemma (core) | VP10 | partly | partly | partly |
| `capture-task` | Today | lemma (core) | VP10 | partly | partly | partly |
| `capture-block` | Today | lemma (core) | VP10 | partly | partly | partly |
| `capture-card` | Today | lemma (core) | VP10 | partly | partly | partly |
| `capture-thought` | Today | lemma (core) | VP10 | partly | partly | partly |
| `today-empty` | Today | lemma (core) | VP10 | partly | partly | partly |
| `today-connected` | Today | lemma (core) | VP10 | partly | — | — |
| `today-loading` | Today | lemma (core) | VP10 | partly | partly | partly |
| `today-error` | Today | lemma (core) | VP10 | partly | partly | partly |
| `v9-s06-today-bar` | Today | lemma (core) | VP10 | partly | — | — |
| `navigation-after` | Study | lemma (core) | VP12 | partly | partly | partly |
| `review` | Study | lemma (core) | VP12 | partly | partly | partly |
| `paths` | Study | lemma (core) | VP12 | partly | partly | partly |
| `inbox` | Study | lemma (core) | VP01 | partly | partly | partly |
| `path-new` | Study | lemma (core) | VP12 | partly | partly | partly |
| `path` | Study | lemma (core) | VP13 | partly | partly | partly |
| `checkpoint` | Study | lemma (core) | VP01 | partly | partly | partly |
| `session` | Study | lemma (core) | VP13 | partly | partly | partly |
| `proposal` | Study | lemma (core) | VP12 | partly | partly | partly |
| `review-run` | Study | lemma (core) | VP14 | partly | partly | partly |
| `review-done` | Study | lemma (core) | VP14 | partly | partly | partly |
| `cards` | Study | lemma (core) | VP12 | partly | partly | partly |
| `card` | Study | lemma (core) | VP12 | partly | partly | partly |
| `atlas` | Study | lemma (core) | VP12 | v12 implemented | v12 implemented | v12 implemented |
| `week` | Study | lemma (core) | VP01 | partly | partly | partly |
| `time-log` | Study | lemma (core) | VP16 | partly | partly | partly |
| `practice` | Study | lemma (core) | VP12 | partly | partly | partly |
| `tutor-checkpoint` | Study | lemma (core) | VP14 | v12 implemented | v12 implemented | v12 implemented |
| `focus` | Study | lemma (core) | VP14 | partly | partly | partly |
| `welcome` | Study | lemma (core) | VP14 | partly | partly | partly |
| `pad` | Study | lemma (core) | VP14 | partly | partly | partly |
| `focus-running` | Study | lemma (core) | VP14 | partly | partly | partly |
| `review-round` | Study | lemma (core) | VP14 | partly | partly | partly |
| `review-round-complete` | Study | lemma (core) | VP14 | partly | partly | partly |
| `proposal-compare` | Study | lemma (core) | VP12 | partly | partly | partly |
| `atlas-list` | Study | lemma (core) | VP12 | v12 implemented | v12 implemented | v12 implemented |
| `path-sessions` | Study | lemma (core) | VP13 | partly | partly | partly |
| `path-sources` | Study | lemma (core) | VP13 | partly | partly | partly |
| `path-cards` | Study | lemma (core) | VP13 | partly | partly | partly |
| `path-exam` | Study | lemma (core) | VP13 | partly | partly | partly |
| `inbox-plans` | Study | lemma (core) | VP01 | partly | partly | partly |
| `progress-learning` | Study | lemma (core) | VP16 | partly | partly | partly |
| `pad-library` | Study | lemma (core) | VP14 | partly | partly | partly |
| `path-exam-countdown` | Study | lemma (core) | VP13 | partly | partly | partly |
| `path-exam-setup` | Study | lemma (core) | VP13 | partly | partly | partly |
| `today-exam-countdown` | Study | lemma (core) | VP10 | partly | partly | partly |
| `tutor-exam` | Study | lemma (core) | VP14 | partly | partly | partly |
| `tutor-reading` | Study | lemma (core) | VP14 | v12 implemented | v12 implemented | v12 implemented |
| `review-answer` | Study | lemma (core) | VP14 | partly | partly | partly |
| `review-scratch` | Study | lemma (core) | VP14 | partly | partly | partly |
| `focus-paused` | Study | lemma (core) | VP14 | partly | partly | partly |
| `progress` | Analytics | lemma (core) | VP16 | partly | partly | partly |
| `v92-goals-overview` | Analytics | lemma (core) | VP21 | not started | not started | not started |
| `v92-goals-new` | Analytics | lemma (core) | VP21 | not started | not started | not started |
| `v92-goals-detail` | Analytics | lemma (core) | VP21 | not started | not started | not started |
| `v92-goals-edit` | Analytics | lemma (core) | VP21 | not started | not started | not started |
| `v92-goals-plan` | Analytics | lemma (core) | VP21 | not started | not started | not started |
| `v92-goals-log` | Analytics | lemma (core) | VP21 | not started | not started | not started |
| `v92-goals-history` | Analytics | lemma (core) | VP21 | not started | not started | not started |
| `v92-goals-sources` | Analytics | lemma (core) | VP21 | not started | not started | not started |
| `v92-goals-review` | Analytics | lemma (core) | VP21 | not started | not started | not started |
| `v92-goals-milestones` | Analytics | lemma (core) | VP21 | not started | not started | not started |
| `v92-goals-manage` | Analytics | lemma (core) | VP21 | not started | not started | not started |
| `money-overview` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-unavailable` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-ask` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-accounts` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-account-new` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-account` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-forecast` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-spend` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-review` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-budgets` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-bills` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-rules` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-log` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-entry` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-entry-replace` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-settings` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-import` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-receipt` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-statement` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-decisions` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-wishlist` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-experiments` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-decision` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-payment` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-supply-new` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-supplies` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-shopping-list` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-use-first` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-supply` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-invest` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-look-through` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-goals` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-rebalance` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-tax` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-holding-new` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-invest-import` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-kite` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-plans` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-plan-new` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-plan` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-kite-basket` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-holding` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-goal` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-connections` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-proposal` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-executions` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-execution` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-payees` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-share` | Money | lemma (core) | VP18 | v12 implemented | v12 implemented | v12 implemented |
| `money-decision-fixture` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-statement-fixture` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-supply-history` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-plan-fixture` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-inbox` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-account-created` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-entry-created` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-entry-corrected` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-receipt-verified` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-statement-commit` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-supply-created` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-holding-created` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-invest-import-preview` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-kite-connected` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-chat-permissions` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-proposal-reviewed` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-v7-cash-check` | Money | lemma (core) | VP18 | partly | partly | partly |
| `money-v7-supply-check` | Money | lemma (core) | VP18 | partly | partly | partly |
| `reader-library` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `source-reader` | Reader | lemma (core) | VP13 | partly | partly | partly |
| `source-manager` | Reader | lemma (core) | VP13 | partly | partly | partly |
| `reader-crash-plan` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-explained` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-reading` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-tools` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-original-pdf` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-import` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-empty` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-source-pending` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-marks` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-topology-marks` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-topology-tools` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-previous` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-next` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-topology-previous` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-topology-next` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-contents` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-topology-contents` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-ask` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-ask-reply` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-topology-ask` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-topology-ask-reply` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-plan-new` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `reader-plan-checked` | Reader | lemma (core) | VP15 | not started | not started | not started |
| `source-edit` | Reader | lemma (core) | VP13 | partly | partly | partly |
| `source-checked` | Reader | lemma (core) | VP13 | partly | partly | partly |
| `life` | Life | lemma (core) | VP16 | partly | partly | partly |
| `life-web` | Life | lemma (core) | VP16 | partly | partly | partly |
| `life-memory` | Life | lemma (core) | VP16 | partly | partly | partly |
| `life-mail` | Life | lemma (core) | VP16 | partly | partly | partly |
| `life-money` | Life | lemma (core) | VP16 | partly | partly | partly |
| `life-progress` | Life | lemma (core) | VP01 | partly | partly | partly |
| `life-weekly` | Life | lemma (core) | VP16 | v12 implemented | v12 implemented | v12 implemented |
| `life-today-hidden` | Life | lemma (core) | VP10 | partly | partly | partly |
| `native-phone-data` | Life | lemma-android | VP09 | partly | — | — |
| `native-health-connect` | Life | lemma-android | VP09 | partly | — | — |
| `native-health-privacy` | Life | lemma-android | VP09 | partly | — | — |
| `native-screen-time` | Life | lemma-android | VP09 | partly | — | — |
| `native-imsc-mail` | Life | lemma-android | VP09 | partly | — | — |
| `native-imsc-login` | Life | lemma-android | VP09 | partly | — | — |
| `life-mail-seminar` | Life | lemma (core) | VP16 | partly | partly | partly |
| `life-mail-deadline` | Life | lemma (core) | VP16 | partly | partly | partly |
| `life-mail-delivery` | Life | lemma (core) | VP16 | partly | partly | partly |
| `life-web-collection` | Life | lemma (core) | VP16 | partly | partly | partly |
| `life-memory-edit` | Life | lemma (core) | VP16 | partly | partly | partly |
| `life-memory-saved` | Life | lemma (core) | VP16 | partly | partly | partly |
| `life-memory-dismissed` | Life | lemma (core) | VP16 | partly | partly | partly |
| `native-health-access` | Life | lemma-android | VP09 | partly | — | — |
| `native-health-enabled` | Life | lemma-android | VP09 | partly | — | — |
| `native-screen-time-enabled` | Life | lemma-android | VP09 | partly | — | — |
| `native-imsc-connected` | Life | lemma-android | VP09 | partly | — | — |
| `more` | Browser | lemma (core) | VP01 | partly | partly | partly |
| `browser-open-phone` | Browser | lemma-browser (kit) | VP03 | partly | partly | unclear |
| `native-approval` | Browser | lemma-android | VP07 | partly | partly | unclear |
| `native-payment` | Browser | lemma-android | VP07 | partly | partly | unclear |
| `native-private-tabs` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `native-find` | Browser | lemma-browser (kit) | VP02 | partly | partly | unclear |
| `native-history` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `native-bookmarks` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `native-ask-answer` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-ask-pins` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-browsing-memories` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-memory-categories` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-memory-review` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-drive-setup` | Browser | lemma-android | VP07 | not started | not started | unclear |
| `native-drive-your-turn` | Browser | lemma-android | VP07 | partly | partly | unclear |
| `native-browser-fullscreen` | Browser | lemma-browser (kit) | VP03 | partly | partly | unclear |
| `browser-handoff-sent` | Browser | lemma-browser (kit) | VP03 | — | not started | unclear |
| `native-search-results` | Browser | lemma-browser (kit) | VP02 | v12 implemented | partly | unclear |
| `native-private-home` | Browser | lemma-browser (kit) | VP03 | partly | partly | unclear |
| `native-private-search` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `native-private-results` | Browser | lemma-browser (kit) | VP03 | partly | partly | unclear |
| `native-private-article` | Browser | lemma-browser (kit) | VP03 | partly | partly | unclear |
| `native-private-menu` | Browser | lemma-browser (kit) | VP02 | partly | partly | unclear |
| `native-download-preview` | Browser | lemma-browser (kit) | VP03 | partly | partly | unclear |
| `native-download-nursery` | Browser | lemma-browser (kit) | VP03 | partly | partly | unclear |
| `native-bookmark-folder` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `native-bookmark-reading` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `native-bookmark-edit` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `native-bookmark-edit-nursery` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `native-bookmark-edit-care` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `native-history-empty` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `native-ask-chatgpt` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-ask-chatgpt-answer` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-ask-pinned` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-ask-chatgpt-pinned` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-ask-pins-empty` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-memory-kept` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-memory-rejected` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-memory-saved` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-memory-orchid` | Browser | lemma-browser (kit) | VP05 | not started | not started | unclear |
| `native-drive-tasks` | Browser | lemma-android | VP07 | not started | not started | unclear |
| `native-drive-nursery` | Browser | lemma-android | VP07 | partly | partly | unclear |
| `native-drive-blocked` | Browser | lemma-android | VP07 | partly | partly | unclear |
| `native-drive-stopped` | Browser | lemma-android | VP07 | partly | partly | unclear |
| `native-payment-app` | Browser | lemma-android | VP07 | partly | partly | unclear |
| `native-drive-paid` | Browser | lemma-android | VP07 | partly | partly | unclear |
| `native-order-confirmed` | Browser | lemma-android | VP07 | partly | partly | unclear |
| `native-nursery` | Browser | lemma-android | VP07 | partly | partly | unclear |
| `native-browser-pip` | Browser | lemma-browser (kit) | VP03 | partly | partly | unclear |
| `more-notebook` | Browser | lemma (core) | VP01 | partly | partly | partly |
| `v9-b01-toolbar` | Browser | lemma-browser (kit) | VP02 | v12 implemented | partly | unclear |
| `v9-b02-omnibox` | Browser | lemma-browser (kit) | VP02 | partly | partly | unclear |
| `v9-b03-tab-switcher` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `v9-b04-tab-list-search` | Browser | lemma-browser (kit) | VP04 | not started | — | — |
| `v9-b05-menu` | Browser | lemma-browser (kit) | VP02 | partly | partly | unclear |
| `v9-b06-link-menu` | Browser | lemma-browser (kit) | VP02 | partly | — | — |
| `v9-b07-image-menu` | Browser | lemma-browser (kit) | VP02 | partly | — | — |
| `v9-b08-selection` | Browser | lemma-browser (kit) | VP02 | partly | — | — |
| `v9-b09-translate` | Browser | lemma-browser (kit) | VP03 | partly | — | — |
| `v9-b10-reader-listen` | Browser | lemma-browser (kit) | VP03 | partly | — | — |
| `v9-b11-site-info` | Browser | lemma-browser (kit) | VP02 | partly | partly | unclear |
| `v9-b12-delete-data` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `v9-b13-downloads` | Browser | lemma-browser (kit) | VP04 | not started | not started | unclear |
| `v9-b14-settings-browser` | Browser | lemma-browser (kit) | VP04 | not started | — | — |
| `v9-b15-new-tab` | Browser | lemma-browser (kit) | VP03 | partly | partly | unclear |
| `settings-security` | Security | lemma (core) | VP17 | partly | partly | partly |
| `sign-in` | Security | lemma (core) | VP17 | v12 implemented | v12 implemented | v12 implemented |
| `oauth-consent` | Security | lemma (core) | VP17 | partly | partly | partly |
| `settings-security-granted` | Security | lemma (core) | VP17 | partly | partly | partly |
| `oauth-consent-ready` | Security | lemma (core) | VP17 | partly | partly | partly |
| `oauth-consent-study` | Security | lemma (core) | VP17 | partly | partly | partly |
| `sign-in-provider` | Security | lemma (core) | VP17 | partly | partly | partly |
| `settings-integrations` | Connections | lemma (core) | VP17 | partly | partly | partly |
| `connections` | Connections | lemma (core) | VP17 | partly | partly | partly |
| `settings-integrations-connected` | Connections | lemma (core) | VP17 | partly | partly | partly |
| `settings-integrations-youtube` | Connections | lemma (core) | VP17 | partly | partly | partly |
| `settings-integrations-arxiv` | Connections | lemma (core) | VP17 | partly | partly | partly |
| `settings-integrations-github` | Connections | lemma (core) | VP17 | partly | partly | partly |
| `settings` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-appearance` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-beta` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `kit` | Settings and Appearance | lemma (core) | VP01 | v12 implemented | v12 implemented | v12 implemented |
| `not-found` | Settings and Appearance | lemma (core) | VP01 | v12 implemented | v12 implemented | v12 implemented |
| `settings-study` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-study-advanced` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-tutor` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-data` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-planning` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-advanced` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-reminders` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-subjects` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-tutor-connect` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-capacity` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-study-goal` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-subject-analysis` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-subject-topology` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-subject-algebra` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-subject-new` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-backup` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-capture-token` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `settings-delete` | Settings and Appearance | lemma (core) | VP17 | partly | partly | partly |
| `components-default` | Components | lemma (core) | VP23 | not started | not started | not started |
| `components-pressed` | Components | lemma (core) | VP23 | not started | not started | not started |
| `components-disabled` | Components | lemma (core) | VP23 | not started | not started | not started |
| `components-empty` | Components | lemma (core) | VP23 | not started | not started | not started |
| `components-loading` | Components | lemma (core) | VP23 | not started | not started | not started |
| `components-error` | Components | lemma (core) | VP23 | not started | not started | not started |
| `components-shell` | Components | lemma (core) | VP23 | not started | not started | not started |
| `components-today-feedback` | Components | lemma (core) | VP23 | not started | not started | not started |
| `product-planning-goals` | New suggested features | lemma (core) | VP17 | partly | partly | partly |
| `product-planning-goal-edit` | New suggested features | lemma (core) | VP17 | partly | partly | partly |
| `v9-c01-companion-live` | Companion | lemma-browser (kit) | VP06 | partly | partly | unclear |
| `v9-c02-companion-handoff` | Companion | lemma-browser (kit) | VP06 | partly | partly | unclear |
| `v9-c03-pick-element` | Companion | lemma-browser (kit) | VP06 | partly | — | — |
| `v9-c04-draw` | Companion | lemma-browser (kit) | VP06 | partly | — | — |
| `v9-c05-draw-sent` | Companion | lemma-browser (kit) | VP06 | partly | — | — |
| `v9-c06-claude-marks` | Companion | lemma-browser (kit) | VP06 | partly | — | — |
| `v9-c07-drive-band` | Companion | lemma-android | VP07 | partly | partly | unclear |
| `v9-c08-save-options` | Companion | lemma-browser (kit) | VP06 | partly | — | — |
| `v9-c09-save-streamed` | Companion | lemma-browser (kit) | VP06 | partly | — | — |
| `v9-c10-image-provenance` | Companion | lemma-browser (kit) | VP06 | partly | — | — |
| `v9-c11-image-person` | Companion | lemma-browser (kit) | VP06 | partly | — | — |
| `v9-c12-research-setup` | Companion | lemma-browser (kit) | VP06 | partly | — | — |
| `v9-c13-research-running` | Companion | lemma-browser (kit) | VP06 | partly | — | — |
| `v9-c14-research-report` | Companion | lemma-browser (kit) | VP06 | not started | — | — |
| `v9-c15-tablet-companion` | Companion | lemma-browser (kit) | VP06 | — | partly | — |
| `v9-m01-tutor-docked` | Mini browser | lemma-android | VP08 | not started | — | — |
| `v9-m02-reader-floating` | Mini browser | lemma-android | VP08 | not started | — | — |
| `v9-m03-bubble` | Mini browser | lemma-android | VP08 | not started | — | — |
| `v9-m04-docked-keyboard` | Mini browser | lemma-android | VP08 | not started | — | — |
| `v9-m05-mini-menu` | Mini browser | lemma-android | VP08 | not started | — | — |
| `v9-m06-tablet-side` | Mini browser | lemma-android | VP08 | — | not started | — |
| `v9-m07-desktop-popout` | Mini browser | lemma (core) | VP14 | — | — | partly |
| `v9-s01-lemmabar-empty` | Lemma bar | lemma (core) | VP11 | partly | — | partly |
| `v9-s02-money-answer` | Lemma bar | lemma (core) | VP11 | partly | — | — |
| `v9-s03-saved-links` | Lemma bar | lemma (core) | VP11 | partly | — | — |
| `v9-s04-command` | Lemma bar | lemma (core) | VP11 | partly | — | — |
| `v9-s05-answer` | Lemma bar | lemma (core) | VP11 | partly | — | — |
| `v92-mindful-library` | Mindfulness | lemma (core) | VP22 | not started | not started | not started |
| `v92-mindful-setup` | Mindfulness | lemma (core) | VP22 | not started | not started | not started |
| `v92-mindful-narration` | Mindfulness | lemma (core) | VP22 | not started | not started | not started |
| `v92-mindful-player` | Mindfulness | lemma (core) | VP22 | not started | not started | not started |
| `v92-mindful-paused` | Mindfulness | lemma (core) | VP22 | not started | not started | not started |
| `v92-mindful-transcript` | Mindfulness | lemma (core) | VP22 | not started | not started | not started |
| `v92-mindful-reflection` | Mindfulness | lemma (core) | VP22 | not started | not started | not started |
| `v92-mindful-history` | Mindfulness | lemma (core) | VP22 | not started | not started | not started |
| `cal10-01-day-plan-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-02-rolling-three-days-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-03-week-board-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-04-month-overview-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-05-agenda-c` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-06-jump-to-date-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-07-create-block-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-08-move-block-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-09-resize-duration-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-10-duplicate-block-b` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-11-delete-undo-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-12-repeat-pattern-d` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-13-recurring-edit-scope-b` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-14-block-details-b` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-15-task-inbox-placement-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-16-morning-planning-b` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-17-provisional-timeboxing-a` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-18-batch-study-slot-c` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-19-split-long-task-e` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-20-weekly-objective-allocation-a` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-21-energy-budget-a` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-22-protect-recurring-focus-a` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-23-replan-interruption-c` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-24-live-focus-session-b` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-25-shutdown-carryover-b` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-26-estimate-actual-review-a` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-27-exam-study-cadence-e` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-28-resolve-conflicts-d` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-29-find-shared-time-b` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-30-scheduling-poll-a` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-31-booking-availability-b` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-32-time-zones-b` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-33-travel-buffers-b` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-34-sources-sharing-d` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-35-sync-recovery-b` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-36-calendar-search-a` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-37-working-hours-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
| `cal10-38-invitation-rsvp-c` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-39-calendar-reminders-a` | Calendar (v10 picks) | lemma (core) | VP20 | not started | not started | not started |
| `cal10-40-empty-calendar-a` | Calendar (v10 picks) | lemma (core) | VP19 | partly | partly | partly |
