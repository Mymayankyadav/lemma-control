# Lemma - The Artwork Atelier

**1,000 original, editable SVG illustrations in 40 collections of 25.**

Created around the screens and visual world of the supplied Lemma V9.3 reference. The collection covers learning, mathematical subjects, reading, daily planning, money, browsing, research, life, privacy, connections, app settings, feedback states, focus, mindfulness, botanical milestones, and seasonal environments.

## Start here

1. Open `lemma-artwork-gallery.html` in a modern browser. The entire gallery is contained in this one file and works offline after download.
2. Search by feature, object, title, mood, asset ID, or source screen-family key. Browse a collection, choose an app area, or use the screen picker for recommendations tied to any of the 343 source screen families.
3. Open an artwork to inspect its description, suggested placement, and transparent preview. Download its SVG or copy the complete source.
4. Use the selection squares to build a custom ZIP. The heart keeps favorites in the current browser when local storage is available.
5. For direct integration, take the SVG from `artwork/<collection>/`. The catalogue and screen-coverage files supply descriptions, alt text, and placement suggestions.

If viewing this package through a file hosting service, download the HTML before opening it; a hosted preview may show the file without running its gallery interface. The SVG files also open individually in browsers and vector editors.

## What is included

| File or folder | Purpose |
|---|---|
| `artwork/` | Exactly 1,000 native SVG files, organized in 40 named folders. |
| `lemma-artwork-gallery.html` | Self-contained searchable gallery with 48 artworks per page, favorites, multiselect, preview backgrounds, individual SVG download, and ZIP export. |
| `manifest.json` and `manifest.csv` | Complete asset catalogue with IDs, paths, titles, descriptions, alt text, tags, app areas, source screen families, placements, file sizes, and SHA-256 checksums. |
| `screen-coverage.json` and `screen-coverage.csv` | Suggested placements for all 343 source screen families, including 1-3 artwork choices and a rationale for each. |
| `collections.json` and `collections.csv` | Compact index of all 40 collections and their ID ranges. |
| `previews/lemma-artwork-atlas.pdf` | Forty-page printable atlas with all 1,000 artworks labeled. The atlas uses raster previews; the editable originals are the SVG files. |
| `previews/collection-preview.jpg` | Curated sixteen-scene preview for quickly seeing the collection's range. |
| `INTEGRATION.md` | A forty-scene starting selection plus practical guidance for placement, sizing, accessibility, SVG IDs, loading, and customization. |
| `integration/artwork.css` | Optional starting classes for responsive artwork sizing. |
| `ART-DIRECTION.md` | Palette, visual principles, collection logic, and composition guidance. |
| `PROVENANCE.md` | The supplied reference and how it informed this collection. |
| `QUALITY-REPORT.md` and `verification/` | Scope and results of structural, render, catalogue, gallery, and packaging checks. |
| `SHA256SUMS.txt` | Checksums of the delivered package contents. |

## Artwork format

- Canvas: `640 x 480`, with `viewBox="0 0 640 480"`.
- Transparent outer canvas, with contained illustrated grounds or scenery where appropriate.
- Native vector paths, shapes, gradients, and groups. No embedded bitmap images or remote asset dependencies.
- Unique asset IDs from `L0001` through `L1000`; descriptive filenames retain these IDs for stable referencing.
- Each SVG contains a title and description. Each catalogue record also includes contextual alt text.
- Distinct subjects and compositions. Related artworks intentionally share a visual vocabulary and reusable drawn objects.

## How the source mapping works

The 343 source screen families are mapped as **placement suggestions**. The map explains when an artwork can be a hero, feature card, empty state, small optional header, or a related parent-screen illustration. It does not change application code or imply that the artwork has already been integrated.

Dense forms, account reviews, permission prompts, and transaction screens generally use restrained optional placement. Reading, practice, research, discovery, and reflection screens have room for larger scene artwork. Keep the actual task, data, and controls visible and separate.

## Collections

| No. | Collection | Asset range | Count |
|---|---|---|---:|
| 01 | Study workspace | L0001 - L0025 | 25 |
| 02 | Learning paths | L0026 - L0050 | 25 |
| 03 | Textbooks & reading | L0051 - L0075 | 25 |
| 04 | Annotations & notes | L0076 - L0100 | 25 |
| 05 | Flashcards & recall | L0101 - L0125 | 25 |
| 06 | Practice problems | L0126 - L0150 | 25 |
| 07 | Tutors & explanations | L0151 - L0175 | 25 |
| 08 | Exams & checkpoints | L0176 - L0200 | 25 |
| 09 | Mathematical analysis | L0201 - L0225 | 25 |
| 10 | Topology | L0226 - L0250 | 25 |
| 11 | Linear algebra | L0251 - L0275 | 25 |
| 12 | Mathematical foundations | L0276 - L0300 | 25 |
| 13 | Today & daily rhythm | L0301 - L0325 | 25 |
| 14 | Calendar & planning | L0326 - L0350 | 25 |
| 15 | Tasks & capture | L0351 - L0375 | 25 |
| 16 | Goals & habits | L0376 - L0400 | 25 |
| 17 | Analytics & progress | L0401 - L0425 | 25 |
| 18 | Money & accounts | L0426 - L0450 | 25 |
| 19 | Budgets & bills | L0451 - L0475 | 25 |
| 20 | Transactions & receipts | L0476 - L0500 | 25 |
| 21 | Investments & portfolio | L0501 - L0525 | 25 |
| 22 | Decisions & forecasts | L0526 - L0550 | 25 |
| 23 | Supplies & shopping | L0551 - L0575 | 25 |
| 24 | Money handoffs | L0576 - L0600 | 25 |
| 25 | Browser discovery | L0601 - L0625 | 25 |
| 26 | Tabs & navigation | L0626 - L0650 | 25 |
| 27 | Bookmarks & collections | L0651 - L0675 | 25 |
| 28 | Downloads & media | L0676 - L0700 | 25 |
| 29 | Privacy & security | L0701 - L0725 | 25 |
| 30 | Companion research | L0726 - L0750 | 25 |
| 31 | Life mail | L0751 - L0775 | 25 |
| 32 | Memory & reflection | L0776 - L0800 | 25 |
| 33 | Connections & sync | L0801 - L0825 | 25 |
| 34 | Settings & personalization | L0826 - L0850 | 25 |
| 35 | Onboarding & support | L0851 - L0875 | 25 |
| 36 | App states & feedback | L0876 - L0900 | 25 |
| 37 | Focus & deep work | L0901 - L0925 | 25 |
| 38 | Mindful practices | L0926 - L0950 | 25 |
| 39 | Botanical milestones | L0951 - L0975 | 25 |
| 40 | Environments & seasons | L0976 - L1000 | 25 |

## Gallery controls

Search terms are combined: entering `pond pause` looks for both words. An exact asset ID is the quickest way to find a file referenced by the placement guide. Favorites and the selected preview background are stored in this browser when storage is available; they are not uploaded anywhere. Selections persist while browsing pages and filters during the current session.

Choosing a source screen resets the current search, collection, app-area and favorites-only filters so its complete recommendation list is visible. Saved favorites and the current selection are kept. Clear screen removes only that screen filter.

The gallery's ZIP exports contain the chosen SVGs, their `manifest.json`, and a short README. This supplied master ZIP additionally contains the gallery, screen guide, atlas, full documentation, and verification reports.

Keyboard: `/` focuses search; `Esc` closes a dialog; left and right arrows move through the current artwork results. Standard Tab navigation reaches gallery controls and stays inside an open dialog.
