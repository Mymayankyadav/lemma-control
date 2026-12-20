# OS-L90 · Show approved widgets directly in search results

lemma · roadmap · wave 13 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F16](OS-F16.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L90 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F16's **Stack** section, the Stack section decides.

**Needs**  OS-L86, OS-L79, OS-L80  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Shared component placement · PDF pages 17, 34 · screens `plan/wave13/ui/darkchart.png`, `plan/wave13/ui/table.png` · `plan/wave13/UI.md` sections 1, 34 and 4  
**First action**  Mount view

**Done**

1. Add a search.result placement to the existing package and grant model.
2. Mount one authorized view below the answer, with native text or table fallback.
3. Support local controls and host-owned Open, Inspect and Remove actions.

**Implementation contract**  Require an approved digest, placements, grants, version and current session. Existing Tutor, goal and run grants are separate. A model may propose a visualization through the shared authoring flow. The preview stays synthetic until accepted. Row selection and chart selection must never dispatch actions. Apply source masks to derived text, tables and screen-reader labels. Unmount on query change, sign-out or revoke. Mount on the shared view host from OS-L79 and OS-L80. The search placement has its own grant; a Money placement grant never authorises it. Contract fragments go into `contracts/v3/**` and are listed in `contracts/manifest.json` and `src/contracts/index.ts` in landing order; never replace the manifest wholesale. New tables and functions follow core's migration rules in the Common requirements below: additive only, direct browser writes revoked, two-owner RLS tests, account deletion and export covered.

**Handoff**  Implement the Search placement on the common view host. Keep Money placement authorization independent. A route to a permitted widget may appear without exposing any private amount.

**Flags**  Registers no flag. A widget shows in results only with `actionBar` and `customViews` on and a current `search.result` placement grant for that view. Without the grant the result is an ordinary link to the widget's page.

**UI**  Build the in-result view as specified in UI.md section 34.

- Answer first: one sentence with the number (`4h 45m studied this week`), then by-subject totals (`Topology 3h 15m · Analysis 1h 30m`), then the chart. Bars are stacked by subject with a legend; the table view has a `Total` row and column.
- Selecting a bar or a cell changes only the detail line under the chart. It never navigates, writes or asks an agent.
- `Open`, `Inspect` and `Remove` are drawn by the host, outside the view's frame, so a view cannot imitate or hide them. `Inspect` lists what the view may read.
- Nothing relies on colour alone: series carry a label or a pattern, and the summary sentence carries the same numbers (UI.md 1.6).
- States: no data (`No study time recorded this week`), partial (`4 of 7 days recorded`), masked (`Amount hidden`), grant revoked (the view unmounts at once and the link remains), unknown renderer (the native table, or `Unknown` with `Try again`), account switch (unmount before the next owner's data loads).
- The accessible name of the view is the summary sentence; the table is the screen-reader path to every value.

**Tests**  Render one fixture across existing hosts and Search. Test chart-table parity, revoked inputs, budget exhaustion, unknown renderer, keyboard focus and clearing a result on account change. Use the `studyTime` group of `plan/wave13/acceptance-vectors.json` (285 minutes: Topology 195, Analysis 90). Assert unmount on revoke and on account switch, and that a view receives no query text. Run the affected existing suites and record actual results in `docs/current/OS-L90.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/search/action-widget.test.tsx, tests/unit/widgets/search-slot.test.ts, tests/mcp/sql/os-l90-placement.mjs`

**Out of scope**  A second renderer, arbitrary HTML, silent installation or inherited permissions.

Scope: `src/features/search/**`, `src/features/widgets/**`, `src/widgets/view/**`, `src/data/widgets/**`, `tests/unit/widgets/**`, `contracts/v3/**`, `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/migrations/*_os_l90_*.sql`, `supabase/functions/mcp/**`, `supabase/functions/account-delete/**`, `supabase/tests/os_l90_*.sql`, `tests/mcp/**`, `tests/unit/workflows/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `docs/current/OS-L90.md`

Dependencies: none

**Owner check after merge**  Inspect a day, switch to the table, revoke the source and confirm the data disappears from both.

## Control notes at registration

- Scope and the focused line are registered as proposed. `tests/unit/flags.test.ts` is dropped from the proposed scope: this task registers no flag, and that file belongs to the tasks that do.
- `src/features/widgets/**`, `src/widgets/view/**`, `src/data/widgets/**` and `tests/unit/widgets/**` are not on `integration/lemma` yet; they arrive with OS-L78 to OS-L80.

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

### 34  Answer first. Explore in place.

A complex result should save a trip through Progress. The top line answers the question. A shared component lets the owner inspect how that result was calculated.

<img alt="Chart, night theme" width="300" src="../plan/wave13/ui/darkchart.png"> <img alt="Table" width="300" src="../plan/wave13/ui/table.png">

*Left: Chart, night theme (`plan/wave13/ui/darkchart.png`). Right: Table (`plan/wave13/ui/table.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Inspect one day → Same values in a table**

**Reuse a trusted view**  Register search.result alongside run output, goal detail and Checkpoint Tutor. Check the approved package version and the grant for this placement. Make a new component a separate proposal.

**Make detail optional**  Select a day to see the subject split. Switch to an accessible table without changing the input data or making another agent call. Open Progress for the full source view.

**Respect missing access**  A failed chart can fall back to an authorized table. Failed calculations show Unknown. Revoked access clears values, cached summaries and spoken labels. Money stays local and masked.

*OS-L90  ·  Reuses OS-L79 and OS-L80*

### Contract · Typed views and agent isolation

A built-in widget is preferable when it answers the question directly. For a custom one, ask a connected workspace only after explicit approval of a minimized request. A time-limited request ID, allowed descriptors, units, placement and fictional inputs are sufficient to author most components. In private Money mode keep raw financial text and documents local. Ignore late results after an edit, cancellation, lock, revocation or account switch.

~~~text
ViewProposal = id + version + placement + scopeRequests + calculation
               + typedLayout + fixtureTests + fallback + declaredActions
Measure      = alias + unit + window + coverage + asOf + revision + permittedValue
LayoutItem   = instanceId + packageVersion + position + density + safePreferences
~~~

Validate every package using OS-L78–80. Allow only typed nodes and supported pure calculations with bounded input, execution time, memory and output. No raw HTML, arbitrary network, host navigation, eval, session credentials, Supabase client or SQL in the generated component. The trusted app uses the signed-in session and owner-scoped access controls. Only necessary summaries enter the renderer. A stepper changes local what-if inputs. Recording use or opening an expense goes through an allowlisted host action with its own review and receipt. A package cannot grant itself access.

Reuse the renderer, versioning and tests from Goals, Tutor and Workflows. Money placement and grants remain separate. On grant loss invalidate values, chart data, spoken descriptions and cached summaries, including any mirrored surface. On model or renderer failure show a built-in result and a way to retry. A new view can be useful without a remote agent on every refresh.
