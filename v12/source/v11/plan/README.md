# v11: header, logo, artwork and calendar (Control notes)

The Owner sent the v11 redesign to Control on 11 Dec 2026 (from the design chat: "ready for you to plan and build"). `lemma-v11-plan.md` and `lemma-v11-result-summary.md` are the design chat's files, unchanged.

## Where things are

- Reference screens, the mark, artwork and the calendar v10 frames: branch `assets-v11`, folder `v11/` (https://github.com/Mymayankyadav/lemma-control/tree/assets-v11/v11). See its README.
- Board tasks: V11-01 to V11-09 (wave 10, repo `lemma`); specs in `specs/V11-*.md`.

## What Control could open that the design chat could not

The design chat hit a 10 MB download limit. Control downloaded the packages in full:
- **Artwork** (`lemma-artwork-1000.zip`): the full catalogue (`manifest.json`, with alt text) and the 51 SVGs the plan names are on `assets-v11`.
- **Calendar v10** (`lemma-calendar-v10-complete-2026-12-10.zip`): all 200 variant pages and `RECOMMENDED-ROUTE.md`, which gives one pick for each of the 40 concepts. For the five core views it recommends 01 Day A "Time marks", 02 Rolling three days A "Three columns", 03 Week A "Weekly grid", 04 Month A "Month pages", 05 Agenda C "Free intervals" and 07 Create A "Paint time". These are close to v11's C1 to C5 picks.
- Not imported: the v9.4 package (100 MB). Ask Control for anything from it.

## Decisions (Control, 11 Dec 2026)

- **Flag:** `v11Look`. Off by default and on in `betaDefaults`; it takes effect only with `v8Look` on, because v11 builds on the v8 components (OS-L50). With it off, nothing changes.
- **Goldens:** v11 captures go to `docs/v7/golden-candidates/v11/` for the Owner's approval. `docs/v7/golden/` is never changed.
- **V11-10** (calendar re-pick) is not on the board. It waits for the Owner to compare C1 to C5 with the v10 recommended route; the strip and the header stay as v11 defines them either way.
- **Order:** 01, 02, 03, 05, then 04a to 04d, 06, 07, 08, 09. `needs` on the board encodes it.
