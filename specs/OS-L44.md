# OS-L44 · The Lemma bar: one search for Lemma, Money, the web and commands

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): published from the v9 plan. The plan's documents are in lemma-control `plan/v9/` on main (`00-brief.md` to `10-v8-reference.md`, `reviews/`, `mockups/` sources); the mockup renders and the v8 reference images are on the `assets-v9` branch under the same paths (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9). Section references such as `03 §3.1` or `08 §5` and mockup IDs such as `B15` point there. Mayank approved D27 to D34 on 8 Dec 2026 and asked for every v9 feature in one beta, built in parallel.

**Member of bundle OS-F5** (Control, 8 Dec 2026): build it only inside OS-F5's PR (specs/OS-F5.md), never in a PR of its own.

## Specification (v9 plan, 8 Dec 2026)

The Search sheet becomes the Lemma bar (06 §1–§4): one field that takes an address, a question about money, a command, a calculation or plain words, and shows grouped results with Ask Claude always last. This task builds the engine, the overlay and the client providers. Phone providers come in OS-L45. The full-width bar at the top of Today needs D27 and is a redesign candidate (RC2), not part of this task.

Done =
- Behind the new flag `universalSearch`: add it to `FLAG_DEFAULTS` as `false` with a doc comment naming OS-L44, and `true` in `betaDefaults`; extend `tests/unit/flags.test.ts`. With the flag off, `SearchSheet.tsx` behaves exactly as today.
- With the flag on, the sheet opens as the Lemma bar through the same `v7:search` event and Ctrl/Cmd+K: full screen on phones, a centred 640 px panel on wide screens. It keeps combobox and listbox semantics; each group is announced with its count and the answer card is read first.
- Engine in `src/features/search/**`: intent detection (URL, maths, money, command, scope prefix such as `@tabs`), providers in parallel with the budgets of 06 §4, merge and rank (intent rows fixed at the top; +0.3 exact title match; recency up to +0.1 over 30 days; up to +0.15 for items opened from the bar before, device-local), groups ordered by best row, Ask always last. Late rows are added below the visible ones until the next keystroke ("stable results").
- Providers in this task: Go to (OS-L39's rule, kept), Commands (`/task`, `/note`, `/timer`, `/log`, `/review`, `/read`, `/settings …`, each with a preview and Undo), Answers (arithmetic, percentages, units, dates and durations, using the existing safe maths parser, no `eval`), Money (client only, from the Money snapshot via `moneySearchItems` plus a new deterministic intent parser as in 06 §4; masked when amounts are hidden; never sent to the server), Lemma (`search_everything` from OS-L43, 250 ms budget, results stream in), Search the web, Ask (existing `chatLink`; sends only the query), Recents and Pinned (device-local, long-press to pin).
- Rows are 56 px with groups of at most 4 and "Show all N". Keyboard: arrows, Enter, Alt+Enter (web or saved link, falls back to the normal open until OS-L48), Ctrl+Enter searches the web, Tab between scope chips, Esc closes. The action key says Go or Search.
- Empty state: recents, pinned, one true suggestion line, and the hint line.
- Money routes keep `[data-money-search]` scoped behaviour, now with answers; clearing the chip searches everything.
- Settings › Privacy gets Clear search history (recents, pins and open counts).
- Queries are not stored on the server (S-14).

Tests: unit tests for intent detection, the Money parser (spend by category, payee, period; balance; bills; last payment; "can I afford"), the answers parser, ranking and the stable-results rule, flag off/on, and privacy (no query leaves the device for Money; extend `tests/unit/v7/search-privacy.test.tsx`). Extend `tests/unit/v7/search-browser.test.tsx`. Playwright at 390x844 and 1180x820 for open, type, group, Esc, Back restores the query. Screenshot tests in both themes.
Scope: src/features/search/**, src/app/v7/SearchSheet.tsx, src/app/v7/searchModel.ts, src/app/v7/moneySearch.ts, src/app/v7/searchIcons.ts, src/app/v7/V7Shell.tsx, src/features/settings/**, src/flags.ts, tests, docs/current/OS-L44.md
Dependencies: none (no new npm package).
Not: the index and RPC (OS-L43); phone tabs, bookmarks, history and web suggestions (OS-L45); the mini browser behind Alt+Enter (OS-L48); `/research` (OS-L47); the Today bar and the Needs-you list (RC2, D27); the Reader's scoped chip.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: OS-L43 · Gate: none · Wave: 8 (Beta 2).
- owner_after_merge: "Search "spent on food in November", "orchid", "/timer 25"".
- Check: where web search opens on the website (a new tab with which engine); 06 does not name the engine. Ask Control through a Spec question rather than choosing.
- Check: `docs/v7` screenshot rules and `ci/review-required.json` captures apply to the new overlay.
- Reviewer focus: no Money text reaches `search_everything` or any network call; amounts masked when hidden; the flag-off path is unchanged; no `eval`.
- **Control, 8 Dec 2026 (answers the web search Check):** on the website and iPad, Search the web opens a new tab with Google (`https://www.google.com/search?q=<encoded query>`) through `openBrowser(url)` (OS-L39). Keep the URL in one constant in `src/features/search/**` so a later setting can change it. On the phone the browser's own engine applies (OS-L45 and B28). No Spec question needed.
- **Control, 8 Dec 2026:** the command registry this task adds must accept rows from other features: OS-L47 adds `/research` under `src/features/search/commands/**`.
