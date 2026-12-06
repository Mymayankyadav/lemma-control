# OS-L31 · Interactive figure kit

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. Added by Control on 5 Dec 2026 on Mayank's word (plan 18 §B5).

## Specification (Control, 5 Dec 2026)

Interactive figures are data that Lemma draws, never code. Claude writes specs through the connector (OS-L35); the reading view places them (OS-L33). The reference figure is the winding number on `plan/mockups/v8/reader-read.png` (lemma-control): a limaçon r = 1 + 2 cos θ, a point you move between outside, the big loop and the small loop, Play and drag, and a readout of turns that ends at 0, 1 or 2.

Done = A figure spec v1 in `contracts/v2/reader-figure.schema.json` with fixtures (`contracts/v2/reader-figure.fixtures.json`: valid and invalid, the winding figure among them), listed in `contracts/manifest.json` and generated into `src/contracts/index.ts` (`npm run contracts:gen`). A renderer in `src/reader/figures/**` draws a spec as accessible SVG (role img and a text description from the spec): a view box in maths coordinates, optional axes and grid; elements: function graph, parametric curve (x(t), y(t)) or complex curve z(t), point (fixed, or draggable along a curve or segment, inside a region, or free with snapping), segment, vector, circle, polygon or region fill, label (plain or TeX through KaTeX); parameters: sliders (min, max, step, initial), one Play control that animates a parameter, chips that set named values; readouts: expressions over parameters with a label and format. Expressions use a small safe language parsed by Lemma: numbers, + − × ÷ ^, parentheses, the spec's own parameters and t, complex numbers (i, re, im, abs, arg, conj), sin, cos, tan, exp, log, sqrt, floor, min, max, pi and e, and the built-in `winding(curve, point, upto)` (accumulated turns of a curve around a point). No other identifiers, no loops, no property access; at most 2 000 samples a curve, 50 elements and 64 KB a spec. Keyboard: arrow keys move sliders and draggable points; reduced motion stops Play. Colours from v7 tokens, light and dark.
Tests: Schema fixtures (valid ones render, invalid ones are refused with the failing field); evaluator unit tests (complex numbers, errors, limits, no prototype or global access); `winding` returns 0, 1 and 2 for the reference points; Playwright screenshots of the reference figure in both themes; keyboard control; a 2 000-sample spec renders in under 16 ms in Chromium.
Scope: contracts/v2/reader-figure.schema.json, contracts/v2/reader-figure.fixtures.json, contracts/manifest.json, src/contracts/index.ts, src/reader/figures/**, tests, docs/current/OS-L31.md.
Not: Placing figures in the reading view (OS-L33); validating figures in the MCP (OS-L35 reuses these fixtures).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/18-browser-use-v2-and-reader.md`; decisions D21–D25 in `DECISIONS.md`.
- No new dependencies.
- Control triage, 5 Dec 2026, 21:59 UTC (after 3 rounds, head `1ff18aa`; cap now 5): each round found one keyboard edge case (a decimal snap step at a bound, ArrowRight from an off-grid point, a slider thumb already on its last tick), and each reviewer fixed it with a regression test, so the PR is converging. The next reviewer reviews `1ff18aa` in full. A keyboard or snapping edge case fixed in review with its regression test stays `Fixed, re-review`. The SQL failure on `fast-gate` is S0 incident #2004 on core `main` (Control fix: rules: PR #2008), not this PR: do not patch it here; once the fix is on `main`, update from `main` as the incident rules say, then post Ready.
- Control triage, 6 Dec 2026, 03:08 UTC (after 5 rounds, head `2cc4e8a`; cap now 7): rounds 4 and 5 were again decimal roundoff in keyboard steps. Each fix adjusted a roundoff estimate. The next reviewer replaces the estimate with tick arithmetic: index = round((value − min) / step), move the index by one in the pressed direction and clamp it, then value = min + index × step, rounded to the decimals of min and step. Points snap the same way per axis. Cover the earlier cases (bounds `[0.2, 0.3]` with step 0.1; min −0.3 from 0; min 0.17 from 0.47; a thumb already on its last tick) plus a randomised check that ArrowRight then ArrowLeft returns to the same tick. That fix is `Fixed, re-review`; after it, a keyboard edge case is blocking only if it gets stuck or jumps more than one tick.
- Control triage, 6 Dec 2026, 06:15 UTC (after 7 rounds, head `c018e85`; cap now 8): round 7 was decimal roundoff once more, now in a bound written as an expression (`0.7-0.4`), fixed in review with Chromium and unit regressions. One more review of `c018e85` in full. From now on a roundoff finding blocks only on the reference figure, a listed fixture, or a slider or point whose bounds, step and value are decimal literals. Any other roundoff case is a Note for Harden with its reproduction.
