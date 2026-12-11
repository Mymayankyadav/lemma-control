# Lemma v11 assets

Owner's v11 redesign, 11 December 2026. Imported by Control from the Owner's Drive folder "Lemma redesign v2 / v11" and from two source packages there. The plan and the board tasks (V11-01 to V11-10) are on lemma-control main in `plan/v11/`.

- `screens/`: the v11 reference screens, phone 390 × 844, day. They are the targets for V11 tasks.
  - `00-overview.png`: all 13 screens.
  - `00-header-system.png`: AppBar tiers, mark, tabs, calendar strip, tablet rail, night, do and don't.
  - `00-audit.png`: the v9.4 header audit.
  - `01` to `08`: app screens.
  - `c1` to `c5`: calendar views.
- `lemma-mark.svg`: the 28 px mark as an SVG path (day colours; night values in its comment).
- `artwork/`: from `lemma-artwork-1000.zip` (1,000 SVGs in 40 collections, made new for Lemma; see `PROVENANCE.md`).
  - `manifest.json` and `manifest.csv`: the full catalogue (ID, title, description, alt, category, tags).
  - `INTEGRATION.md` and `ART-DIRECTION.md`.
  - `svg/`: 51 SVGs, L0001 to L0028 plus every ID in the plan's placement map. Ask Control for any other ID; the full set is not published here.
- `calendar-v10/`: from `lemma-calendar-v10-complete-2026-12-10.zip`, without its two 24 MB review decks and its v9.3 input copy.
  - `RECOMMENDED-ROUTE.md` and `.json`: the pick for each of the 40 concepts.
  - `frames/day/` and `frames/night/`: every variant as a page for phone, iPad and web. Open a page through a static server, for example `npx serve v11/calendar-v10`, then `/frames/day/cal10-01-day-plan-a-phone.html`.
  - `frames/thumbnails/`: the recommended variants only.
  - `research/`: the decision guide and variant matrix.

Sample data only: no real accounts or people.
