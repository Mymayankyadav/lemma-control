# OS-L93 · Verify the bar across entry points and failure states

lemma · roadmap · wave 13 · priority 1 · one approval · proposed

**Bundle**  Built in [OS-F16](OS-F16.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L93 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F16's **Stack** section, the Stack section decides.

**Needs**  OS-L87, OS-L88, OS-L90, OS-L91, OS-L92  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Release evidence · PDF pages 19, 7 · `plan/wave13/UI.md` sections 1, 21 to 23, 31, 33, 34, 36 and 5  
**First action**  Check bar

**Done**

1. Add integrated journeys, fixtures and redacted evidence for the active flags.
2. Compare existing Search and the extension across Today, shortcut, scoped search, Back and direct destinations.
3. Record action counts and first-result timing for each path.

**Implementation contract**  Use the original universalSearch baseline. Demonstrate that typing never dispatches effects. Run 390 × 844 and 1180 × 820, both themes, large type, keyboard, IME, offline, expired sessions and app restart. Verify the older three component placements. Test the same response with both providers disconnected. Keep tests synthetic and report the actual devices covered. A failure is filed as a bug with exact steps; it is not fixed in this PR.

**Handoff**  Verify Search, keyboard, local effects, granted views, provider loss and the run link with core fixtures. Send the evidence to L104. This task covers the full bar. Earlier releases use the narrower checks in each feature PR.

**Flags**  Registers no flag and changes no product code. Every check runs with the wave-13 flags off and on.

**UI**  Verify the bar's screens against UI.md; this task adds tests and evidence only.

- Walk UI.md sections 21 to 23, 31, 33, 34 and 36 in day and night, at 390 × 844 and 1180 × 820, at 200% text, by keyboard alone and with TalkBack.
- Count taps and time to the first result for each journey, against today's route with the flags off.
- List every string that differs from UI.md section 3 and every demo string found. Both lists must be empty before Ready.
- Evidence is redacted text in `docs/current/action-bar/`, laid out as `plan/wave13/release-matrix.csv`. No screenshot with real data.

**Tests**  Assert one linked timer, one capture, an editable proposal, widget fallback, one workflow run, no purchase, stale links denied and no private query in remote logs. Run the affected existing suites and record actual results in `docs/current/OS-L93.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/search/action-journey.test.tsx, tests/unit/v7/search-privacy.test.tsx`

**Out of scope**  Changing test budgets, coupling the first local release to later features or approving production rollout.

Scope: `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/v7/**`, `docs/current/action-bar/**`, `docs/current/OS-L93.md`

Dependencies: none

**Owner check after merge**  Compare the old route and the bar for the same three requests. Report unnecessary steps or surprises.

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

### 07  Release checks for each journey

Use synthetic accounts and a test workspace. Compare each journey with today’s route. Record the exact build, owner scope, flag combination, number of activations and observed result.

| Journey | What to exercise | Pass condition |
| --- | --- | --- |
| Local search | Open a path, start linked study twice rapidly, close the app during the response and return. Save a note with and without an attachment. | One timer and one capture. No delayed reply steals focus. Back restores the draft. A failed navigation can be retried independently. |
| Phone share | Share two study sources and fail the second upload. Share one payment twice, then a balance image. | One path with a recoverable queue. One expense. The balance difference goes to Review. No new income or inferred purchase. |
| Money | Change the layout, adjust a target, record personal use, reverse it, then apply a dated interest revision in a fixture. | Stock and weekly goals recalculate. Spending changes only with a financial entry. Estimates never create credits. Old links still open. |
| Agent and view | Deny a scope, disconnect a provider, switch owner and revoke a widget measure while a chart is visible. | No private data reaches a host by default. Revoked values disappear from charts, text and accessibility labels. Local actions remain usable. |
| Drive and return | Bind one version, revoke it, replace it, run once, switch tabs, lock, resume and deny an external effect. | Missing access pauses work. Revalidate the file and tab. One receipt, zero purchases and a working Stop. A rejected action stays rejected. |

Before activation, run the relevant slice with its flags both ways. L93 later covers the complete bar. L104 adds cross-feature and real-device evidence. Neither task substitutes for the integration PR gates.

### Contract · Retain existing behavior

Use the existing search event, overlay and entry points. Keep the full-screen phone sheet, centered panel on wide screens, keyboard shortcuts, accessible group counts, private Money scope and a final explicit Ask row. Never ship an independent command center. The sample selectors are outside the proposed product.

Existing exact commands are /task, /note, /timer, /log, /review, /read, /settings and /research. Existing URLs, scoped searches, calculations and Money intents keep their precedence. Check private scope before considering a host. Search may already use an authenticated owner-scoped index. Local intent parsing does not imply the entire data set is offline. No search-as-you-type request reaches an attached agent.

### Contract · Release measurement

Compare the current path and the proposed bar on the same signed-in test fixture. Measure time from submission to useful result, activation count, choice corrections, duplicate effects and successful return. The local target is one deliberate activation for linked study or note capture after entering the text. Treat the existing 50 ms initial result merge and the index budget as regression constraints. Showing a fallback after three seconds is a UI choice. Actual pickup latency depends on the provider.

Use fresh fixtures at 390 × 844 and 1180 × 820, day and night, 200% text, TalkBack and keyboard. Verify owner switch, expired grants, no connection, offline retry, killed app, stale tab and late response. Log only operation kinds, timing, counts and coarse outcome codes. No raw query, capture text, destination contents, web page or financial values belong in telemetry.
