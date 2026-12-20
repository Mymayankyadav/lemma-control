# OS-L87 · Start one focus timer and open the right checkpoint

lemma · roadmap · wave 13 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F12](OS-F12.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L87 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F12's **Stack** section, the Stack section decides.

**Needs**  OS-L86, OS-F10  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Study and Focus · PDF pages 16, 22 · screens `plan/wave13/ui/study.png`, `plan/wave13/ui/darkfocus.png` · `plan/wave13/UI.md` sections 1, 22 and 4  
**First action**  Link timer

**Done**

1. Factor timer startup away from its fixed /focus navigation.
2. Resolve the target first, start a linked study entry once and navigate to that checkpoint.
3. Offer Open only.
4. Keep the original /timer behavior and its version-checked Undo.

**Implementation contract**  Extract shared start and preset cleanup from commands/study.ts. Carry project and subject identifiers, and checkpoint when valid. Lock activation while dispatching. Re-read activeStudyEntry on uncertain responses. Never start a second timer. If navigation fails, show the running timer and Retry opening. If another timer exists, offer Resume current or Open without timer. For an offline unresolved path, offer the existing timer-only route when eligible. `src/features/focus/**` is in scope only to share the existing timer control and its start command; the Focus page layout does not change. One idempotency key covers the timer start and every navigation retry, as in the plan's Focus transaction.

**Handoff**  Own the timer effect and checkpoint resolution. Navigation retries use the original receipt. Test the release slice even while Drive and generated results are disabled.

**Flags**  Registers no flag. Everything here is behind `actionBar`. With it off, the Focus page, presets and checkpoint navigation behave exactly as on the base.

**UI**  Build the linked action card and the focus strip as specified in UI.md section 22.

- The card names both steps in order (timer, then checkpoint) with `Start & open` as the one primary and `Open only` beside it. After the tap it reads `Starting…` with both buttons disabled; a second tap does nothing.
- On the checkpoint a strip shows `25:00 · Focus` with a `Timer` link to the Focus page. `Undo timer` is offered only while the running entry is exactly the one this action created and nothing was logged against it. The start is announced once.
- A timer already running is never replaced: `A timer is already running · 12:40 left · Analysis`, with `Resume current` and `Open without timer`.
- Timer started but the page did not open: `Timer is running. Could not open Open sets.` with `Retry opening` and `Open path`; retrying never starts a second timer. Lost response: `Checking the timer…`, then the real state.
- Offline: the card offers `Timer only` when the checkpoint cannot load. Two matching checkpoints: `Which one?` with both listed. A duration outside the allowed range says `Timers run from 1 to 480 minutes.`
- The night capture is the same screen in the night theme, not a separate design.

**Tests**  Cover 1 and 480 minutes, invalid durations, reordered input, retry after lost response, existing timer, changed checkpoint, failed navigation, preset cleanup and Undo after edits. Assert exactly one active entry after a double tap, after a lost response and after a failed navigation, and that `Open only` writes nothing. Run the affected existing suites and record actual results in `docs/current/OS-L87.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/search/action-focus.test.tsx, tests/unit/search/action-registry.test.ts`

**Out of scope**  Replacing the Focus engine or silently ending an active session.

Scope: `src/features/search/**`, `src/app/v7/focus*`, `src/features/focus/**`, `src/data/study/**`, `src/data/presets/**`, `src/features/home/v7/**`, `src/features/checkpoint/**`, `tests/unit/study/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `docs/current/OS-L87.md`

Dependencies: none

**Owner check after merge**  Start a 25-minute session on Topology. Check the linked checkpoint, return, and confirm there is only one active timer.

## Control notes at registration

- Scope adds `src/features/focus/**`: the timer control the card reuses lives there, and the proposed paths did not include it. `src/app/v7/focus*` matches the one file that exists today. `tests/unit/flags.test.ts` is dropped from the proposed scope: this task registers no flag, and that file belongs to the tasks that do.
- The focused line is registered as proposed.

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

### 22  Two actions, one decision

“Start a 25 min timer and let’s study topology” needs a study destination and a timer linked to that destination.

<img alt="Suggested action" width="300" src="../plan/wave13/ui/study.png"> <img alt="Checkpoint with the timer running, night theme" width="300" src="../plan/wave13/ui/darkfocus.png">

*Left: Suggested action (`plan/wave13/ui/study.png`). Right: Checkpoint with the timer running, night theme (`plan/wave13/ui/darkfocus.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Review the request → Study with the timer visible**

**Resolve first**  Use the current owner’s path and checkpoint. Show both in the preview. If two paths match, ask only for the missing choice. An unavailable target cannot silently start a timer.

**Start once**  Start & open creates one linked study entry, then opens the checkpoint. Open only follows the link. The two actions stay separately testable and replaying the link cannot start a second timer.

**Keep studying**  The timer stays visible beside the checkpoint. Pause, Resume and Undo use the existing study entry. On a navigation failure offer Retry opening while preserving the running timer.

*OS-L85  ·  OS-L86  ·  OS-L87*

### Contract · Focus transaction

1. Parse the duration using existing Study bounds. Resolve the owned subject, project and current checkpoint. If ambiguous, ask only for that choice.
2. Build a preview with Open only and Start & open. The first route has zero writes. Enter from free text cannot dispatch a mutation.
3. Start under one invocation key. Guard against double taps and re-read activeStudyEntry. Reuse preset lifecycle, avoid duplicate presets on failure, and announce the focus change. Associate project and checkpoint where supported.
4. Navigate after the start receipt. If the destination is stale, keep the timer and offer Retry opening or the path. Reconciliation checks whether the prior start succeeded. Never assume a timeout means it failed.
5. Back restores the query. Undo references only the exact entry and version originally created. A changed entry requires the existing review path.
