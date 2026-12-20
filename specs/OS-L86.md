# OS-L86 · Extend the existing Lemma bar with one next action

lemma · roadmap · wave 13 · priority 1 · one approval · proposed

**Bundle**  Built in [OS-F12](OS-F12.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L86 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F12's **Stack** section, the Stack section decides.

**Needs**  OS-L85  
**Base**  `integration/lemma`, or an eligible open parent branch in the same repository within the current stack depth. Prepare against a parent's spec while it is in flight and re-check its landed signatures before Ready.  
**Design**  Core · Search overlay · PDF pages 12, 21, 22, 23 · screens `plan/wave13/ui/empty.png`, `plan/wave13/ui/find.png`, `plan/wave13/ui/study.png`, `plan/wave13/ui/darkfocus.png`, `plan/wave13/ui/capture.png`, `plan/wave13/ui/saved.png` · `plan/wave13/UI.md` sections 1, 21, 22, 23 and 4  
**First action**  Extend sheet

**Done**

1. Show a single primary result, a path link and relevant alternatives.
2. Preserve full-screen phone, wide overlay, keyboard shortcuts and focus restoration.
3. Keep partial matches local while typing and mark agent origin on returned proposals.

**Implementation contract**  Retain v7:search, Today, scoped entry and Ctrl/Cmd+K. Start with one query field. A selected internal result can open directly. Ordinary Enter searches or inspects a proposal. Explicit named activation starts a mutation. Do not reorder a selected row on a late response. Enter interactive mode outside the combobox for forms and charts. Back restores query and scroll. Keep Ask last. In `src/app/v12/**` change only the shell's search entry and return-focus wiring. The attachment slot is a mount point: it renders OS-L94's component when present and nothing otherwise.

**Handoff**  Own search sheet layout, keyboard and return focus. Expose one optional attachment slot. Reuse the existing intake mount when present and preserve text-only behavior with fileIntake off.

**Flags**  Adds no flag. Everything here renders only while `actionBar` (OS-L85) is on; the attachment slot renders only while `fileIntake` (OS-L94) is also on. With `actionBar` off the sheet is exactly the base.

**UI**  Build the bar's layout as specified in UI.md sections 21 to 23.

- Before typing (capture `empty.png`): `Now` (a running timer or active run, one row each, only when present), `Recent` (at most three destinations) and `Try a request` (at most two examples built from the owner's own latest path; none when there is no path). `Capture` stays in the header.
- One primary result (captures `find.png`, `study.png`): a card with a kicker naming the kind (`Best match`, `Suggested action`, `Quick capture`, `Workflow`), an origin chip (`On device`, or `From <host>` on a returned proposal), the title in the display face, a breadcrumb or subtitle, the ordered steps when there are several, and the buttons. Alternatives follow under one heading, at most three. The Ask row is last.
- Enter on free text searches or inspects; it never starts a write. A selected row whose action has effect class `none` opens on Enter. Buttons that write sit outside the listbox and are reached with Tab; the card's accessible name reads kind, title and subtitle as one sentence.
- The selected row does not move when slower results arrive: new groups append below and their counts are announced politely. Back and Escape restore the query, the selected row, the cursor and the scroll.
- The field keeps the Today slot's words (`Search or ask Lemma…`), and the clear control shows only when there is text. The last row reads `Ask <host>` only when `actionBarAgents` is on and a tested binding exists; otherwise today's Ask row is unchanged.
- States: no results (`NoResults`, with `Capture this as a note` and the Ask row); ambiguous target (a `Which one?` chooser with a distinguishing subtitle per row); stale destination (`That path was renamed or removed`, fresh results below); offline (results on this device and one slim offline banner); Money locked (Money rows replaced by `Unlock Money to see results`); IME composition (no selection change until it ends).
- Phone: the existing full-screen sheet. Wide: the existing centred panel, with the card and its buttons inside the panel width. At 200% text the buttons stack and no label truncates.

**Tests**  Test IME composition, Enter on an ambiguous result, delayed provider response, Back, Escape, selection stability, flag off, TalkBack names and 200% text at 390 and 1180 px. Assert that Enter on free text dispatches no action whose effect class is not `none`, that the Ask row is last in every state, and that the flag-off markup matches the base. Run the affected existing suites and record actual results in `docs/current/OS-L86.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/search/action-bar.test.tsx, tests/unit/v7/search-privacy.test.tsx`

**Out of scope**  New navigation roots, parallel search sheets or automatic model calls.

Scope: `src/features/search/**`, `src/app/v7/SearchSheet.tsx`, `src/ui/v8/UniversalBarSlot.tsx`, `src/app/v12/**`, `tests/unit/v7/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `docs/current/OS-L86.md`

Dependencies: none

**Owner check after merge**  Open Search from Today, follow a result and press Back. Verify the same query, selected row and cursor.

## Control notes at registration

- Scope drops `tests/unit/flags.test.ts`: this task registers no flag. `tests/unit/v7/search-privacy.test.tsx` exists and is extended here, never loosened.
- The captures show a clear control in an empty field and `Search or ask Lemma` without the ellipsis; the registered copy keeps the app's existing string and hides the control until there is text.
- The `Now` group is in the plan's text (`Show an active run or timer when relevant`) but in no capture; UI.md section 21 specifies its rows.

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

### 21  Start where you already are

Keep the Today search field, the existing Search sheet and Ctrl/Cmd+K. The five shortcuts outside the phone belong to the prototype only.

<img alt="Search before typing" width="300" src="../plan/wave13/ui/empty.png"> <img alt="One resolved destination" width="300" src="../plan/wave13/ui/find.png">

*Left: Search before typing (`plan/wave13/ui/empty.png`). Right: One resolved destination (`plan/wave13/ui/find.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Existing entry point → One resolved destination**

**Before typing**  Show an active run or timer when relevant, then a few recent destinations. Keep the Capture action within reach. No new bottom tab, separate assistant home or mode selection.

**While typing**  Resolve familiar commands on the device. Preserve ordinary results and the existing permissions for indexed search. Keep the selected row stable when slower providers return.

**On submit**  “Open topology” can follow the one valid internal link. Plain “topology” shows the path and its checkpoint. Back restores the query. A tie asks which path before starting anything.

*OS-L85  ·  OS-L86*

### 22  Two actions, one decision

“Start a 25 min timer and let’s study topology” needs a study destination and a timer linked to that destination.

<img alt="Suggested action" width="300" src="../plan/wave13/ui/study.png"> <img alt="Checkpoint with the timer running, night theme" width="300" src="../plan/wave13/ui/darkfocus.png">

*Left: Suggested action (`plan/wave13/ui/study.png`). Right: Checkpoint with the timer running, night theme (`plan/wave13/ui/darkfocus.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Review the request → Study with the timer visible**

**Resolve first**  Use the current owner’s path and checkpoint. Show both in the preview. If two paths match, ask only for the missing choice. An unavailable target cannot silently start a timer.

**Start once**  Start & open creates one linked study entry, then opens the checkpoint. Open only follows the link. The two actions stay separately testable and replaying the link cannot start a second timer.

**Keep studying**  The timer stays visible beside the checkpoint. Pause, Resume and Undo use the existing study entry. On a navigation failure offer Retry opening while preserving the running timer.

*OS-L85  ·  OS-L86  ·  OS-L87*

### 23  Capture without leaving the page

Tap Capture or type a clear note or task instruction. Edit the content directly in search. Keep the previous destination underneath.

<img alt="Quick capture draft" width="300" src="../plan/wave13/ui/capture.png"> <img alt="Saved receipt" width="300" src="../plan/wave13/ui/saved.png">

*Left: Quick capture draft (`plan/wave13/ui/capture.png`). Right: Saved receipt (`plan/wave13/ui/saved.png`). The captures use sample data; `plan/wave13/UI.md` decides copy, states and names.*

**Edit the note inline → Receipt with Undo**

**Start with the original words**  Strip only an explicit command prefix. Let the owner edit line breaks and switch the destination. Phrases like “tomorrow” remain text unless the owner chooses a supported scheduling field.

**Save through Lemma**  Use the same capture API and stable capture ID on retry. The existing sheet handles attachments and richer fields. Task creation uses the existing task service.

**Return with confidence**  Show where the item went. Undo checks the current version or capture state. If a response is uncertain, reconcile before trying again. Never send an unsaved draft to a host by default.

*OS-L86  ·  OS-L88  ·  OS-L94*

### Contract · Retain existing behavior

Use the existing search event, overlay and entry points. Keep the full-screen phone sheet, centered panel on wide screens, keyboard shortcuts, accessible group counts, private Money scope and a final explicit Ask row. Never ship an independent command center. The sample selectors are outside the proposed product.

Existing exact commands are /task, /note, /timer, /log, /review, /read, /settings and /research. Existing URLs, scoped searches, calculations and Money intents keep their precedence. Check private scope before considering a host. Search may already use an authenticated owner-scoped index. Local intent parsing does not imply the entire data set is offline. No search-as-you-type request reaches an attached agent.
