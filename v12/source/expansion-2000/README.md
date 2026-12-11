# Lemma — The Expanded Atelier

**1,000 additional scene illustrations and 1,000 compact icons**, referenced to Lemma, Lemma Android and Lemma Browser.

This volume extends the original 1,000-scene collection. It contains 2,000 new native SVG files organized into 80 collections of 25 assets. The earlier collection remains a separate volume.

## Start here

Open **lemma-expansion-gallery.html** in a current desktop or mobile browser. Download the HTML from Drive before opening it: Drive's document preview does not run the complete interactive gallery. The gallery is self-contained and works offline; its artwork, styles and scripts are embedded, with no remote font or runtime dependencies.

Switch between scenes and compact icons, search by feature or ID, filter by app reference or collection, compare backgrounds, and inspect icons at actual 16, 24, 32, 48 or 64 CSS pixels. Asset details include source links, proposed placement and recommended display size. Favorites are stored locally when the browser permits it. Select individual assets or a page to download a smaller ZIP, or download all 2,000 SVGs directly from the gallery.

## What's included

| File or folder | Purpose |
|---|---|
| START-HERE.md | Curated scene/icon pairs for 30 screen moments, plus shared-control suggestions |
| placement-picks.json | Machine-readable version of the curated starting points |
| scenes/ | 1,000 detailed compositions, L1001–L2000, viewBox 0 0 640 480 |
| icons/ | 1,000 compact symbols, I0001–I1000, viewBox 0 0 32 32 |
| lemma-expansion-gallery.html | One complete offline gallery |
| previews/lemma-expansion-atlas.pdf | Searchable collection atlas with native vector previews |
| previews/lemma-expansion-preview.jpg | Curated overview of the artwork |
| manifest.json | All 2,000 metadata records and asset hashes |
| scene-manifest.json / icon-manifest.json | Separate metadata catalogues |
| catalogue.csv | Spreadsheet-friendly asset inventory |
| collections.json / collections.csv | All 80 collections and ID ranges |
| source-references.csv | Per-asset pinned source paths, symbols and reasoning |
| repository-snapshots.json | The three reviewed repository revisions |
| asset-index.ts | Typed ID-to-path mapping for integration |
| DESIGN-AND-INTEGRATION.md | Sizing, accessibility and implementation guidance |
| SOURCE-AND-GAP-GUIDE.md | Coverage map and source-status interpretation |
| QA-REPORT.md | Verification results and practical limits |
| SHA256SUMS.txt | Checksums of the package files |

## Visual approach

The scenes use a shared world of paper, wood, glass, botanical details, tools and small architectural settings. Feature-specific mechanisms carry the meaning: evidence balances, shared-interval rulers, typed intake trays, anchored reading slips, origin-permission shutters, research instruments and verified transfer benches. The compact set uses simpler silhouettes, open contours and contrasting accents suited to controls and small areas.

All masters are real SVG geometry. They contain no embedded raster images, font-dependent visible text, scripts, external assets or animation. A transparent outer canvas allows placement on app surfaces; intentional paper, landscape and platform shapes inside a scene remain part of the composition.

## References and use

Every asset describes a proposed placement. Implemented, Canary, Contract and Planned refer to the reviewed source at its recorded commit; they are not a guarantee of shipping behavior in another build. Shared UI control symbols use existing reusable components as context. Read the individual record when a specific feature state matters.

Start with the gallery, choose an asset, then use its original file from scenes/ or icons/. The master ZIP also includes this guide and the catalogues; gallery-generated ZIPs contain the selected SVG files and their metadata.
