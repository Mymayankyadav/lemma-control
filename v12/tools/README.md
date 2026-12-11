# Render tools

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
