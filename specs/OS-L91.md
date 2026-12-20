# OS-L91 · Resolve saved routines and launch a reviewed Drive run

lemma · roadmap · wave 13 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F16](OS-F16.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L91 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F16's **Stack** section, the Stack section decides.

**Needs**  OS-L86, OS-L89, OS-L73, OS-L74, OS-L96  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Workflow launch · PDF pages 17, 33, 36 · screens `plan/wave13/ui/order.png`, `plan/wave13/ui/plan.png`, `plan/wave13/ui/run.png`, `plan/wave13/ui/cart.png` · `plan/wave13/UI.md` sections 1, 33, 36 and 3  
**First action**  Check inputs

**Done**

1. Find an owner-scoped routine by name or review an agent proposal in the existing editor.
2. Check the pinned plan, task and runtime before one manual start.
3. Return the authoritative run link, device requirements, next decision and Stop.

**Implementation contract**  Use OS-L68 validation and OS-L69 simulation. A local draft can exist without a task. Publication and execution require the eligible task and current participant. Keep publish, schedule and run separate. One invocation key maps to one run receipt. An unavailable phone opens the pending state. A shopping request can prepare options only. Exact basket, total, recipient and effect still need the native Drive path. Browser capture restrictions in OS-L74 continue to apply. Re-check every declared input alias through OS-L96 before publication and before launch; a missing required file routes to Inputs and starts nothing. Buying, paying and sending stay separate native decisions. Nothing in this task can place an order.

**Handoff**  Recheck declared input aliases using L96 before publication or launch. A missing required file routes to Inputs. A saved routine without attachments still works if intake is disabled. Agent consultation stays optional for existing routines.

**Flags**  Registers no flag. Needs `actionBar` and `workflows`. Asking a workspace for a new plan also needs `actionBarAgents`; a saved routine never does.

**UI**  Build the workflow result, the pre-start check and the run pages as specified in UI.md sections 33 and 36.

- The result speaks about Lemma, not as it: `Lemma can prepare a cart for you to review. What would you like?` (the capture says `I can prepare…`). A saved routine is offered as `Use saved routine — <name> v<n>`; two routines with one name open `Which one?`.
- An input is shown by the label the routine declares. Before the start a checklist names what is missing: `No task chosen`, `Input source: choose a file`, `Phone needed for step 1`, `Plan changed since you reviewed it`. The primary is `Start one run` and stays disabled until the list is clear.
- The run page shows one status pill (`Running`, `Paused`, `Needs review`, `Stopped`, `Finished`) and `Stop` in every state. The result page states what happened in a green note and ends with `Done`.
- Recovery: `Waiting for your phone`, `Paused — open Drive to continue`, `Checking what happened…`. A run is never restarted to recover.
- Demo controls do not ship: `Running · demo`, `Show sample result`, `End demo run`, `Drive · Sample`, `Illustrative prices · no external cart`. A site is named in plain text as the owner typed it, with no logo; fixtures use a fictional site.
- `→ Review Drive` in the capture becomes `Review in Workflows` (UI.md section 3).

**Tests**  Run with a saved name, duplicate matches, absent task, changed revision, no phone, stale tab and duplicate activation. Recover after app death. Confirm an uncertain checkout cannot be replayed. Assert that a stale plan, a missing input and a changed routine version each block the start, and that one tap starts at most one run. Run the affected existing suites and record actual results in `docs/current/OS-L91.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/search/action-workflow.test.tsx, tests/unit/workflows/os-l73-runs.test.tsx`

**Out of scope**  New browser automation, repeated purchasing or a separate approval sheet.

Scope: `src/features/search/**`, `src/data/workflows/**`, `src/features/workflows/**`, `src/workflows/**`, `src/features/life/**`, `tests/unit/workflows/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `docs/current/OS-L91.md`

Dependencies: none

**Owner check after merge**  Open one saved routine, return from the run page and stop it. Confirm no second run or order.

## Control notes at registration

- Scope and the focused line are registered as proposed. `tests/unit/flags.test.ts` is dropped from the proposed scope: this task registers no flag, and that file belongs to the tasks that do.
- `tests/unit/workflows/os-l73-runs.test.tsx` arrives with OS-L73. A focused selector must be a tracked path, so if OS-L73 lands that test under another name, post a Spec question; do not rename it here.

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

### 33  Turn a request into a plan

“Order from Zomato” is a request to begin an assisted workflow. Search can offer a saved routine or collect the one missing detail before asking for a plan.

<img alt="Workflow request" width="300" src="../plan/wave13/ui/order.png"> <img alt="Review plan" width="300" src="../plan/wave13/ui/plan.png">

*Left: Workflow request (`plan/wave13/ui/order.png`). Right: Review plan (`plan/wave13/ui/plan.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Start from one sentence → Review an agent proposal**

**Use the shortest route**  A recognized routine can go straight to a run review with its parameters. A new request follows the workspace handoff on page 8. The production view uses the common workflow preview.

**Review the steps**  The returned proposal declares inputs, site, resource scope, time limit, actions and stop condition. Validate the plan and simulate it before offering publication. Editing opens the existing outline.

**Keep the commitment clear**  Saving a plan, starting once, enabling a schedule and approving a transaction are distinct decisions. No cart or purchase permission follows from the original query.

*OS-L89  ·  OS-L91*

### 36  Hand control to Drive

The search result points to the authoritative run. Drive owns the selected tab and any native approval, including after the user leaves the search bar.

<img alt="Drive run" width="300" src="../plan/wave13/ui/run.png"> <img alt="Run result" width="300" src="../plan/wave13/ui/cart.png">

*Left: Drive run (`plan/wave13/ui/run.png`). Right: Run result (`plan/wave13/ui/cart.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Visible device step → Sample preview · no order**

**Bind one run**  Recheck task, participant, pinned revision, device and active tab. A missing capability explains what is needed. A safe return link resolves the same run after interruption.

**Pause visibly**  Loss of focus, lock or a tab switch invalidates browser eligibility. Recheck the binding before resuming. Stop remains accessible without a model or a custom view.

**Stop at review**  The demo builds a local price preview only. A real checkout requires the exact merchant, basket, fees, total, address and payment review on the authorized phone. An uncertain effect needs reconciliation.

*OS-L91  ·  A48  ·  Reuses A38, A42 and A43*

### Contract · What the workflow retains

During setup show port, type, multiplicity, source, consumer, retention and an expiry warning. Keep portable templates free of device handles, evidence and live grants. Bind the resource alias to a specific task file version and port only in authorized task state. General input types take file references only where already supported. Preserve plan language compatibility. A single-file port rejects a mixed batch. A required file missing at trigger time yields Waiting for input. Optional ports use the declared absence behavior. If a participant loses its role or the owner changes, require fresh access before continuing. After a write with unknown outcome, reconcile before resuming.

A local document or media tab is a distinct capability. A44 access does not admit a file. An admitted document does not confer upload rights to an external website. Keep an Android Drive action that needs a live selected tab on-device. Scheduled Codex or Claude Code workspaces may plan or process expressly granted task inputs in supported modes. Never count on an off-screen phone tab, instant event wake or a permanent task grant.
