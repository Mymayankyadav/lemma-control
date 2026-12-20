# OS-L92 · Connect an available agent session for faster pickup

lemma · roadmap · wave 13 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F14](OS-F14.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L92 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F14's **Stack** section, the Stack section decides.

**Needs**  OS-L89  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Optional active session · PDF pages 18, 31 · screens `plan/wave13/ui/host.png`, `plan/wave13/ui/wait.png` · `plan/wave13/UI.md` sections 1 and 31  
**First action**  Probe host

**Done**

1. Offer a bounded active-session mode for each supported host.
2. Verify a connected workspace can claim and report a test request.
3. Display availability, expiry and last pickup.
4. Fall back to tested schedule or manual review if disconnected.

**Implementation contract**  Use an owner-started task in the attached workspace. Where supported, a short active listener checks only its scoped pending work through the existing lease path. Expose availability using an expiring heartbeat. Reuse one request ID across modes. Never enable unsolicited inbound wake. A hook is eligible only after separate authenticated capability testing. A 3-second UI wait reveals Continue locally and Check later. It never grants permission or promises latency. Bound attempts and provider cost. No new persistent service. Record the live proof for each host in `docs/current/action-bar-hosts/<host>.md`: date, mode, what was observed, with no token or account detail. A fake is never reported as live evidence. Contract fragments go into `contracts/v3/**` and are listed in `contracts/manifest.json` and `src/contracts/index.ts` in landing order; never replace the manifest wholesale. New tables and functions follow core's migration rules in the Common requirements below: additive only, direct browser writes revoked, two-owner RLS tests, account deletion and export covered.

**Handoff**  Add active pickup only to installations that verify it. The UI and receipt stay usable on manual or scheduled mode. A missing live proof keeps the mode disabled and must be recorded. Never report a fake as live evidence.

**Flags**  Registers no flag. Active pickup needs `actionBarAgents`, `workflowHosts` and a live probe that passed on that installation. A mode without a passed probe is not shown at all.

**UI**  Build the pickup settings and the pickup line as specified in UI.md section 31.

- Settings lists each connected workspace with the modes proven for it and the date of the last probe, and a `Test pickup` button. An unproven mode is absent, not greyed out.
- The request screen says the real pickup: `Active now · until 14:45`, `Scheduled · next at 15:00` or `Manual`, and after a pickup `Last pickup 14:32`. Lemma never writes `instant`.
- An expired heartbeat reads `Not connected`. A disconnect during a request says so on the request and leaves it waiting for manual or scheduled pickup; nothing is resent on its own.
- Stop and Cancel work in every mode and when the workspace is unreachable.

**Tests**  Simulate heartbeat loss, duplicate pickups, backgrounded app, host pause, revocation and backoff. Require a real claim, report and cancellation receipt for each enabled host mode. Keep unsupported modes hidden. Assert that a missing or expired proof hides the mode, that a heartbeat past its lease reads `Not connected`, and that pickup never widens what the request allowed. Run the affected existing suites and record actual results in `docs/current/OS-L92.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/search/action-pickup.test.ts, tests/mcp/life/action-pickup.test.mjs, tests/mcp/sql/os-l92-pickup.mjs`

**Out of scope**  Always-on compute, a guaranteed instant response or bypassing provider limits.

Scope: `src/workflows/hosts/**`, `src/features/settings/**`, `src/features/search/**`, `contracts/v3/**`, `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/migrations/*_os_l92_*.sql`, `supabase/functions/mcp/**`, `supabase/functions/account-delete/**`, `supabase/tests/os_l92_*.sql`, `tests/mcp/**`, `tests/unit/workflows/**`, `docs/current/action-bar-hosts/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `docs/current/OS-L92.md`

Dependencies: none

**Owner check after merge**  Disconnect the workspace while a question waits and finish a local action without losing the request.

## Control notes at registration

- Scope and the focused line are registered as proposed. `tests/unit/flags.test.ts` is dropped from the proposed scope: this task registers no flag, and that file belongs to the tasks that do.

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

### Contract · Provider pickup

Settings binds an eligible workspace and an existing Drive task with Main authority. Reuse OS-L71 tests, challenge receipts, expiry, claim/report and cancellation. OS-L89 supplies a consultation-only request. A consultation can suggest a validated plan or ask a narrow question. A report does not itself advance a run. Existing search queries must never become a server-side history. Keep only explicitly authorized task payloads within their defined task lifetime, with reference-only logs.

The optional active-session mode requires a successful integration test. Use an owner-started session and a verified short availability signal. This can reduce latency while an agent is already listening. Otherwise show an actual schedule or a supported manual handoff. A lifecycle hook alone cannot wake a dormant chat. Keep inbound wake disabled until a provider supports authenticated activation and it passes a real end-to-end probe. No dedicated always-on server is assumed.
