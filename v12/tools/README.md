# Tools

Two kinds of script live here: the v12 generator from the design package (below, last section) and Control's own render, icon-guide and coverage scripts.

## Control's render tool

`render-frames.mjs` renders static HTML frames to images with Playwright's Chromium. Network requests other than `file://` and `data:` are blocked.

```sh
node render-frames.mjs jobs.json   # CONC=8 for eight pages at once
```

`jobs.json` is a list of `{ "src": "/abs/frame.html", "out": "/abs/out.png", "w": 390, "h": 844, "scale": 2 }`. Optional: `type` (`png` or `jpeg`), `quality`, `fullPage`, `settle` (ms to wait after fonts load), `waitFor` (a JS expression to wait for).

Control's settings for v12 frames: `*-phone.html` at 390 × 844, scale 2; `*-ipad.html` at 1180 × 820, scale 1; `*-web.html` at 1280 × 800, scale 1; viewport only, after `load` and `document.fonts.ready`; then WebP (quality 85 for helper batches).

`make-icon-guide.py` makes `v12/source/icons/`: the eight icon contact sheets (every icon at 32 px on the day page `#faf9f5` and the night page `#262624`), `icons-by-section.csv`, `icons-low-contrast.csv` and the README.

```sh
python3 -I make-icon-guide.py html --src v12/source --tmp /tmp/icons   # writes the sheet pages and jobs.json
node render-frames.mjs /tmp/icons/jobs.json
python3 -I make-icon-guide.py post --src v12/source --tmp /tmp/icons   # WebP sheets, CSVs, README
```

## Control's coverage check

`coverage-check.py` checks a v12 package against `v12/source`: every v9.4 frame (from `v9.4/organisation.json`) and every calendar v10 pick (from `calendar-v10/RECOMMENDED-ROUTE.json`) has a frame in day and night (or a note in the package's coverage sheet), a render, resolvable links and no network references; it also lists the documents found and any file over 50 MB.

```sh
python3 -I coverage-check.py v12/source v12 /tmp/cov   # writes coverage-check.md and coverage-check.csv
```

Its result for the final package is `v12/docs/control-coverage-check.md` and `.csv`.

## The v12 generator (from the design package)

The other scripts here came with the v12 package: `prep_styles.py`, `v12_map.py`, `build_jobs.py`, `v12_chrome.py`, `v12_icons.py`, `v12.css`, `v12_transform.js`, `transform.mjs`, `audit_jobs.py`, `evalrun.mjs`, `v12_audit.js`, `audit_report.py`, `coverage.py`, `index_page.py`, `mkjobs_render.py`, `render.mjs`, `quantize.py`, `keys_manifest.py`, `keys.py`, `contact.py`, `sheet.py`, `pack.py`, and the inspection helpers `artscan.py`, `calinv.js`, `domsnap.mjs`, `inv.js`, `oldheaders.py`, `outline2.py`. How to run them, in order, is in `v12/docs/v12-plan.md` section 5. The frames are generated: change the generator and run it again rather than editing frame files.
