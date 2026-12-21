# OS-L88 · Capture notes and tasks in place

lemma · roadmap · wave 13 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F12](OS-F12.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L88 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F12's **Stack** section, the Stack section decides.

**Needs**  OS-L86, OS-L94  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Capture · PDF pages 16, 23 · screens `plan/wave13/ui/capture.png`, `plan/wave13/ui/saved.png` · `plan/wave13/UI.md` sections 1, 23 and 4  
**First action**  Join files

**Done**

1. Save notes and tasks once from the bar.
2. Preserve the original text and selected files.
3. Route richer requests to the right draft.
4. Restore the query after Save or a valid Undo.

**Implementation contract**  Use one capture ID across a retry with identical files. Reconcile an uncertain task result before trying again. Keep unsaved content owner-local and clear it on account change. Never promote a note to a task by guessing. If a due date or attachment is unsupported by the inline form, preserve the text and route to the existing editor. Suppress web and agent suggestions for the draft. This task owns the one adapter from selected file references to capture, in `src/features/attachments/adapters/**`; the intake itself stays with OS-L94. Capture text never reaches a provider, the web or an attached agent, and never appears in telemetry.

**Handoff**  Own the only adapter from selected refs to capture and the L86 action preview. Resolve registered selection destinations for New Path, Money and Drive when enabled. Respect each destination’s own effects and confirmation. Test the old capture flow with intake off.

**Flags**  Registers no flag. In-place capture is behind `actionBar`; files in a draft also need `fileIntake`. With `fileIntake` off the draft takes text only and the existing capture sheet is unchanged.

**UI**  Build the capture draft and the saved receipt as specified in UI.md section 23.

- The draft opens as `Note` or `Task` from an explicit prefix only (`note …`, `task …`); the `Note | Task` switch keeps the text. Fields are labelled `Note text` and `Task title`. A due date or a file the draft cannot hold offers `Open in editor` with the text carried over.
- Files appear as OS-L94's chips, with `Use files in…` as the way to send them somewhere else. While a draft is open the bar shows no web, agent or Ask row.
- Typing and Enter never save. `Save note` or `Save task` is the one primary (UI.md 1.3).
- The receipt shows exactly the text that was saved, where it went and `Just now`. The capture shows different text and `Saved in this demo session.`; neither ships.
- `Undo` removes the item only while it is unchanged; otherwise `This note changed. Open it to review.`
- States: `Saving…`, `Checking whether it saved…` after a lost response (never a second copy), `Not saved — try again` with the text kept, and offline as today's capture behaves. Unsaved text is kept per owner on this device and never shown to another owner.

**Tests**  Check multiline notes, private text, task titles, multiple taps, save timeout, file handoff, version mismatch on Undo, account rotation and recovery of unsaved edits. Assert one saved item after a double tap and after a lost response, that the Ask row is absent while drafting, and that `tests/unit/v7/search-privacy.test.tsx` still passes with the new adapter. Run the affected existing suites and record actual results in `docs/current/OS-L88.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/search/action-capture.test.tsx, tests/unit/v7/search-privacy.test.tsx, tests/mcp/sql/os-l88-note-undo.mjs`

**Out of scope**  Another storage model or sending unsaved capture text to a host.

Scope: `src/features/search/**`, `src/app/v7/QuickCaptureSheet.tsx`, `src/data/quick-captures/**`, `src/data/tasks/**`, `tests/unit/quick-captures/**`, `src/features/attachments/adapters/**`, `tests/unit/v7/search-privacy.test.tsx`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `docs/current/OS-L88.md`, `supabase/migrations/20261224013600_os_l88_note_undo.sql`, `tests/mcp/sql/os-l88-note-undo.mjs`

Dependencies: none

**Owner check after merge**  Edit a note, save, undo, then try a task. Check that no duplicate item appears.

## Control notes at registration

- Scope adds `tests/unit/v7/search-privacy.test.tsx`, which the focused line names and the proposed scope left out. `tests/unit/flags.test.ts` is dropped from the proposed scope: this task registers no flag, and that file belongs to the tasks that do.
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

### 23  Capture without leaving the page

Tap Capture or type a clear note or task instruction. Edit the content directly in search. Keep the previous destination underneath.

<img alt="Quick capture draft" width="300" src="../plan/wave13/ui/capture.png"> <img alt="Saved receipt" width="300" src="../plan/wave13/ui/saved.png">

*Left: Quick capture draft (`plan/wave13/ui/capture.png`). Right: Saved receipt (`plan/wave13/ui/saved.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Edit the note inline → Receipt with Undo**

**Start with the original words**  Strip only an explicit command prefix. Let the owner edit line breaks and switch the destination. Phrases like “tomorrow” remain text unless the owner chooses a supported scheduling field.

**Save through Lemma**  Use the same capture API and stable capture ID on retry. The existing sheet handles attachments and richer fields. Task creation uses the existing task service.

**Return with confidence**  Show where the item went. Undo checks the current version or capture state. If a response is uncertain, reconcile before trying again. Never send an unsaved draft to a host by default.

*OS-L86  ·  OS-L88  ·  OS-L94*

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
