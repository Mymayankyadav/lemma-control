# OS-L98 · Make Money a rearrangeable workspace

lemma · roadmap · wave 13 · priority 1 · one approval · proposed

**Bundle**  Built in [OS-F13](OS-F13.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L98 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F13's **Stack** section, the Stack section decides.

**Needs**  OS-F6, OS-F10  
**Base**  `integration/lemma`. Every need is done, so this task can start as soon as BOARD.md lists it.  
**Design**  Core · Money home · PDF pages 11, 25, 35 · screens `plan/wave13/ui/money.png`, `plan/wave13/ui/available.png`, `plan/wave13/ui/edit.png`, `plan/wave13/ui/add.png` · `plan/wave13/UI.md` sections 1, 25 and 35  
**First action**  Wire home

**Done**

1. Start with three useful views.
2. Keep Ask, Attach, Log, Review and All tools within reach.
3. Allow preview, reorder, edit, hide, restore and undo.
4. Preserve existing deep links.

**Implementation contract**  Gate the new /money root on moneyWorkspace. Reuse the v12 frame, masks, lock, existing overview calculations and source routes. Save only versioned layout preferences per owner and device. Prefer first-party views until shared packages are ready. Where required data is absent show Add an account, Check inputs or an empty state. Render no private values in hidden controls. Provide buttons alongside drag gestures. The layout is a per-owner, per-device preference holding a schema version, ordered instance IDs and display settings only: no amount, account number or source row. An unreadable or newer-version layout falls back to the default and keeps the stored one for a later build. Widgets in this PR are first-party components reading existing selectors; the shared-package host arrives with OS-L103.

**Handoff**  Own the /money root and the layout store. Keep legacy routes available. Offer a default layout from existing records and functional native Log, Review and Attach links even before custom views arrive.

**Flags**  Registers `moneyWorkspace`: default off, `true` in `betaDefaults`. It takes effect only while `money` is on. Off: `/money` renders today's overview and every existing route, tab and label is unchanged. On: `/money` renders the workspace, and every existing deep link still opens its page.

**UI**  Build Money home, Edit workspace and Add widget as specified in UI.md sections 25 and 35.

- Money home (capture `money.png`), top to bottom: page head `Money` with hide-amounts, `Edit` and `More`; the Ask field with its `+` (attach) control; the widgets in the owner's order, the first in the larger hero style; `Add widget` and `All Money tools`; a bottom bar of at most two actions, `Attach` and the existing Log action as the primary.
- The default layout is Available this week, Spending and Inventory, each only when its flag and data allow; otherwise the next enabled question takes the slot. A widget whose source is older than today shows `as of <time>`, and each opens its existing detail route.
- No total is drawn as ₹0 because data is missing: the card says `Add an account` or `Check inputs` and links to what fixes it. A negative result reads `Shortfall ₹…`.
- Edit workspace (capture `edit.png`): one row per widget with `Move up`, `Move down`, `Edit` and `Remove`, each a 48 dp button whose accessible name includes the widget. The first row's `Move up` and the last row's `Move down` are disabled, not hidden. Dragging is optional and never the only way. `Cancel` restores the opening layout; `Save layout` saves one revision and offers Undo.
- `Remove` only hides the widget: the helper line says its records stay, `Add widget` restores it with its settings, and `All Money tools` always reaches the underlying page.
- Add widget (capture `add.png`) lists built-in widgets only in this PR. The free-text request field arrives with OS-L103 and is not rendered before then.
- Hidden amounts and the Money lock apply to every widget, bar, note and accessible name. Wide layout: one column under 840 px; two columns from 840 px with the hero spanning both.
- Names: the link to `/money/to-review` uses the existing `reviewLabel()` and its count. The stock widget, its page head and its All Money tools entry read `Inventory` while this flag is on, from one constant exported in `src/features/money/workspace/**`; with the flag off the app keeps `Stock`.

**Tests**  Check empty, sparse and long layouts, cancel after changes, reset, offline load, owner switch, deep links, Back, 200% type and TalkBack order. Verify flag-off rollback. Cover the disabled `Move up` on the first row, removal and restore of a widget with its settings, a missing-data card, a shortfall, hidden amounts in accessible names, and both widths in day and night. Run the affected existing suites and record actual results in `docs/current/OS-L98.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/money-files/workspace.test.ts, tests/e2e/money-files/workspace.spec.ts`

**Out of scope**  Bank inference, a second financial database and mandatory onboarding.

Scope: `src/flags.ts`, `src/features/money/Page.tsx`, `src/features/money/workspace/**`, `src/features/money/money.css`, `src/data/money/workspace.ts`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `tests/e2e/os-f6-money.spec.ts`, `tests/e2e/os-f6-kite.spec.ts`, `tests/e2e/os-f6-live-journal.spec.ts`, `tests/e2e/helpers/v12-audit.ts`, `docs/current/OS-L98.md`

Dependencies: none

**Owner check after merge**  Move Inventory to the top, hide it and find the original stock history from All tools.

## Control notes at registration

- Added 21 Dec 2026, on Mayank's choice: Scope includes `tests/e2e/os-f6-money.spec.ts`, `tests/e2e/os-f6-kite.spec.ts`, `tests/e2e/os-f6-live-journal.spec.ts` and `tests/e2e/helpers/v12-audit.ts`. Their cases run with Beta testing on and check today's Money overview, which `moneyWorkspace` replaces there. The only change allowed in each file is to add `-moneyWorkspace` to its list of flags, so the cases keep opening the overview they were written for. No case, assertion, time limit or budget changes. The workspace keeps its own cases in `tests/e2e/money-files/**`.
- Scope and the focused line are registered as proposed. `src/features/money/workspace/**` and `src/data/money/workspace.ts` are new.
- The captures say `Modify` in one place and `Edit` in another; `Edit` is the registered word. They also show the free-text request on Add widget, which belongs to OS-L103.
- The app titles this page `Stock` today; the plan's screens call it `Inventory`. Registered as the plan shows it, behind one constant, and listed as a question for Mayank in `plan/wave13/README.md`.
- `src/features/money/Page.tsx` is also edited by OS-L97 for the evidence return path. This task lands first and owns the root; OS-L97 adds its route in its own block.

## Common implementation requirements

- Each task belongs to the roadmap lane, priority 1, wave 13. One repository and one PR per task. Scope paths are relative to that repository and were checked by Control against `integration/lemma` 577d62b1 on 21 Dec 2026 (IST). Shared files (`src/flags.ts`, the search registry in `src/features/search/**`, `src/features/money/Page.tsx`, `contracts/manifest.json`, `src/contracts/index.ts`) take one isolated block per task; re-read them on the merged base before Ready and never rewrite another task's block.
- The title is `<ID> <title>`. The first body line is `Task: <ID> · Agent: <name>`. Every commit carries one `Agent:` trailer. The body carries exactly one `Focused tests:` line whose selectors are literal tracked paths: vitest `tests/unit/**/*.test.ts(x)`, node `tests/mcp/**/*.test.mjs`, SQL runners `tests/mcp/sql/<name>.mjs`, deno `tests/mcp/**/*.test.ts`, Playwright `tests/e2e/**/*.spec.ts`. A SQL test in `supabase/tests/` runs through its runner in `tests/mcp/sql/` and is never listed itself. The foreman computes state. A planning label is never a live status.
- An unmet need in another repository is a contract to prepare against, as a typed fixture; wait for its landed revision before Ready. A same-repository open parent can be the stacked base within the current depth setting. With no PR, prepare against its spec. No product PR edits a protected path, a test budget or the Kit pin, and none loosens, skips or deletes a test.
- Each task writes `docs/current/<ID>.md` with the contract, implementation, verification, flags and residual risks. Run the task's tests and the affected suites. Exercise owner-visible changes with the flag off and on, denied and revoked, in day and night, at 390 × 844 and 1180 × 820, at 200% text and with TalkBack.
- Wave 13 flags and their owners: `actionBar` (OS-L85; needs `universalSearch`), `fileIntake` (OS-L94), `moneyWorkspace` (OS-L98; needs `money`), `moneyTerms` (OS-L101; needs `money`), `moneyEvidence` (OS-L97; needs `money` and `fileIntake`), `actionBarAgents` (OS-L89; needs `actionBar`, `workflows` and `workflowHosts`) and `moneyWidgetProposals` (OS-L103; needs `moneyWorkspace` and `customViews`). Each owner adds one isolated registration to `src/flags.ts`, default off, and one `Object.assign(betaDefaults, {<flag>: true});` line, and keeps every earlier registration. A task that does not own a flag adds none and gates on the flags named in its **Flags** line. A flag never grants a source, provider, read or external effect: capability checks, owner locks and current grants still decide.
- `plan/wave13/UI.md` is part of every spec with a screen: kit components and theme tokens only, one primary action, typing and Enter never write, the states table, and no demo-only copy or control. The captures in `plan/wave13/ui/` are illustrations with sample data. `plan/wave13/acceptance-vectors.json` holds the synthetic expected values; tests that touch those quantities use them. They are specification examples, not results.
- No new package dependency. Migrations are additive only (`scope` fails MIGRATION-ADDITIVE otherwise) with unique timestamps; a new table that browsers must not write revokes `insert, update, delete, truncate` from `anon, authenticated` in the migration that creates it; a command function trusts `lemma.source`, `lemma.tool` and `lemma.summary` only for `service_role`; replacing a function needs the PR body line `Replaces function: <name> (reviewer verified signature and behaviour)`. Test RLS with two owners and an expired grant, cover account deletion and export for every new table, and fix forward after deployment.
- Typing never reaches an attached agent. No raw query, capture text, file name, file bytes, native handle, page content, account number or amount goes into telemetry, logs, deep links, workflow templates or agent prompts; record operation kinds, timings, counts and coarse outcome codes. Private Money text stays on the device. Stop, Cancel and revoke stay available when agent services or custom views are disabled.
- A possible security item is reported only as `NOTE FOR CONTROL: possible security item in <TASK>, ask claude-control`, with no details in a PR, commit, comment or document.

## Design excerpts for this PR

Only the Done lines and scope above belong to this PR. The surrounding journey describes the integration contract. Text below is quoted from `plan/wave13/Lemma-Unified-Execution.md`; where it differs from the lines above, the lines above win.

### 25  What can I spend this week?

Give the first screen one job. Show what is left, why, and what could change the decision.

<img alt="Money home" width="300" src="../plan/wave13/ui/money.png"> <img alt="Available this week" width="300" src="../plan/wave13/ui/available.png">

*Left: Money home (`plan/wave13/ui/money.png`). Right: Available this week (`plan/wave13/ui/available.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**A personal home → Trace the figure**

**Begin with three views**  Start with available cash, spending and inventory. Let the owner move, change or remove any of them. Keep Log and Attach reachable independently.

**Show the working**  ₹18,800 of available cash less ₹9,500 of unpaid bills and a ₹5,000 buffer leaves ₹4,300. Tap once to inspect the dates and exclusions.

**Keep uncertainty visible**  When balances are incomplete, offer Check inputs. Flag stale sources and unresolved differences on affected views. A negative result reads Shortfall.

*OS-L98   ·   OS-L99*

### 35  Arrange the page around a decision

Edit opens the current order. Add widget offers a small set of useful choices and a field for a request.

<img alt="Edit workspace" width="300" src="../plan/wave13/ui/edit.png"> <img alt="Add widget" width="300" src="../plan/wave13/ui/add.png">

*Left: Edit workspace (`plan/wave13/ui/edit.png`). Right: Add widget (`plan/wave13/ui/add.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Move or modify → Add a question**

**Keep editing reversible**  Drag a row or use Move up and Move down. Preview size and settings before saving. Cancel restores the opening layout. Undo restores the previous one.

**Hide a view safely**  Removing Inventory leaves its counts, goals and reminders in place. All Money tools retains a route to every detail screen, even with an empty home.

**Remember the layout**  Save placement, view version and safe display preferences per owner. Initially keep layout preferences on this device. Separate financial records from layout data.

*OS-L98   ·   OS-L103*

### Contract · Money navigation and editing

| From /money | Current destination or proposed behavior |
| --- | --- |
| Ask or plus | Reuse the current search bar and intake adapter. Limit sensitive requests to Money scope. |
| Log | Existing Log with amount first. Keep one receipt and the valid Undo path. |
| Needs review | /money/to-review with the outstanding count. On lock, hide the count and previews according to current privacy settings. |
| Spending | /money/spend with active filter, Bills and Budgets accessible. |
| Inventory | /money/supplies with use-first, shopping list and by-area access. |
| Investments | /money/invest with date, holdings, plan and existing analysis links. |
| Account or deposit | /money/accounts or an owner-resolved existing account detail. Preserve current interest and deposit entry points. |
| All tools | Keep Import, Attach receipt, settings, connections, decisions and all existing advanced destinations. Back restores scroll position and selection. |

On an empty home, show a short choice of questions and Add account or Attach. Never render missing totals as ₹0. The first populated layout uses Available, Spending and Inventory if enabled. For owners without stock, offer the next enabled question. Show a reason under each recommendation and a route to correct its source. A view may display a local text answer, a trend, a comparison or a small control. Keep the primary navigation and safety controls outside the editable layout.

Store a schema version, ordered instance IDs, pinned package versions, presentation settings and permitted source aliases in the owner’s private layout. Save a full revision atomically. Display, goal, account and rule edits have distinct effects. Changing the displayed threshold should not silently rewrite a shared goal. Editing a goal requires a named confirmation and preview of dependent surfaces. Preview template upgrades and restore the last working layout when a version is incompatible.
