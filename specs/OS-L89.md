# OS-L89 · Request a scoped plan from Codex or Claude Code

lemma · roadmap · wave 13 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F14](OS-F14.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L89 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F14's **Stack** section, the Stack section decides.

**Needs**  OS-L85, OS-L71, OS-L72  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Agent proposals · PDF pages 12, 31, 33 · screens `plan/wave13/ui/host.png`, `plan/wave13/ui/wait.png`, `plan/wave13/ui/order.png`, `plan/wave13/ui/plan.png` · `plan/wave13/UI.md` sections 1, 31 and 33  
**First action**  Test reply

**Done**

1. Add a bar consultation producer and a typed reply validator.
2. Show the selected installation and exact share scope.
3. Reuse a tested OS-L71 binding and eligible Drive task.
4. Put returned plans in review.
5. Support Cancel, expiry and manual fallback.

**Implementation contract**  Register actionBarAgents. Build a consultation-only plan through the existing workflow store, scoped to a dedicated eligible task chosen in Settings. If none exists, keep local actions and offer setup. Allow one explicit request at a time. Validate host, owner, reply schema, candidate IDs, expiry, request ID, revision and cancellation epoch. Use a durable response reference with short retention. A reply cannot issue an action or change the selected row. Never store raw query history on the server. Restrict any explicitly shared content to the authorized task and purge at expiry. The reply validator accepts only the `Result` kinds OS-L85 publishes, with candidate tokens issued for this request. Anything else is rejected and recorded with a reason code. A reply is data shown for review; it is never dispatched. New tables and functions follow core's migration rules in the Common requirements below: additive only, direct browser writes revoked, two-owner RLS tests, account deletion and export covered. Contract fragments go into `contracts/v3/**` and are listed in `contracts/manifest.json` and `src/contracts/index.ts` in landing order; never replace the manifest wholesale.

**Handoff**  Own the consultation request and cancellation epoch used by L91 and L103. Supply typed replies and fake host tests. No agent receives the unsubmitted query or automatic access to a selected file.

**Flags**  Registers `actionBarAgents`: default off, `true` in `betaDefaults`. It takes effect only while `actionBar`, `workflows` and `workflowHosts` are on and a tested OS-L71 binding with an eligible Drive task exists. Off, or with no binding: local actions and today's Ask row are unchanged and Settings offers setup. The flag never enables a provider, a pickup mode or a read by itself.

**UI**  Build the request, waiting and plan screens as specified in UI.md sections 31 and 33.

- Review request (capture `host.png`): `Choose a workspace` with one segment per tested binding (a single binding shows its name, not a one-item control); `Text to share`, showing exactly the characters that will leave and editable in place; `Pickup` with the installation's real mode (`Scheduled · next at 14:30` or `Manual`); `Access · This request only`; the plum note listing what the agent cannot reach; `Cancel` and `Send request`.
- Nothing is sent until `Send request`. Selected files, the unsubmitted query, Money text and search history are not in the payload; an approved reference is listed by name on this screen before it goes.
- Agent request (capture `wait.png`): a status pill (`Queued`, `Picked up`, `Reply ready`, `Expired` or `Cancelled`), `Waiting for <host>`, the three steps with the real next pickup time, `Continue searching` and `Cancel request`. After about three seconds with no pickup the screen offers `Continue locally` and `Check later`; it never promises a time the provider has not confirmed.
- Review plan (capture `plan.png`): the pill `Draft · <host>`, the title, the request line, the ordered steps with the device or tab each needs, the limits (`10 min · 1 run`), the plum note, `Discard`, and `Review in Workflows`, which opens the draft in the existing workflow editor and publishes or starts nothing. A reply may instead be one question: show it with its allowed choices and nothing else.
- A late, stale or cancelled reply never moves focus, navigates, changes the selected row or opens a sheet. It becomes one quiet row, `Reply from <host> · arrived late`, that the owner may open.
- No binding: the Ask row opens setup in Settings (`Connect a workspace`) and the request text stays in the bar. The captures' `Scheduled · demo`, `Queued · demo`, `Simulate pickup` and `Claude Code · Demo` do not ship.

**Tests**  Use both provider fakes, a missing binding, wrong owner, malformed result, retry, cancellation race and stale epoch. Verify redaction and one valid result. Prove live pickup before enabling a provider. Assert the exact outbound payload against the text on the review screen, that a second request cannot start while one is pending, and that a late reply after Cancel changes no focus, route or selection. Run the affected existing suites and record actual results in `docs/current/OS-L89.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/search/action-proposal.test.ts, tests/mcp/life/action-proposal.test.mjs, tests/mcp/sql/os-l89-proposal.mjs`

**Out of scope**  Waking an arbitrary chat, browser control or executing model output directly.

Scope: `src/features/search/**`, `src/workflows/hosts/**`, `src/features/settings/**`, `src/flags.ts`, `contracts/v3/**`, `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/migrations/*_os_l89_*.sql`, `supabase/functions/mcp/**`, `supabase/functions/account-delete/**`, `supabase/tests/os_l89_*.sql`, `tests/mcp/**`, `tests/unit/workflows/**`, `src/data/workflows/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L89.md`

Dependencies: none

**Owner check after merge**  Inspect exactly what the chosen workspace will receive. Cancel and verify a late answer cannot navigate.

## Control notes at registration

- Scope and the focused line are registered as proposed. The three selectors are families core's runner accepts: vitest, node under `tests/mcp/**`, and a SQL runner in `tests/mcp/sql/`.
- The flag name and owner come from the plan. The three flags it depends on are Control's reading of the needs (OS-L85, OS-L71, OS-L72).
- `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/functions/mcp/**` and `tests/mcp/**` are shared with OS-L90, OS-L92 and OS-L102: one fragment and one test file per task.
- The capture's button `Review Drive` does not say where it goes. Registered: `Review in Workflows`, opening the existing editor, as in the UI lines above.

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

### 31  Ask an agent only when useful

A connected workspace is optional. The owner sees exactly what would leave Lemma and which attached task would receive it.

<img alt="Review request" width="300" src="../plan/wave13/ui/host.png"> <img alt="Agent request" width="300" src="../plan/wave13/ui/wait.png">

*Left: Review request (`plan/wave13/ui/host.png`). Right: Agent request (`plan/wave13/ui/wait.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Review the shared text → Keep working during pickup**

**Show the handoff**  Resolve the selected Codex or Claude Code binding. Send only the submitted request and approved references. Suppress host suggestions for private queries, sensitive drafts and unapproved data.

**Let the user continue**  Show Scheduled, Manual or a verified active session. A queued request can be cancelled. Continuing in search preserves the pending reference and does not block local actions.

**Return a proposal**  A reply can suggest steps or ask one question. Check the owner, request, revision and cancellation epoch. A late or unrelated result cannot move focus, navigate or run anything.

*OS-L89  ·  OS-L92  ·  Reuses OS-L71*

### 33  Turn a request into a plan

“Order from Zomato” is a request to begin an assisted workflow. Search can offer a saved routine or collect the one missing detail before asking for a plan.

<img alt="Workflow request" width="300" src="../plan/wave13/ui/order.png"> <img alt="Review plan" width="300" src="../plan/wave13/ui/plan.png">

*Left: Workflow request (`plan/wave13/ui/order.png`). Right: Review plan (`plan/wave13/ui/plan.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Start from one sentence → Review an agent proposal**

**Use the shortest route**  A recognized routine can go straight to a run review with its parameters. A new request follows the workspace handoff on page 8. The production view uses the common workflow preview.

**Review the steps**  The returned proposal declares inputs, site, resource scope, time limit, actions and stop condition. Validate the plan and simulate it before offering publication. Editing opens the existing outline.

**Keep the commitment clear**  Saving a plan, starting once, enabling a schedule and approving a transaction are distinct decisions. No cart or purchase permission follows from the original query.

*OS-L89  ·  OS-L91*

### Contract · Provider pickup

Settings binds an eligible workspace and an existing Drive task with Main authority. Reuse OS-L71 tests, challenge receipts, expiry, claim/report and cancellation. OS-L89 supplies a consultation-only request. A consultation can suggest a validated plan or ask a narrow question. A report does not itself advance a run. Existing search queries must never become a server-side history. Keep only explicitly authorized task payloads within their defined task lifetime, with reference-only logs.

The optional active-session mode requires a successful integration test. Use an owner-started session and a verified short availability signal. This can reduce latency while an agent is already listening. Otherwise show an actual schedule or a supported manual handoff. A lifecycle hook alone cannot wake a dormant chat. Keep inbound wake disabled until a provider supports authenticated activation and it passes a real end-to-end probe. No dedicated always-on server is assumed.
