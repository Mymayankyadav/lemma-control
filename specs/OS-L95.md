# OS-L95 · Start one study path from selected sources

lemma · roadmap · wave 13 · priority 1 · one approval · proposed

**Bundle**  Built in [OS-F14](OS-F14.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L95 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F14's **Stack** section, the Stack section decides.

**Needs**  OS-L94  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Study · PDF pages 13, 24 · screens `plan/wave13/ui/route.png`, `plan/wave13/ui/path.png` · `plan/wave13/UI.md` sections 1 and 24  
**First action**  Seed queue

**Done**

1. Open New Path with a suggested title and the accepted files in order.
2. Show progress per source.
3. Retry a partial upload on the same path and offer Open path.

**Implementation contract**  Reuse useNewPath, isSourceFile, useCreateProjectDraft and useAddSource. Ask for the title only when it cannot be inferred or is intentionally edited. Apply the existing cap and duplicate checks before upload. Preserve the project identity through retry and recover from a dropped acknowledgement by checking server state. Require fresh selection if a temporary handle is gone. Change `src/pdf/validate.ts` only if an accepted type needs it. It is on the run-everything list in core's test map; say so in the PR body when you touch it.

**Handoff**  Consume the intake adapter as a destination. Keep accepted sources in order. The capture sheet returns the path link through the existing project resolver. The attachment feature can ship before the action bar.

**Flags**  Adds no flag. The destination is offered only while `fileIntake` (OS-L94) is on; with it off the New path sheet opens and behaves as on the base.

**UI**  Build New path from files as specified in UI.md section 24.

- New path (capture `path.png`): page head `New path` under `Study · From files`; `Path name`, prefilled from the first source's title or file name and selected for editing; `Sources` in the order picked, one row each with type and size; the limits line (`PDF, TeX or Markdown · Up to 50 MB each.`); `Back` and `Create path`.
- After `Create path` each source row carries its own state: `Waiting`, `Uploading 40%`, `Added` or `Failed — Retry`. The primary becomes `Open path` as soon as the path exists, even while sources are still uploading.
- A failed source is retried on the same path from its own row. The screen never offers `Create path` again for the same draft: a repeat tap, a dropped acknowledgement and a return from the background all resolve to the one path.
- Unsupported files stay visible under `Not used here` with the reason (`Images cannot be study sources`); a duplicate says `Already in this path`; an expired handle says `Pick again`.
- The note under the sources describes what the button will do, so it uses the plum tone: `Creates one private path and adds these sources. A failed file can be retried without creating another path.`
- States: empty selection (button disabled, with the reason beside it); empty or taken name (message under the field); offline (button disabled, offline banner, draft kept); owner switch (draft dropped).

**Tests**  Mix PDF, Markdown, TeX and an unsupported image. Test duplicate content, empty input, the size boundary, mid-upload failure and a repeat tap. Assert one project. Assert one project after a double tap, after a lost acknowledgement and after retrying a failed source, and that per-source progress is announced once per state change. Run the affected existing suites and record actual results in `docs/current/OS-L95.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/money-files/new-path.test.ts, tests/e2e/money-files/new-path.spec.ts`

**Out of scope**  Automatic checkpoint generation and changing Reader ingestion.

Scope: `src/features/attachments/**`, `src/data/attachments/**`, `src/features/new-project/**`, `src/features/projects/v7/NewPathSheet.tsx`, `src/pdf/validate.ts`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `docs/current/OS-L95.md`

Dependencies: none

**Owner check after merge**  Create from two sources and retry only the failed source.

## Control notes at registration

- Scope drops `tests/unit/flags.test.ts`: this task registers no flag.
- The capture's green note describes what the button will do; by the tone rule in UI.md 1.4 it is plum, with the wording above.
- Per-source progress and partial failure are in the Done lines but in no capture; UI.md section 24 specifies them.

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
