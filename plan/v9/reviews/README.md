# Reviews: what these files are

These are the raw review notes this plan was built from. The plan documents (`01`–`10`) are the decisions. These files are the evidence and the detail behind them. Builders of the RC (redesign) tasks use the area review as the fix list for each v8 family (`10-v8-reference.md` §2).

| File | What it is | How it was made |
|---|---|---|
| `browser.md` | Browser and Claude: 61 v8 screen families, one section each, with findings, Chrome gaps and fixes | A reviewer agent read the v8 day captures (night for 8 families; wide only for the two hand-off screens) |
| `money.md` | Money: per-family findings and fixes | A reviewer agent, from the v8 captures |
| `reader.md` | Reader and Notebook: per-family findings and fixes | A reviewer agent, from the v8 captures |
| `settings-security-connections.md` | Settings, Security and Connections: per-family findings and fixes | A reviewer agent, from the v8 captures |
| `life-today-components-suggested.md` | Life, the non-frozen Today parts, shared components and the v8 "Suggested" screens (46 families) | A reviewer agent, from the v8 captures |
| `chrome-features.md` | 511 Chrome features in 22 areas, with platforms, a priority (Must, Should, Could, Skip) and the GeckoView route | A research agent compiled it from knowledge. **It was not checked against Chrome's release notes.** Rows marked (?) are uncertain 2025–26 features. `02-chrome-parity.md` maps every Must row to Lemma |

## How to read them

- They review the **v8 images**, which are a proposal and not the current app (`10-v8-reference.md` §1). A finding such as "the × is 20 px" is about the v8 layout.
- The rubric is U1–U7 in `01-screen-review.md` §1 (clear purpose, fewer steps, accessibility, Chrome-grade patterns, honest states, consistency with v8, deeper AI and browser integration).
- Where a review and a v9 document disagree, the v9 document wins: `03`–`06` replaced many browser findings with a new design.
- The frozen Today-core and Study screens were not reviewed (Control rule).
