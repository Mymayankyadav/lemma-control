# OS-L51 · Navigation: Browser in the dock (Option B by default) and the Browser destination on the website and iPad

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. **Beta 2** (Control, 8 Dec 2026): written by Control from the v9 plan's redesign candidate RC1 (lemma-control `plan/v9/09-roadmap-tasks.md` §4), `01-screen-review.md`, `10-v8-reference.md` and `reviews/life-today-components-suggested.md`, under REDESIGN-1 (DECISIONS.md). Mayank asked for every v9 feature in one beta, built in parallel (BETA2).

**Targets.** The v8 images are on branch `assets-v9`: `plan/v9/v8-reference/screens/<family>-phone-day.png` and `-night.png` (https://github.com/Mymayankyadav/lemma-control/tree/assets-v9/plan/v9/v8-reference/screens), and the area contact sheets in `areas/`. Families for this task: `navigation-after`, `navigation-a-after`, `more`, `more-notebook`, and `life-browser` (replaced by v9 `03` §11 for the website and iPad). Precedence (`10` §1): where a v9 document specifies a screen, it wins; otherwise build the v8 image with that family's fixes from `reviews/life-today-components-suggested.md` (its Improve lines and the area's Top 10). The frozen Today-core and Study layouts (the approved goldens in core's `docs/v7/golden/`) keep their layouts. Mayank decided D28 on 8 Dec 2026.

> **Control, 8 Dec 2026 (Beta 2: stacked start):** this task needs OS-L50 (the v8 foundation) in the same repo, so the foreman starts it on OS-L50's branch as soon as OS-L50's PR opens. Use OS-L50's tokens and components (`AppBar`, `Sheet`, `Snackbar` with `useUndo`, `ListRow`, 48 px controls, `Skeleton`, `Banner`, `UniversalBarSlot`, `--dock-safe-area`) and do not restyle what OS-L50 owns. Everything here is behind `v8Look` (added by OS-L50; no new flag unless this spec names one): with it off, the screens are unchanged.

> **Control, 8 Dec 2026 22:30 UTC (answer to the hand-off on PR #2061 and the Rework by codex-R-OS-L51-6384ac3-1 on 6384ac3):** OS-L51 does not wait for Android or OS-L49. Finish it as follows; the Done lines below are updated to match.
> 1. **New tab (Android).** The installed bridge has no atomic new tab, and its URL launcher replaces the selected page at 24 tabs, so do not use it for New tab. Show New tab only when the platform port reports an atomic new-tab capability. Until then the Browser shortcuts are Last tab, plus Watch Claude as below. No manual "go to Tabs" hand-off.
> 2. **Watch Claude.** Show it only when the bridge reports an active session on this device. While `browserSessions` answers `unsupported`, it stays hidden, which is correct.
> 3. **Open beside.** Put the link opening in one adapter, `src/features/browser-hub/openBeside.ts`. Until OS-L49's shared handler and its `popOut` flag are on main, the adapter opens a new tab. If OS-L49 merges first, OS-L51's continuation updates only the adapter. If OS-L51 merges first, OS-L49 wires the adapter (it is in OS-L49's Scope).
> 4. **Tests.** Fake ports with and without each capability: New tab shown or hidden, Watch Claude shown or hidden, and the adapter with the handler present and absent. Never assert that the real bridge does either.
> 5. **Later.** The Android bridge's atomic new tab and session discovery are later Android work, listed with OS-L52's in Control's proposal to Mayank. Reviewers: the missing Android capabilities and the unmerged OS-L49 are not findings on OS-L51.

## Specification (Control, 8 Dec 2026)

D28 (Mayank, 8 Dec 2026) makes Option B the default navigation: Today · Study · Money · Browser · More, plus Capture, because the browser is now a first-class place (`09` §1, `01` §3). Option A, built by OS-L13, stays selectable while testing.

Done =
- With `osNav` on, Option B is the default: the dock shows exactly Today · Study · Money · Browser · More, plus the separate Capture button. A device whose Owner explicitly chose Option A in Settings › Beta keeps it; only the default changes (`src/app/v7/osNavPreference.ts`). Option A stays selectable there. With `osNav` off nothing changes. With `v8Look` on the dock has OS-L50's look; with it off, the v7 look.
- **Browser** on Android (the Lemma Browser present, `browserLinks` on): opens the Lemma Browser on its last tab through `openBrowser()` (OS-L39). On the website and iPad, where there is no GeckoView, it opens the Browser destination of `03` §11 at `/browser`: the Lemma bar at the top (OS-L50's `UniversalBarSlot`; web search opens a new browser tab, Lemma results open in place), and v8's sidebar sections with real data only where it already syncs (Pinned answers, Memories, Drive tasks, collections and recent web activity from Life). Sections whose data stays on the phone say so in one line ("Bookmarks and history stay on your phone"); none shows sample rows. Links open through one adapter, `src/features/browser-hub/openBeside.ts`: Open beside when OS-L49's `popOut` is on and its shared handler exists, otherwise a new tab.
- **More** lists Life, Progress, Calendar, Reader, Tasks, Notebook, Security and Settings. It shows a dot and a count, in text as well as colour, when Life or Security has items that need you; Life's count also shows on the row.
- **Long-press** a dock item for shortcuts (Study: Start review, Cards, Atlas; Money: Log money, Check a purchase; Browser on Android: Last tab; New tab only when the installed bridge offers an atomic new tab that keeps the selected page; Watch Claude only when the bridge reports an active session on this device. A capability the bridge answers `unsupported` hides its shortcut. Each shortcut also has a keyboard and screen-reader path (a menu button on the item with `aria-haspopup`).
- At 900 px and wider, the shared rail shows the same items in the same order.
- 48 px dock targets with labels that are at least 12 px and readable at 200 % text; Study's dock badge shows the same number as Study's header (one count for due reviews).

Tests: unit tests for the preference (default B with `osNav` on, an explicit A kept, `osNav` off unchanged) and the More counts; e2e navigation at 390, 700 and 1100 px (the release audit's "exactly five main links" now names Option B's five), Browser on a fake Android port (last tab) and on the website (`/browser`, no iframe of any site), long-press and the menu-button equivalent. Every screen this task changes gets Playwright captures at 390x844 and 1180x820, day and night, with `v8Look` on, compared by the reviewer with the v8 image named in Current state (REVIEW.md design rules). Flag off: the existing tests and captures pass unchanged.
Scope: src/app/v7/V7Shell.tsx, src/app/v7/osNavPreference.ts, src/app/v7/routeKinds.ts, src/app/v7/routeScreens.ts, src/app/TabBar.tsx, src/app/routes.tsx, src/ui/v7/Dock.tsx, src/features/browser-hub/**, src/features/life/web/**, src/features/settings/**, src/platform/browser.ts, tests, docs/current/OS-L51.md
Dependencies: none (no new npm package).
Not: the Lemma bar's engine (OS-F5) and the Today bar (OS-L52); the native browser (B28 to B40); bookmark sync (D35, later); changing what Life or Progress contain.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- No new dependencies.
- Needs: OS-L50 (stacked) · Gate: D28 (approved by Mayank, 8 Dec 2026) · Wave: 8 (Beta 2).
- owner_after_merge: "The dock shows Today · Study · Money · Browser · More; Browser opens your last tab on the phone and the Browser page on the iPad; switch to Option A in Settings › Beta and back".
- Check first: OS-L13's release-audit test for the number of main links and how Option A is stored; whether `/browser` is free in `src/app/routes.tsx`.
- Reviewer focus: an explicit Option A choice survives; the website never frames a third-party site; no sample data in the Browser destination; the long-press shortcuts have non-gesture equivalents.
