# Design and integration

## Choose the appropriate scale

Detailed scenes use a 640 × 480 viewBox and a 4:3 aspect ratio. Use them where the composition has room to be read: onboarding, larger empty states, explanatory cards and feature introductions. Preserve the full composition until a crop has been reviewed.

Compact icons use a 32 × 32 viewBox measured in SVG user units. All 1,000 compact icons recommend a 24 CSS-pixel display width; the per-asset `recommendedSize` records that value. SVG user units, CSS pixels, Android density-independent units and physical screen pixels are different quantities. The gallery also shows 16 px comparisons so dense symbols can be identified before use. A successful 16 px render does not mean every icon is equally readable at that size. Keep the visible symbol and its interactive target as separate sizing decisions.

The reviewed Lemma [IconButton](https://github.com/Mymayankyadav/lemma/blob/b9d2f1c6dd855546a0dccc0b0bb4f334cba530af/src/ui/IconButton.tsx) uses a `size-11` control with a 22 px internal icon. The example below uses a 44 px target. Preserve a comfortably sized target and an accessible button name when integrating these assets.

## Example

```html
<button class="artwork-button" type="button" aria-label="Search">
  <img src="icons/i36-search-filter-sort/I0876-search.svg" width="24" height="24" alt="">
</button>

<img class="feature-art" src="scenes/s01-share-intake/L1001-the-receiving-table.svg"
     width="640" height="480" alt="A sleeve and hand pass a folded document into a broad teal receiving tray. Five file dividers, a stamp and a parcel tag line the raised end of the wooden counter.">
```

```css
.artwork-button {
  inline-size: 44px;
  block-size: 44px;
  display: inline-grid;
  place-items: center;
}
.feature-art {
  display: block;
  max-inline-size: 100%;
  block-size: auto;
}
```

Use an empty image alt when a named control already supplies the meaning. For standalone explanatory artwork, adapt the supplied alt to the surrounding screen. For purely decorative scenes, use an empty alt and keep the actual instructions in accessible interface text. Do not make status or direction depend on color alone.

## Android placement

The reviewed [Android community host](https://github.com/Mymayankyadav/lemma-android/blob/429cc276f88059537002f938bddba5b7af7ef4d5/README.md) bundles the web application in a Capacitor WebView. A selected SVG can be copied into that web asset bundle and referenced with an image path. A separate native drawable integration needs an SVG-capable renderer or a converted resource that has been tested in that environment.

## Native SVG behavior

Each master includes an accessible title and description, an explicit viewBox, asset-prefixed IDs and local paint references. The masters use fixed colors. They do not automatically inherit `currentColor`; edit the fills and strokes deliberately if creating a monochrome or branded derivative.

Using an SVG as an `<img>` keeps its IDs in its own document. When inserting the same SVG inline more than once, namespace its IDs and all references for each instance. The gallery does this for repeated previews. Preserve gradient, clipping and accessibility references when optimizing.

The outer canvas is transparent. Internal paper, glass, landscape and platform shapes are intentional artwork, not a removable flat background. The gallery offers warm paper, white, night and checkerboard backgrounds. Verify a chosen icon against the exact surface and contrast needs of the app screen.

## Find and maintain an asset

Asset IDs stay stable within this volume. The filename is descriptive, while `asset-index.ts` maps each ID to its package path. `manifest.json` records the source context, tags, proposed placement, recommended size and SHA-256 of every SVG. The master package supplies additional documentation; the gallery's own exports supply the chosen artwork and a matching manifest.

The source snapshots identify the code inspected for this commission. A later repository revision may change feature availability. Review Canary and Contract labels when selecting art for those flows.
