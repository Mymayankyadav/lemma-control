# OS-L45 · Lemma bar on the phone: tabs, bookmarks, history and web suggestions

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): published from the v9 plan. The plan's documents are in lemma-control `plan/v9/` on main (`00-brief.md` to `10-v8-reference.md`, `reviews/`, `mockups/` sources); the mockup renders and the v8 reference images are on the `assets-v9` branch under the same paths (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9). Section references such as `03 §3.1` or `08 §5` and mockup IDs such as `B15` point there. Mayank approved D27 to D34 on 8 Dec 2026 and asked for every v9 feature in one beta, built in parallel.

**Member of bundle OS-F5** (Control, 8 Dec 2026): build it only inside OS-F5's PR (specs/OS-F5.md), never in a PR of its own.

> **Control, 8 Dec 2026 (Beta 2: start in parallel):** this task starts now, before A23 merges. Build against specs/A23.md and their PRs: use their interfaces exactly as specified, keep the calls in one small adapter file, and list in the PR body (`Built against:`) the PR heads you used. This member's need on A23 is contract-only (OP10). When they merge, the continuation only updates the adapter. Reviewers: an unmerged dependency is not a finding.

## Specification (v9 plan, 8 Dec 2026)

On the Android app, the Lemma bar also searches what the phone knows: open tabs, bookmarks and history in the Room database, plus your search engine's suggestions (06 §4, 07 §6 and §8C). This task is the core half: the TypeScript signatures, the adapters and the providers. A23 builds the native methods. On the website and iPad nothing changes, because the bridge is absent.

Done =
- Behind `universalSearch` (added by OS-L44; no new flag): `src/platform/bridge.ts` and `port.ts` declare `browserSearchLocal({q, limit})`, `browserSuggest({q})`, `browserSettingsOpen()` and the background option of `browserOpenTab({url, background?})`, matching A23's contract fixtures. Each is feature-detected with `platformPort.life.supports(name)`; no call is made when absent. A bridge error or timeout drops that provider's rows silently.
- Browser provider: rows from `browserSearchLocal` (50 ms budget), grouped as Browser, with "Bookmark · on this phone" style secondary lines. Personal tabs, bookmarks and history only; Private is never searched or shown.
- Web suggestions provider: rows from `browserSuggest` (300 ms budget), shown only when the phone's setting Search suggestions is on (the native side obeys it). Core also does not call `browserSuggest` for text that looks like a secret (long digit runs, card or OTP patterns) and has unit tests for that filter.
- Scope chip `@tabs` and the Browser chip use `browserSearchLocal`. On the phone, web-first ranking applies for text that does not look like a Lemma item (06 §3: omnibox default scope). Saved links show bookmarks together with collection rows, captures and web activity as one group with where each was saved.
- A row or footer link "Search settings" calls `browserSettingsOpen()`.
- When the bridge lacks a method the bar shows exactly what OS-L44 shows. Opening a result uses `openBrowser(url)` (OS-L39) and `browserOpenTab` when present.
- No history or bookmark text is sent to the server. Nothing is stored beyond the existing device-local recents.

Tests: unit tests with a fake bridge for present, absent, error and slow providers; the secret filter; Private never requested; stable results when suggestions arrive late; flag off. Extend `tests/unit/platform/port.test.ts` and `tests/unit/platform/browser.test.ts`. A fixture test that parses A23's contract fixtures against the TypeScript types. Cite S-14 (no query on the server).
Scope: src/features/search/**, src/platform/bridge.ts, src/platform/port.ts, src/platform/browser.ts, src/app/routes.tsx, tests, docs/current/OS-L45.md
Dependencies: none (no new npm package).
Not: the native methods, Settings › Browser and the Android shortcut (A23); the omnibox itself (B28); bookmark sync to Supabase (D35, later); the mini browser (OS-L48).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: OS-L44 · Gate: none · Wave: 8 (Beta 2).
- Stacked start: build against `specs/A23.md` and A23's PR and fixtures; the contract-only need is not in `needs` (OP10). Android picks up this change only after Control moves the web pin (A3).
- Check: the A23 launcher shortcut "Search Lemma" must open the bar. 09 assigns no core task for the entry route or intent handling. Settle the route in A23's fixtures; if core needs a handler, Control decides whether it is in this task's Scope.
- Reviewer focus: Private never reaches the bar; suggestions respect the setting and secret filter; feature detection when methods are missing; no browsing data to the server.
- **Control, 8 Dec 2026:** the shortcut handler is in this task. `src/app/routes.tsx` is added to the Scope: opening `/?lemmaBar=<query>` with `universalSearch` on opens the bar with that query (empty allowed) and removes the parameter from the address. With the flag off the parameter is ignored.
