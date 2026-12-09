# OS-L48 · Mini browser in the workspace: Look it up, Check price, links, Send to tutor

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): published from the v9 plan. The plan's documents are in lemma-control `plan/v9/` on main (`00-brief.md` to `10-v8-reference.md`, `reviews/`, `mockups/` sources); the mockup renders and the v8 reference images are on the `assets-v9` branch under the same paths (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9). Section references such as `03 §3.1` or `08 §5` and mockup IDs such as `B15` point there. Mayank approved D27 to D34 on 8 Dec 2026 and asked for every v9 feature in one beta, built in parallel.

> **Control, 8 Dec 2026 (Beta 2: start in parallel):** this task starts now, before A24 merges. Build against specs/A24.md and their PRs: use their interfaces exactly as specified, keep the calls in one small adapter file, and list in the PR body (`Built against:`) the PR heads you used. When they merge, the continuation only updates the adapter. Reviewers: an unmerged dependency is not a finding.

> **Control, 9 Dec 2026 07:50 UTC (triage after three review rounds on PR #2056):** the work has converged. Rounds 1 and 2 approved 649c1dc and c4c8e25; those approvals lapsed only because later pushes merged main and recorded verification. Round 3 (R-OS-L48-8492913-1) found one H3: with Money masked, the legacy Kite basket showed the holding symbol and its Check price button could send it to the search site before the Owner revealed amounts. The reviewer fixed it in 7762ab7 with a regression for both Money layouts and posted Ready. The cap is 4 for one more review. Reviewer of 7762ab7: verify that fix and the merge-blocking rubric only; the three Harden notes repeated in every round (legacy Search web row outside the listbox; DOI and PDF selection lost when peek discovery finishes) are Harden items, not merge blockers. A new merge-blocking finding must be H1 to H4 with a failing test.

## Specification (v9 plan, 8 Dec 2026)

On the Android app the Owner can open a link from Lemma in a floating, docked or bubble browser window and keep working (05). This is the core half, like OS-L39 was for A7: adapters, entry points and the setting. The native window is A24. Without the bridge method, everything falls back to today's `openBrowser(url)`; on the website and iPad nothing changes (05 §6 is OS-L49).

Done =
- Behind the new flag `miniBrowser`: `FLAG_DEFAULTS` false with a doc comment naming OS-L48, `true` in `betaDefaults`, extended `tests/unit/flags.test.ts`.
- `src/platform/bridge.ts`, `port.ts` and `browser.ts` declare `browserPeek({url, mode, from})`, `browserPeekSet({mode, size?})`, `browserPeekClose()`, `browserPeekContext()` and the `browserPeekState` event, matching A24's fixtures (07 §6). Detection is `platformPort.life.supports('browserPeek')`; when absent, calls fall back to `openBrowser(url)`, and when that is absent too, to the current behaviour.
- Entry points, with `from` set to `tutor`, `reader`, `money`, `search` or `other`: **Look it up** on Tutor messages; links in Tutor answers; Reader selection toolbar **Look up** and references and DOIs; **Check price** on Money wishlist, decisions, shopping list and Kite basket items (search on the shopping sites chosen in Money settings); links in Today, notes, cards and sources through the one handler in `V7Shell.tsx` `openWorkspaceBrowserLink`; and the Lemma bar's Alt+Enter and long-press "Open in mini browser" on web results.
- Setting "Open links from Lemma in": Mini browser (default) · Full browser · Ask each time. Settings › Browser has a row that calls `browserSettingsOpen()`.
- **Send page to tutor** chip in the Tutor composer while the mini browser is open, driven by `browserPeekState`. Tapping it calls `browserPeekContext()` and shows title, URL and selection for review. Nothing is read or sent before the tap and the review.
- Docked layout: the web app treats the shrink as an ordinary resize, honours the CSS variable `--lemma-peek` when present, and keeps the focused element in view.
- Money data (amounts, payees) is never put in a URL except the item name the Owner chose to look up.

Tests: unit tests of the adapter (present, absent, error), each entry point with the flag on and off, the link handler (external, same-origin, modifier-click), the setting's three values, the Send-to-tutor flow with a fake bridge (no call before the tap), and `browserPeekState` handling. Extend `tests/unit/platform/browser.test.ts` and `tests/unit/v7/workspace-browser-links.test.tsx`. Playwright 390x844 for the docked resize with a fake native host.
Scope: src/features/mini/**, src/platform/bridge.ts, src/platform/port.ts, src/platform/browser.ts, src/app/v7/V7Shell.tsx, src/features/tutor/**, src/features/reader/read/**, src/features/reader/ask/**, src/features/money/**, src/features/settings/**, src/features/search/**, src/flags.ts, tests, docs/current/OS-L48.md
Dependencies: none (no new npm package).
Not: the native window, dock, bubble and bridge (A24); the view kit (B39); Drive and Private in the mini window (not offered, D33); the Lemma bar itself (OS-L44); Money's redesign (RC4).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: none · Gate: D33 (approved by Mayank, 8 Dec 2026) · Wave: 8 (Beta 2).
- owner_after_merge: "Reader › select a word › Look up".
- Stacked start: build against `specs/A24.md`, A24's PR and its contract fixtures (OP10). Android picks this up only after Control moves the web pin (A3).
- Check: where "Open links from Lemma in" is stored (device-local is expected) and which Money screens hold the shopping-site setting. Keep each Money change to the Check price action.
- Reviewer focus: the fallback to `openBrowser(url)`; no automatic sharing with the tutor; the flag-off path is unchanged; Money screens are changed minimally.
