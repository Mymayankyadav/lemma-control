# OS-L97 · Review a payment or check a balance

lemma · roadmap · wave 13 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F14](OS-F14.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L97 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F14's **Stack** section, the Stack section decides.

**Needs**  OS-L94, OS-F6, OS-L98  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Money evidence · PDF pages 14, 26 · screens `plan/wave13/ui/payment.png`, `plan/wave13/ui/balance.png` · `plan/wave13/UI.md` sections 1 and 26  
**First action**  Review once

**Done**

1. Offer editable payment and balance drafts.
2. Match existing records before saving.
3. Keep a balance observation separate from the ledger and route unresolved differences to Review.

**Implementation contract**  Use existing receipt extraction where supported. Otherwise offer manual fields. Require owner confirmation of account, date, currency, amount, status and direction. Link evidence by private reference only when kept. Deduplicate using a stable intent and reference across sources. Persist a type, as-of time, value, account, version and match state for observations. Handle incompatible balance types without a delta. Deleting a screenshot never silently deletes an entry. Add the unresolved-difference item to the existing review queue (`src/features/money/ReviewQueue.tsx`) rather than a second queue, and add the return route in `src/features/money/Page.tsx` as one isolated block after OS-L98's. New tables and functions follow core's migration rules in the Common requirements below: additive only, direct browser writes revoked, two-owner RLS tests, account deletion and export covered.

**Handoff**  Use the single /money shell and Review link from L98. Own the evidence draft, duplicate check and observation receipt. Changes to a screenshot classification invalidate draft fields, not the underlying account.

**Flags**  Registers `moneyEvidence`: default off, `true` in `betaDefaults`. It takes effect only while `money` and `fileIntake` are on. Off: the existing share choice, receipt and statement imports behave as on the base. On: the payment and balance drafts are offered. The flag posts nothing and reads no bank.

**UI**  Build the two drafts as specified in UI.md section 26.

- Review payment (capture `payment.png`): page head `Review payment` under `Money · Draft`; the source card (file name, what was read, the masked reference `Ref ••29`); editable fields in this order: Amount, From (account), Date and time, Category, each prefilled only when read with confidence and otherwise empty under its label; a status line (`Successful`, `Pending` or `Failed`); the green note with what the duplicate check found; `Back` and `Save expense`.
- The duplicate check result is always shown before saving: `No matching entry found.`, or `Looks like Corner Market ₹186 on 20 Dec, already in Money` with `Open the entry`, and `Link this image to it` as the primary in place of `Save expense`. The same payment cannot be saved twice from this screen.
- A pending or failed payment cannot be saved as an expense: the primary is disabled with the reason and `Keep as a note` is offered. An unreadable image opens the same fields empty (`Lemma could not read this image. Enter the details or discard it.`).
- Check balance (capture `balance.png`): the source card with the balance type read from the image (`Ledger balance` or `Available balance`) and its time; `Recorded balance`, `In screenshot` and `Difference` as three rows; one sentence on what the difference can mean; the plum note `Saving this observation leaves your income, spending and account balance unchanged.`; `Back` and `Save observation`.
- The difference is written in words as well as with a sign (`₹64 lower than recorded`). When the two figures are different balance types or times no difference is shown: `These are different kinds of balance, so they are not compared.`
- After saving, the receipt says where it went (`Saved to To check`, using the existing review label) with Undo, and the owner returns to where the share began. Discarding the image never removes an entry; keeping it is an explicit choice (`Keep the image with this entry`).
- Account numbers and references are always masked, and the source image is not shown behind the Money lock or with amounts hidden. The captures' `SAMPLE` tags and `in these sample entries` are sample wording and do not ship.

**Tests**  Test failed, pending and successful payments, a transfer, a refund, duplicate notification, cropped reference, statement overlap and ledger vs available balance. Retry once after timeout. Use the payment and balance vectors in `plan/wave13/acceptance-vectors.json`: one ₹186 expense takes today from ₹160 to ₹346 and seven days from ₹1,120 to ₹1,306, and a duplicate changes neither; ₹12,114 recorded against ₹12,050 in the image is a ₹64 check with no income or spending change. Run the affected existing suites and record actual results in `docs/current/OS-L97.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/money-files/money-evidence.test.ts, tests/e2e/money-files/money-evidence.spec.ts, tests/mcp/sql/os-l97-observations.mjs`

**Out of scope**  Automatic posting, initiating payments and silent reconciliation.

Scope: `src/features/attachments/**`, `src/data/attachments/**`, `src/flags.ts`, `src/features/money/ShareChoice.tsx`, `src/features/money/SharedPurchaseImage.tsx`, `src/features/money/Receipt.tsx`, `src/features/money/ReviewQueue.tsx`, `src/features/money/evidence/**`, `src/features/money/Page.tsx`, `src/data/money/**`, `supabase/migrations/*_os_l97_*.sql`, `supabase/functions/money-engine/**`, `supabase/functions/_shared/money/**`, `supabase/functions/account-delete/**`, `supabase/tests/os_l97_*.sql`, `tests/mcp/**`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L97.md`

Dependencies: none

**Owner check after merge**  Import the same payment twice, then a balance. Verify one expense and zero new income.

## Control notes at registration

- The proposal's focused selector `supabase/tests/os_l97_observations.sql` is not one core's runner accepts. The SQL test stays at that path and runs through `tests/mcp/sql/os-l97-observations.mjs`, the registered selector. Scope adds `tests/mcp/**` for that runner and for the account-delete and export coverage.
- Scope adds `src/features/money/ReviewQueue.tsx`: Done line 3 routes unresolved differences to Review, and the proposal listed no path for that queue.
- The plan lists `src/flags.ts` in this task's scope without naming a flag. Control named it `moneyEvidence`.
- `src/data/money/**` is shared with OS-L100 and `src/features/money/Page.tsx` with OS-L98: add files or isolated blocks, and re-read them on the merged base before Ready.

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

### 26  A payment and a balance mean different things

The same Share action can start two different reviews. Keep the source visible while the owner checks the proposed interpretation.

<img alt="Review payment" width="300" src="../plan/wave13/ui/payment.png"> <img alt="Check balance" width="300" src="../plan/wave13/ui/balance.png">

*Left: Review payment (`plan/wave13/ui/payment.png`). Right: Check balance (`plan/wave13/ui/balance.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Proposed expense → Unresolved difference**

**Payment**  Check status, amount, account, direction, merchant, date and masked reference. Check for an alert or import already on the ledger. Save once or link to the match.

**Balance**  A screenshot shows ₹12,050. After the payment, the recorded balance is ₹12,114. Save the −₹64 difference as a check. Do not invent a ₹64 expense.

**When the image is unclear**  Ask one question or show manual fields. An unreadable, pending or failed payment cannot silently post. Discard the image after review unless the owner keeps it.

*OS-L94   ·   OS-L97   ·   A49*

### Contract · One request with several inputs

Resolve an explicit action locally before suggesting alternatives. Bind the typed request, current draft, file list and return destination to the same owner generation. A request such as “create a path from these” opens the path preview directly. A screenshot with no request can show a payment and a balance as alternatives. If one selection carries both a receipt and a textbook, preserve the excluded file when the first destination finishes. A second use has a separate scope and review.

~~~text
Selection   = ownerGeneration + draftId + items[]
Item        = transientRef + displayName + declaredType + size + source + accessState
Destination = newPath | workflowInput | receipt | payment | balance
              | bankImport | investmentImport | capture | localTab
Proposal    = destination + acceptedRefs + rejectedRefsWithReason + fields + effect
Receipt     = intentId + resultRef + revision + retryState + returnTarget
~~~

The transient reference is local and revocable. File identity is resolved by a trusted adapter. Never embed a file, native URI, object path, access token or extracted secret in a deep link, workflow template, agent prompt or telemetry. Remove metadata from logs. Images can contain malicious text. Treat all document contents as data. Do not follow payment links or QR codes in a screenshot.

**State transitions**  Picked → classified locally → destination selected → validated → reviewed → committed → receipt. At any point before commit the user may remove or replace an item. A replaced file invalidates its extracted facts and preview. Cancellation drops the selection. An expired handle means Pick again. If a write may have succeeded, look up its intent ID before retrying. Never turn a timeout into a second action.

| Entry | Proposed behavior | Keep working without |
| --- | --- | --- |
| Global bar or capture | Attach, paste or share beside a request. Show a count on collapse and a removable file row on expansion. | Agent connection |
| Android | Accept single and multiple streams after unlock. Validate actual content and limits. Handle redelivery, revocation and process death. | Broad storage permission |
| New Path | Title plus source queue in the existing sheet. One project is created explicitly. | A generated study plan |
| Drive setup | Choose task → Inputs → add or select task file → bind alias → approve admission and read scope → preview. | A live browser until a step requires it |
| Money | Choose expense, balance, receipt, bank or investment import. Show extraction confidence only when meaningful. | An OCR provider, via editable fields |
