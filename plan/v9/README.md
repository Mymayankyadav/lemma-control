# Lemma v9 plan: Chrome-grade browser, browsing with Claude, mini browser, Lemma bar

> **Control, 8 Dec 2026:** this is the v9 plan as published for **Beta 2** (DECISIONS.md BETA2, D27 to D35). The images (`mockups/png/`, `v8-reference/screens/`, `v8-reference/areas/`) are on the branch [`assets-v9`](https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9) under the same paths, so the foreman's checkout of main stays small. The planner's draft specs and board are in `drafts/`; the published specs are in `specs/` and the board in `board/tasks.yaml`. The mini browser task the plan calls A22 is **A24** (A22 was already taken), and the redesign tasks RC0 to RC8 are **OS-L50 to OS-L58**.

**8 December 2026 · for Mayank and Control.** This is a plan only: no repository was changed. Open `index.html` for the readable version (it works offline on the phone), or read the Markdown files in order.

**Three layers.** The **current app** has the v7 interface and the B7/BF1 browser shell. **v8** is a design proposal that has not shipped. **v9** is this plan. Wherever this plan keeps or refers to a v8 screen, `10-v8-reference.md` lists it with its image (in `v8-reference/`), what v9 does with it, and the document or task that specifies it.

## Read in this order

1. [00 · What you asked for, and how this plan answers it](00-brief.md): start here (5 min)
2. [10 · The v8 screens: what they are and how v9 uses them](10-v8-reference.md): v8 is a proposal, not the current app; every v8 family with its image and v9 status
3. [09 · Roadmap, tasks and decisions](09-roadmap-tasks.md): the decisions you need to make (D27–D35) and the 22 tasks
4. [03 · The browser at Chrome parity](03-browser-chrome-parity.md)
5. [04 · Browsing together with Claude](04-ai-cobrowsing.md): Companion, Draw to ask, Claude's marks, Save options, image provenance, research
6. [05 · The mini browser](05-mini-browser.md)
7. [06 · The Lemma bar](06-lemma-bar.md)
8. [01 · Every non-frozen screen, reviewed](01-screen-review.md) and [02 · Chrome parity checklist](02-chrome-parity.md) (all 170 Must features mapped)
9. [07 · Architecture, contracts and data](07-architecture-contracts-data.md) and [08 · Security and privacy](08-security-privacy.md): for builders and reviewers
10. [Sources and method](SOURCES.md)

## What is in the package

| Folder | Contents |
|---|---|
| `*.md` | The plan (00–10), SOURCES |
| `index.html`, `site/` | The same documents as HTML pages, readable on a phone |
| `mockups/` | 44 v9 concept screens: `index.html` (gallery), `png/` (day and night renders at 2×), `screens/` (HTML sources), `assets/` (kit: CSS, icons, fonts), `render.mjs` |
| `specs/` | 22 planner-draft specs in lemma-control's format (OS-L43–OS-L49, B28–B40, A24–A23), with an index |
| `v8-reference/` | The v8 proposal, for reference: `screens/` (one phone image per family, day and night), `areas/` (contact sheets by area), `visual/` (v8's CSS with the exact tokens) |
| `board/` | `tasks-v9.yaml`, a draft board fragment for Control |
| `reviews/` | The per-area screen reviews and the Chrome feature list they were built from (see `reviews/README.md`) |
| `tools/build_site.py` | Rebuilds `index.html`, `site/` and the gallery from the Markdown (Python 3, no packages) |

## The plan in six lines

1. **The browser behaves like Chrome:**
   - omnibox with suggestions as you type
   - Forward and Reload in one tap
   - tab groups and swipe-to-close with Undo
   - long-press menus
   - translate, reader view, listen, zoom and PDF
   - site permissions, and clearing data by time range
2. **Claude browses with you.** A Companion that never hides the page. You can share a selection, a piece of the page, an image or a video moment. Draw to ask; Claude points back with marks.
3. **Help with hard cases, within clear limits.** Save options for media (legitimate routes only), *Where is this image from?* (no face recognition), and research runs that end in a cited report in your Reader.
4. **A mini browser** that floats or docks under the tutor or the Reader, and keeps your tabs.
5. **The Lemma bar searches everything:** web, money answers, saved links, all your Lemma items, commands and maths, with Ask always last.
6. **The other screens.** The 246 non-frozen screen families get concrete fixes (48 px targets, Undo, less chrome, search). Because v8 never shipped, RC0 first brings the v8 look to the app and B40 brings it to the existing browser screens; RC1–RC8 then apply the fixes.

## How the package is split

The whole package is about 71 MB. As one zip it was too large for the Drive connector to take from this session, so it comes as several smaller zips named `lemma-v9-plan-2026-12-08-partNN-….zip`.

- Each part unzips into the same `lemma-v9-plan/` folder. Unzip all of them into one place to rebuild the whole package.
- **Part 01** holds every document, spec, the board fragment, the HTML site and the mockup sources, and is enough to read the plan.
- The other parts add the mockup renders (`mockups/png/`) and the v8 reference images (`v8-reference/screens/`, `v8-reference/areas/`). Without them the pages still open, but their pictures are missing.

## Sharing note

You set `lemma-v8-complete-archive.zip` to "anyone with the link" so it could be downloaded. You can set it back to Restricted.
