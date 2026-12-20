# OS-L94 · Bring files into the Lemma bar and capture

lemma · roadmap · wave 13 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F12](OS-F12.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L94 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F12's **Stack** section, the Stack section decides.

**Needs**  OS-F5, OS-F10  
**Base**  `integration/lemma`. Every need is done, so this task can start as soon as BOARD.md lists it.  
**Design**  Core · Attachment intake · PDF pages 10, 24, 26 · screens `plan/wave13/ui/route.png`, `plan/wave13/ui/path.png`, `plan/wave13/ui/payment.png`, `plan/wave13/ui/balance.png` · `plan/wave13/UI.md` sections 1, 23, 24 and 26  
**First action**  Build intake

**Done**

1. Attach one or more files beside a request.
2. Retain order, inspect metadata and let the owner remove an item or choose a compatible destination.
3. Return to the same draft on Back.

**Implementation contract**  Add fileIntake behind existing Search and capture. Use an in-memory selection ID with owner generation, acquisition channel, display name, type hint, byte length and revocation. Resolve the bytes only inside the chosen destination. Preserve existing receipt, investment and statement routing. Detect ambiguous images before suggesting an expense. A mixed batch retains excluded items with reasons. Expose a stable adapter for the proposed action bar. The web side of the Android share hand-off is `src/platform/share.ts` (`routeShare`), `src/platform/start.ts` (`takeShares`, `handoffShares`) and `src/platform/bridge.ts` (`SharedItem`, `shareTake`, `shareAck`). Route shares through the new intake when `fileIntake` is on and keep every existing `ShareRoute` kind working unchanged when it is off. Publish the one-use reference shape A49 will send as a typed fixture in `docs/current/OS-L94.md`; the native side is not changed here. In `src/features/search/**` add only the attachment mount and its adapter. The registry, matcher, ranking and result types belong to OS-L85 and stay untouched. Limits and accepted types reuse the existing share rules (PDF, TeX and Markdown for study; images, CSV and spreadsheets for Money; 50 MB each; five at a time). A different limit is a Spec question.

**Handoff**  Own the selection lifecycle, capability checks and remove or replace events. Ship a picker mount usable by the existing bar and capture sheet. L88 owns the typed action adapter once both sides land. Do not change the search registry.

**Flags**  Registers `fileIntake`: default off, `true` in `betaDefaults`. Off: the capture sheet, the Android share hand-off (`routeShare`) and Money's share choice behave exactly as on the base. On: the attachment row and the `Use files in…` screen appear. The flag admits no file anywhere and grants no read.

**UI**  Build the attachment row and the `Use files in…` screen as specified in UI.md sections 23 and 24.

- Attachment row (bar and capture sheet): one removable chip per file in the order picked, with the name (middle-truncated, extension kept), type and size, and a 48 dp remove control named `Remove <name>`. Collapsed, the row reads `<n> files`. Adding, removing or reordering never clears the typed request.
- `Use files in…` (capture `route.png`): the chips, one `Suggested` destination with its reason, then `Other destinations`, each row saying its next step. A destination that cannot take every file says how many it takes; the rest stay listed under `Not used here` with a reason each. `Change selection` reopens the picker on the same draft.
- An image that could be a payment or a balance is never pre-classified as an expense: `Review a payment` and `Check a balance` are offered as equal rows (UI.md section 26).
- States to build and test: picker cancelled (same draft, no error), unknown type (`Lemma cannot open this type` on the chip, the other files still usable), over a limit (the reason on the chip), handle expired (`Pick again`), owner switched or app locked (selection dropped, no preview behind the lock), offline (selection kept; a destination that needs the network says so).
- Back from any destination returns to the same draft with the same files, text, cursor and scroll. The note under the destinations keeps the capture's wording and green tone: it states a present fact.

**Tests**  Cover mixed batches, unknown types, cancellation, owner switch and Back. Verify that search logs, assistant prompts, routes and draft storage contain no file bytes or native handles. Add a unit test of the share routing with the flag off and on under `tests/unit/platform/**`, and assert that a selection is dropped on owner change and on lock. Run the affected existing suites and record actual results in `docs/current/OS-L94.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/money-files/intake.test.ts, tests/e2e/money-files/intake.spec.ts`

**Out of scope**  OCR, storage admission, new path or ledger writes.

Scope: `src/features/attachments/**`, `src/data/attachments/**`, `src/flags.ts`, `src/features/search/**`, `src/features/capture/**`, `src/data/quick-captures/**`, `src/features/money/sharePurpose.ts`, `src/app/v7/QuickCaptureSheet.tsx`, `src/platform/share.ts`, `src/platform/start.ts`, `src/platform/bridge.ts`, `tests/unit/platform/**`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L94.md`

Dependencies: none

**Owner check after merge**  Attach two files, remove one and return with the original request intact.

## Control notes at registration

- Scope adds `src/platform/share.ts`, `src/platform/start.ts`, `src/platform/bridge.ts` and `tests/unit/platform/**`. The proposal gave no path for the web side of the share hand-off, which is where Android shares arrive today.
- `src/features/attachments/**`, `src/data/attachments/**`, `tests/unit/money-files/**` and `tests/e2e/money-files/**` are new. `src/features/money/sharePurpose.ts` exists and keeps its current classifications.
- `tests/unit/money-files/**` and `tests/e2e/money-files/**` are shared with OS-L95 to OS-L104: one test file per task, the one named in that task's focused line.
- The flag name and owner come from the plan.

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

### 24  Start a path with the files

Attach next to a request, use Android Share, or pick documents inside Study. A clear request can open the matching draft immediately.

<img alt="Use files in…" width="300" src="../plan/wave13/ui/route.png"> <img alt="New path" width="300" src="../plan/wave13/ui/path.png">

*Left: Use files in… (`plan/wave13/ui/route.png`). Right: New path (`plan/wave13/ui/path.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Choose a destination → Confirm one path**

**Keep the selection in sight**  Show names, size and destination. Remove a file without losing the prompt. Split a mixed batch with explicit reasons for anything left behind.

**Reuse New Path**  Suggest a title from the selected sources. Accept the existing PDF, TeX and Markdown types. The user can edit the name before creating one private path.

**Recover from partial success**  Show progress per source. Keep the created path ID and retry only missing uploads. Offer Open path once it exists. A suggested study plan is a separate action.

*OS-L94   ·   A49   ·   OS-L95*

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
