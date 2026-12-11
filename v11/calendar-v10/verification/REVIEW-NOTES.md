# Verification notes

## Release identity

The main HTML SHA-256 is `868a2de2dcad71535b05d8d903530da821740d7ca2fb19d31b552a4ee358c156`. The package contains 40 concepts, 200 alternatives and 600 phone/tablet/desktop frames. It preserves 943 supplied source frames, giving 1,543 device-frame records in the combined viewer. The standalone export contains 1,200 pages and matching previews, covering both Warm Paper and Warm Graphite.

Verification used Playwright 1.62.1 with headless Chromium 158.0.8127.0. The browser performed real layout, font loading, pointer actions, keyboard actions and screenshots. Touch checks used a touch-enabled browser context and Chromium’s touch-event interface.

## Final visual coverage

| Check | Scope | Result |
| --- | --- | --- |
| Final responsive render set | 200 alternatives × phone 390×844, tablet 1180×820 and desktop 1280×800 × day/night | 1,200 complete PNGs; no remaining application errors, horizontal overflow, duplicate IDs, unlabelled native controls or reported leaf-text overflow |
| Targeted revision pass | 11 revised alternatives × four widths × both appearances | 88 successful renders, including 22 additional 320×740 checks |
| Initial-action state layout | 400 phone/desktop visits; 308 available initial primary actions exercised | No remaining action, modal or layout findings after serial retries |
| Character-level word wrapping | 800 earlier development surfaces across four widths | No words split over three or more lines, or into two extremely narrow fragments; later revised text was also inspected in final images |
| Text contrast review | 800 concept/palette samples; 27,512 measured opaque HTML text samples | One violet text issue appeared in two dark palettes; corrected at its semantic token |
| Contrast correction | All five Week board alternatives across four palettes; 1,164 text measurements | 20 surfaces, zero findings |
| Manual review | All 200 alternatives in composition sheets, with detailed phone/desktop reviews and targeted final-image checks | Findings recorded and corrected; core and planning notes are included in their evidence folders |

The render report is `render-audit/results.json`; its zero-finding summary is `render-audit/issues.json`. A single screenshot capture timed out during the full pass. Its retry succeeded, and the final image set contains every required file. Later date-selection, wording and ownership changes were captured again; `render-audit/refresh-record.json` records the replacements.

Several overlapping browser batches caused host contention during development. Seventeen initial-action checks timed out without application errors. They were rerun serially and all passed. These timeouts were treated as unresolved until the actual actions succeeded; the final merged results are in `state-layout/results.json`.

Intentional scrolling is distinct from overflow. A dense week, an attendee matrix or a multi-column ledger may scroll inside its own labelled surface. The viewport itself remains contained. Long booking inventories and lists can require vertical scrolling on a phone. SVG children are excluded from the HTML box heuristic because their viewBox supplies their own coordinate and clipping system; illustrations and operational diagrams were reviewed visually.

## Interaction and review checks

The three implementation groups include their own evidence and source fingerprints in `core`, `planning` and `connections`. Their reports distinguish browser journeys, static model checks, visual review and older checkpoints. They should not be added together as if every assertion were a unique user journey.

Core evidence covers real mouse and touch create/move/resize, cancellation, exact endpoint changes, day continuity, copy/delete/Undo, recurrence dates and scope, skipped occurrences, all-day Free/Busy semantics, exclusive stored end dates and keyboard focus restoration. The final three-journey release smoke verifies the exact delivered HTML’s destination picker, date-range carry across New Year and edit/Undo behavior.

Planning evidence covers exact task placement and residual openings, grouped reservations, split totals, capacity checks, focus locks against existing commitments, timer expiry and partial time, closeout revision and Undo. A timer completion race exposed by the five-preview comparison was fixed and retested: expiry produces one record. Edited saved batches and pairs use Update while a new plan uses Reserve.

Connections evidence covers conflict repair, required/optional attendance, polling, local booking reservations and limits, seasonal time-zone conversion and date rollover, separated travel/buffer timing, privacy previews, merged sync drafts, search dates, working hours, RSVP and reminder states. The final nine-check release smoke exercises actual main-deck and standalone search focus and the learner-calendar ownership language in booking conflicts.

The root reviewer tests add 14 deck integration checks, six recommended-route checks and six atlas checks. These cover counts, comparison, device continuity, all six inherited palettes, linked rationale, reset, original-frame reachability, deep links, selected recommendations, phone controls, atlas search/filtering and narrow layouts.

The final offline smoke opened a new concept, a preserved original calendar screen, the complete atlas and a standalone night screen. All four checks passed with zero external requests and zero JavaScript errors. See `offline-release.json`.

## Files, preservation and reproducibility

`static-package-audit.json` records 6,424 passing file/route/dependency/asset checks. All 1,200 standalone pages have the correct concept, alternative, device and appearance. Local styles and scripts resolve. All 400 SVG exports parse, and every alternative has day/night vector exports. The 400 files represent 159 distinct source compositions, including repeated illustrations used intentionally across related alternatives.

`source-preservation.json` confirms all 943 supplied frame objects and all 1,059 original packed payloads other than the extended manifest remain unchanged. Preservation is a byte/record comparison; it is not a claim that every legacy source interaction was retested.

The package’s original V9.3 input is retained under `source-v10/input`. Its SHA-256 is `fff06e07ad959cefad8089a6c396445edef86dbbc583abb5f54729968610eb1c`. An independent rebuild from the packaged sources reproduced the main HTML, preview, concept registry, recommended route, coverage CSV and build manifest byte-for-byte. See `core/portable-rebuild.json`.

## Repeating the root checks

The main deck itself requires no installation. For verification development, install Node.js and Python 3, then install Playwright in the package’s verification directory:

```sh
npm install --prefix verification playwright@1.62.1
node verification/node_modules/playwright/cli.js install chromium
node verification/scripts/render-screens.mjs --workers 1 --folder rerender
node verification/scripts/deck-integration.mjs
node verification/scripts/review-route.mjs
node verification/scripts/atlas-check.mjs
```

Run those commands from the package root. The helper opens the included HTML files and writes new results under a `qa` directory. `LEMMA_CHROMIUM_EXECUTABLE` can point to a particular compatible Chromium executable. The installed Playwright browser may differ from the exact build used for this review. Use a single browser batch at a time to avoid the resource contention observed during the initial concurrent pass.

Rebuild and frame-export instructions are in `START-HERE.md`. Exporting preview images requires Pillow and a complete screenshot set. The original HTML hash guard prevents silently rebuilding against a different source deck.

## Limits of the evidence

This is a local interactive design exploration. It does not connect to live calendar providers, publish bookings, send invitations, deliver notifications or persist a production account. Alternatives keep independent local demo state so that comparisons remain understandable. Date-only actions intentionally use the dedicated date-range editor rather than the timed move/resize/copy editors.

The automated geometry and text checks are heuristics supported by manual review. The contrast scanner excludes gradients, partly transparent text, SVG text and inactive controls. Keyboard and touch journeys cover representative operations, not every assistive-technology combination. This review is not a WCAG certification, a full Safari/Firefox/device lab run or a usability study with participants. Production work still needs the real event model, provider permissions, recurring exceptions, durable storage, concurrency handling and platform validation.
