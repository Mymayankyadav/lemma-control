# Lemma v12

The v12 redesign as full mockup frames: every v9.4 screen rebuilt on one header, one navigation and one design language, with the calendar v10 recommended picks in place of the old calendar views, on phone, tablet and desktop, in day and night. Built by the v12 design helper on 11 December 2026 from `v12/source`; collected, checked and committed here by Control.

## Start here

1. `docs/v12-plan.md`: the plan for coding agents (what is in the package, how to build from a frame, rules that must not drift, suggested order of work).
2. `docs/v12-spec.md`: the header, navigation and design-language spec (tokens, type, spacing, icons, logo, the four bar tiers, rows under the bar, bottom navigation and rails, sheets, artwork, the picture-header rule, accessibility, calendar, day and night).
3. `previews/key-*.png`: ten key-screen boards (hubs, header tiers, the picture-header fix, calendar, Money, browser, tablet and desktop in day and in night, artwork in settings, settings with sign-in and review).
4. `docs/control-coverage-check.md`: Control's independent coverage check (below in short).

## Folders

| Path | What |
|---|---|
| `frames/day/`, `frames/night/` | every v12 frame as one static HTML file: 1,039 frames per mode (`<id>-phone`, `-ipad`, `-web`; ids keep the v9.4 ids, calendar picks are `cal10-NN-...`) |
| `frames/styles/`, `frames/assets/art/` | the styles the frames load (v9.4 and calendar v10 styles with viewport units rewritten, and `v12.css`, the v12 shell) and the 14 artwork scenes |
| `frames/index.html` | browsable index of every frame by section |
| `png/day/`, `png/night/` | every frame rendered to PNG at 1x (256 colours), named like the frame |
| `previews/` | the ten key boards and two contact sheets per section (`section-NN-<section>-phone.png`, `-tablet-desktop.png`) |
| `docs/` | spec, plan, consistency audit (`.md`, per-frame `.csv`), coverage sheet (`v12-coverage.csv`: every v9.4 screen to its v12 frames), fixes log, and Control's coverage check |
| `data/` | the generator's map, jobs, report and audit results, and the old-header extraction |
| `tools/` | the generator, audit, render and packing scripts (how to run them: `docs/v12-plan.md` section 5), plus Control's render, icon-guide and coverage scripts (`tools/README.md`) |
| `source/` | the inputs: v9.4, calendar v10, artwork, the 1,000-scene expansion and 1,000 icons, v11 (`source/INDEX.md`) |
| `renders-test/` | the helper's first test batch (before the consistency pass); superseded by `png/` |
| `work/` | the packages exactly as uploaded to Drive, with sizes and sha256 (`work/README.md`) |

**Open a frame:** serve this folder (for example `npx serve v12`) and open `/frames/index.html`, or open a frame from disk. Keep `frames/` whole: frames load `../styles/` and `../assets/`. The `<html>` element of each frame names its device, mode, tier (`hub`, `detail`, `focus`, `sheet`), navigation kind and stack.

**Light checkout:** this branch is large (`source/` is about 700 MB and `frames/` about 340 MB). For the design without the frames: `git clone --filter=blob:none --sparse -b assets-v12 <repo> && cd lemma-control && git sparse-checkout set v12/docs v12/previews v12/png`.

## Coverage (Control's check)

- 343 v9.4 screen families and the 40 calendar picks (383 in all): 1,063 expected frames (943 v9.4, 120 calendar).
- 1,039 v12 frames, each in day and night, each with a day and a night render. The other 24 are the old v9.4 calendar views, each superseded by a named calendar v10 pick (listed in the check).
- No gaps. Every style, art and font reference resolves inside `frames/`; no frame loads anything from the network; no file is over 50 MB.
- Consistency audit: all 2,078 frames (1,039 x 2 modes) pass every check of the spec; none failed to load.

**Follow-ups (not gaps):** renders are 1x (render at 2x from the frames for pixel work); the 1,000 Lemma icons in `source/icons/` are not used in the frames yet (the chrome uses the v12 icon set of spec section 4); build the calendar from the v10 picks, not the superseded views.
