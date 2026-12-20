# OS-L96 · Bind a task file to a workflow input

lemma · roadmap · wave 13 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F14](OS-F14.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L96 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F14's **Stack** section, the Stack section decides.

**Needs**  OS-L94, OS-L63, OS-L72  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Drive setup · PDF pages 14, 32 · screens `plan/wave13/ui/drive.png`, `plan/wave13/ui/grant.png` · `plan/wave13/UI.md` sections 1 and 32  
**First action**  Bind input

**Done**

1. Add Attach and Choose task file under Inputs.
2. Bind a specific admitted version to a compatible resource alias for one run.
3. Show the manager, reader, expiry and preview before execution.

**Implementation contract**  Use OS-L63 admission and grant checks separately. The portable routine retains type, purpose and port requirements only. Keep the pending offer in task state until the workspace manager acts. Validate the version on preview, launch, resume and each read. Pause for a replacement on expiry. Rebinding invalidates the preview and any dependent approval. Scheduled runs need fresh evidence or an explicit valid renewable source policy. Today every `drive_file_*` function is granted to `service_role` only and is reached through the MCP tools. If the editor needs owner-facing calls, add new functions in an additive migration that check the signed-in owner and the task role and then apply OS-L63's own admission and grant checks. Do not widen the grants of an existing function. A change to an existing signature or wire contract is a Spec question. The portable routine stores an input's name, type, purpose and port only. The binding (task file version, alias, expiry, reader) lives in owner-bound task state and is re-validated on preview, launch, resume and each read. New tables and functions follow core's migration rules in the Common requirements below: additive only, direct browser writes revoked, two-owner RLS tests, account deletion and export covered.

**Handoff**  Own input mapping inside the workflow editor. Offer status and actor-specific admission and grant checks. Return the version and readiness state to L91. Keep preview, publish and start independent.

**Flags**  Adds no flag. The Inputs controls render only while `fileIntake` and `workflows` are on and the task has Drive files available under OS-L63's own gate. With any of them off the workflow editor is unchanged.

**UI**  Build the Inputs binding and its access review as specified in UI.md section 32.

- Workflow inputs (capture `drive.png`): under Inputs in the existing editor, each declared input shows its name, type and whether it is required, with `Attach` and `Choose task file`. The chosen file is a chip with `Change file` (the capture's `Change`). The input selector lists only compatible inputs; an incompatible one is disabled with its reason (`Needs an image`).
- The line under the selector says how long the binding lasts (`This run only. The routine keeps the input name and asks for a fresh file next time.`). A single-file input rejects a second file with the reason and keeps the first.
- Review access (capture `grant.png`): the file, the input, then two separate decisions, each with who acts and until when: `Admit to <task>` (`The workspace manager admits this version until 21 Dec, 09:40.`) and the reader grant (`Allow <participant> to read this file for this run`). The reader checkbox starts unticked; while it is unticked the line below reads `The run will pause and ask before the first read.`
- When the owner is not the workspace manager the primary reads `Ask the manager` and the input shows `Waiting for manager` until they act. Nothing on the screen suggests the file is ready before it is.
- Readiness is one of `Ready`, `Waiting for manager`, `Waiting for read access`, `Expired — choose again` or `Replaced — review again`, shown beside the input and returned to OS-L91. Rebinding clears the preview and any approval that depended on it, and says so (`Preview cleared: the input changed`).
- Preview and simulation read no bytes, and the screen says so. Revoke is one tap from the input row and takes effect before the next read.

**Tests**  Simulate denied admission, an absent reader grant, version replacement, wrong task, expired access during a wait and a repeated run. Verify simulation reads no bytes. When this PR adds a migration, add its SQL test and runner and cover two owners, a non-manager, an expired admission and account deletion. Run the affected existing suites and record actual results in `docs/current/OS-L96.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends. When this PR adds a migration, append its SQL runner `tests/mcp/sql/os-l96-inputs.mjs` to the line.

`Focused tests: tests/unit/money-files/drive-input.test.ts, tests/e2e/money-files/drive-input.spec.ts`

**Out of scope**  An implicit agent grant, browser uploads or a new host service.

Scope: `src/features/attachments/**`, `src/data/attachments/**`, `src/features/workflows/**`, `src/data/workflows/**`, `src/workflows/**`, `supabase/migrations/*_os_l96_*.sql`, `supabase/tests/os_l96_*.sql`, `supabase/functions/mcp/drive/**`, `supabase/functions/account-delete/**`, `tests/mcp/**`, `tests/unit/workflows/**`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `docs/current/OS-L96.md`

Dependencies: none

**Owner check after merge**  Select the wrong input, correct it, then revoke before the next read.

## Control notes at registration

- Scope drops `src/features/drive/**` (core has no such folder; the Inputs UI is in `src/features/workflows/**`) and `tests/unit/flags.test.ts` (no flag here).
- Scope adds `supabase/migrations/*_os_l96_*.sql`, `supabase/tests/os_l96_*.sql`, `supabase/functions/mcp/drive/**`, `supabase/functions/account-delete/**` and `tests/mcp/**`. The proposal gave this task no server path, yet no owner-facing function for offering, admitting or binding a task file exists today.
- OS-L91 reads the readiness state this task returns; publish its shape in `docs/current/OS-L96.md`.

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

### 32  Attach a file at setup

A workflow step needs a named input. The chosen file supplies one version for this run. A reusable routine can ask again next time.

<img alt="Workflow inputs" width="300" src="../plan/wave13/ui/drive.png"> <img alt="Review access" width="300" src="../plan/wave13/ui/grant.png">

*Left: Workflow inputs (`plan/wave13/ui/drive.png`). Right: Review access (`plan/wave13/ui/grant.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Bind a source → Manager review**

**Choose the input**  From Inputs, pick a file or choose an existing task version. Show the task, step, required type and missing fields. Map several files only to a declared list.

**Separate admission and reading**  The workspace manager admits the version. Then a scoped grant names the reader. If the owner lacks the role, send an offer and show Waiting for manager.

**Recheck on resume**  Replacing or losing access invalidates the preview. Pause at the affected step and ask for a new file. A website upload requires a separate decision.

*OS-L96   ·   OS-L63   ·   OS-L72*

### Contract · What the workflow retains

During setup show port, type, multiplicity, source, consumer, retention and an expiry warning. Keep portable templates free of device handles, evidence and live grants. Bind the resource alias to a specific task file version and port only in authorized task state. General input types take file references only where already supported. Preserve plan language compatibility. A single-file port rejects a mixed batch. A required file missing at trigger time yields Waiting for input. Optional ports use the declared absence behavior. If a participant loses its role or the owner changes, require fresh access before continuing. After a write with unknown outcome, reconcile before resuming.

A local document or media tab is a distinct capability. A44 access does not admit a file. An admitted document does not confer upload rights to an external website. Keep an Android Drive action that needs a live selected tab on-device. Scheduled Codex or Claude Code workspaces may plan or process expressly granted task inputs in supported modes. Never count on an off-screen phone tab, instant event wake or a permanent task grant.
