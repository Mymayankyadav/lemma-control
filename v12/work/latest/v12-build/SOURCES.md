# v12 build: sources and checkpoint notes

Checkpoint: 1 (scripts and derived data only, no frames yet).

Inputs (read only):
- Repo branch assets-v12 at commit 3c3eb76 ("v12: renders of the helper's test batch (240 frames) and the render script").
  - v12/source/v9.4/frames/{day,night}/*.html and ../styles/ (943 frames per mode, 343 families)
  - v12/source/v11/ (header system, tokens, artwork rules)
  - v12/source/calendar-v10/ (40 concepts x 5 variants; recommended picks in RECOMMENDED-ROUTE.json)
  - v12/source/artwork/ (1,000 scenes), v12/source/expansion-2000/ (1,000 icons)
  - v12/source/v12-coverage-checklist.csv
- Drive v12 folder: only 00-render-requests with v12-test-batch.tar.xz (helper's 240-frame test batch).

Layout of this pack:
- scripts/  generator, transform, audit and render scripts (Node + Python, run Python with -I)
- data/     derived data (inventory of every v9.4 frame, old header extraction, job lists)

Tooling: Chromium 158 via @sparticuz/chromium + playwright-core 1.63 (npm), Node 22, Python 3 with lxml.
