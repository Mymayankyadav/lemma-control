# OS-L99 · Explain available cash, investments and deposits

lemma · roadmap · wave 13 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F13](OS-F13.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L99 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F13's **Stack** section, the Stack section decides.

**Needs**  OS-L98  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Financial views · PDF pages 15, 25, 29 · screens `plan/wave13/ui/money.png`, `plan/wave13/ui/available.png`, `plan/wave13/ui/assets.png`, `plan/wave13/ui/fd.png` · `plan/wave13/UI.md` sections 1, 25 and 29  
**First action**  Trace totals

**Done**

1. Connect the cash, expense, holdings and deposit views to current records.
2. Explain every total with its source and time.
3. Display a shortfall and stale or incomplete data explicitly.

**Implementation contract**  Calculate in minor units using balance-inclusion metadata, owner civil dates and the latest confirmed records. Subtract each uncovered obligation once. Respect liquidity, holds, bills, transfers, posted reversals, account exclusions and missing cost. Preserve different bank and market dates. Only show spendable cash after a maturity is actually available and counted exactly once. Reuse a trusted forecast when its assumptions match. `src/features/money/Interest.tsx` is shared with OS-L101: this task changes how totals are displayed and explained, not the accrual inputs.

**Handoff**  Use existing Money records for every built-in view. Publish trusted totals to L102. Include a flag-off path and a failing example for double-counted deposit principal.

**Flags**  Adds no flag. These views render inside the workspace, so only while `moneyWorkspace` is on; the investment views also need `moneyInvest`. With `moneyWorkspace` off the existing overview, Invest and Interest pages are unchanged.

**UI**  Build the three explanations as specified in UI.md sections 25 and 29.

- Available this week (capture `available.png`): a kicker with the period end (`Through Sunday · 20 Dec`), the amount in the display face, then the calculation as rows the owner can open: `Spendable accounts`, `Unpaid bills`, `Your buffer`, `Remaining`, each linking to its source list. Below: when the balances were last updated, the counted-once sentence, and a row `Kept separate — Deposits and investments`.
- The hero's three-part bar on Money home encodes bills, buffer and remaining as shares of spendable cash, with the same figures in its accessible name. It is left out when any part is unknown.
- A negative result is `Shortfall ₹…` with the row that causes it marked. A missing input replaces the amount with `Check inputs` and marks the row that needs attention; it is never ₹0.
- Investments (capture `assets.png`): kicker `Market value · <date of the quotes>`, the value, `Cost basis`, `Unrealised change` (replaced by `Add cost to see this` when cost is missing), the allocation bar with a legend row per holding, the green note that market change is separate from spendable cash, and a row to Deposits.
- Deposits (capture `fd.png`): kicker `Next maturity · <date>`, the principal, a sentence with the days remaining, then rows for the deposit (masked), `Maturity action`, `Interest due` and `Available now`. `Available now` stays ₹0, a recorded fact, until the repayment is in a spendable account. A deposit present in two feeds is one row.
- Every total names its source and time (`SBI ••42 · updated 09:20`). Stale data keeps the last figure, marks it `as of <time>` and offers `Update`. Sources keep their own dates and are never merged into one `today`.
- Bottom bars: a widget already on Money home shows `Edit widget`; a preview opened from Add widget shows `Edit widget` and `Add to Money`.

**Tests**  Cover holds, split expenses, reconciled transfers, partially paid bills, a reversed purchase, negative cash, an FD also present in holdings, stale quotes and missing cost. Use the available, investment and deposit vectors in `plan/wave13/acceptance-vectors.json`: ₹18,800 − ₹9,500 − ₹5,000 = ₹4,300; a new ₹186 debit gives ₹4,114 and a later snapshot that already includes it still gives ₹4,114; ₹84,600 − ₹80,000 = ₹4,600; a ₹25,000 deposit in two feeds counts once and stays out of spendable cash. Run the affected existing suites and record actual results in `docs/current/OS-L99.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/money-files/money-views.test.ts, tests/e2e/money-files/money-views.spec.ts`

**Out of scope**  Investment advice, trades, broker fixes and deposit renewal.

Scope: `src/features/money/workspace/**`, `src/features/money/AnswerOverview.tsx`, `src/features/money/Invest.tsx`, `src/features/money/Interest.tsx`, `src/data/money/workspace-projections.ts`, `src/data/money/value.ts`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `docs/current/OS-L99.md`

Dependencies: none

**Owner check after merge**  Open the cash calculation and verify that maturing principal is still excluded.

## Control notes at registration

- Scope drops `tests/unit/flags.test.ts`: this task registers no flag. The focused line is as proposed.
- The captures draw segment bars without saying what they measure. UI.md 1.6 requires every bar to encode a named quantity with a text equivalent; the lines above fix the two in this task.
- `src/data/money/workspace-projections.ts` is new. OS-L102 reads the trusted totals this task publishes; record their shape in `docs/current/OS-L99.md`.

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

### 29  What is available, and when?

Investments and deposits deserve distinct answers. Pin either next to spending or open them on demand.

<img alt="Investments" width="300" src="../plan/wave13/ui/assets.png"> <img alt="Deposits" width="300" src="../plan/wave13/ui/fd.png">

*Left: Investments (`plan/wave13/ui/assets.png`). Right: Deposits (`plan/wave13/ui/fd.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Portfolio value → Next maturity**

**Investments**  ₹84,600 is the last market value. Against ₹80,000 of known cost, the unrealised change is ₹4,600. Show the valuation date, individual holdings and any missing prices.

**Deposits**  Show principal, next maturity, credit instructions and availability. An unknown renewal instruction leaves the future cash amount uncertain.

**Count each amount once**  A fixed deposit can appear in both the holdings feed and account data. Resolve its identity before summing. Repayment moves principal to cash. Only credited interest is income.

*OS-L99   ·   OS-L101*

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
