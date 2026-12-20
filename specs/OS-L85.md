# OS-L85 · Register typed actions and safe destinations

lemma · roadmap · wave 13 · priority 1 · 🔒 · two approvals · proposed

**Bundle**  Built in [OS-F12](OS-F12.md): one PR for the whole bundle, titled with the bundle's ID. Never open a PR for OS-L85 alone. Its Done, Tests, Scope and notes below apply in full. Where its **Base** line differs from OS-F12's **Stack** section, the Stack section decides.

**Needs**  OS-F5, OS-F10  
**Base**  `integration/lemma`. Every need is done, so this task can start as soon as BOARD.md lists it.  
**Design**  Core · Search primitives · PDF pages 10, 21, 22 · screens `plan/wave13/ui/empty.png`, `plan/wave13/ui/find.png`, `plan/wave13/ui/study.png`, `plan/wave13/ui/darkfocus.png` · `plan/wave13/UI.md` sections 1, 21, 22 and 4  
**First action**  Define actions

**Done**

1. Introduce actionBar and an allowlist of action IDs, typed arguments, resource resolvers and effect classes.
2. Match common requests locally.
3. Reject unknown actions, stale objects and ambiguous targets before any write.

**Implementation contract**  Preserve existing exact URL, scope, slash-command, calculation and Money precedence. Recognize “focus for 25 minutes on topology” and “start 25 min timer and let’s study topology” as the same ordered intent. Resolve a path from authorized Search results, then its current checkpoint from Study. A model can choose candidate tokens only. Build internal destinations via registered routes. Do not use arbitrary model URLs. Each operation declares its preview, required grants, failure behavior and compensation. Return the plan's `Result` union (`Navigate`, `Preview`, `CaptureDraft`, `View`, `Workflow`, `Clarify`, `Unavailable`) as a typed, serialisable value with a schema version; a consumer treats an unknown kind as `Unavailable`. Resolvers read only the signed-in owner's permitted data and bind each candidate token to the owner generation and query revision; a token from another generation or revision is stale. In `src/ui/v8/UniversalBarSlot.tsx` and `src/app/v7/searchModel.ts` change only what registration needs; layout and copy belong to OS-L86.

**Handoff**  Own the action vocabulary, preview effects, receipt shape and registered destinations. Accept opaque selection IDs from the caller. Keep files optional and avoid importing the picker. Publish fixture requests for L86, L88, L89 and L91.

**Flags**  Registers `actionBar` in `src/flags.ts`: default off, `true` in `betaDefaults`. It takes effect only while `universalSearch` is on. With `actionBar` off, search, slash commands and the Ask row behave exactly as on the base. The flag grants nothing: no source, provider, read or external effect.

**UI**  No screen changes in this PR. It fixes the vocabulary every later bar screen shows, so later tasks do not invent their own.

- Each registered action declares its label (verb first, naming its object: `Open checkpoint`, `Start & open`, `Save note`), its effect class (`none`, `local write` or `outbound request`) and the receipt it returns. The effect class decides the affordance: a `none` action may run from Enter on a selected row; anything else runs only from its own named button (UI.md 1.3).
- `Clarify` and `Unavailable` carry a reason code and the sentence the owner reads, from the table in UI.md section 4. No raw error text, slug or internal ID reaches the screen.
- Both word orders of the linked-study request resolve to the same ordered preview: timer first, then checkpoint. A duration comes from the text or, when the text has none, from the owner's own default preset; never from a constant in the registry.
- With the flag on and no later wave-13 task landed, the bar looks and behaves as it does today. Record that in `docs/current/OS-L85.md`, with the fixture requests published for OS-L86, OS-L88, OS-L89 and OS-L91.

**Tests**  Compare both word orders, a path and a checkpoint with the same name, stale slugs, two owners, unknown operations and the old slash suite. Check that private Money text stays on device. Assert the flag default and the beta default, that the registry is inert with `actionBar` off, that an unknown `Result` kind degrades to `Unavailable`, and that no matcher or resolver issues a network request for Money-scoped text. Run the affected existing suites and record actual results in `docs/current/OS-L85.md`.

**Focused tests**  One line in the PR body, as written. Each selector is a literal tracked path; list only tests this PR owns or extends.

`Focused tests: tests/unit/search/action-registry.test.ts, tests/unit/flags.test.ts`

**Out of scope**  Any execution, new search index or outbound agent request.

Scope: `src/features/search/**`, `src/flags.ts`, `src/ui/v8/UniversalBarSlot.tsx`, `src/app/v7/searchModel.ts`, `src/data/search/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L85.md`

Dependencies: none

**Owner check after merge**  Resolve a path from Search. Rename it and verify a fresh lookup before opening.

## Control notes at registration

- Scope and the focused line are registered as proposed. Every path exists on `integration/lemma` except the new `tests/e2e/action-bar/**` and the new test file.
- `src/features/search/**` is shared with OS-L86 to OS-L92, OS-L94 and OS-L103. This task owns the registry, matcher and result types; later tasks add one adapter each and do not reshape these types without a Spec question.
- The flag name and owner come from the plan. Its dependency on `universalSearch` is Control's addition: `LemmaBar` renders only while that flag is on.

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

### Contract · Retain existing behavior

Use the existing search event, overlay and entry points. Keep the full-screen phone sheet, centered panel on wide screens, keyboard shortcuts, accessible group counts, private Money scope and a final explicit Ask row. Never ship an independent command center. The sample selectors are outside the proposed product.

Existing exact commands are /task, /note, /timer, /log, /review, /read, /settings and /research. Existing URLs, scoped searches, calculations and Money intents keep their precedence. Check private scope before considering a host. Search may already use an authenticated owner-scoped index. Local intent parsing does not imply the entire data set is offline. No search-as-you-type request reaches an attached agent.

### Contract · Proposed return type

~~~text
Result =
  Navigate { destinationKind, candidateRef }
  | Preview { invocationId, orderedActions, effectSummary }
  | CaptureDraft { kind, editableText, attachmentRefs? }
  | View { packageRef, version, allowedMeasureAliases, placement }
  | Workflow { taskRef?, planRef?, draftRef?, revision?, limits }
  | Clarify { prompt, authorizedChoices }
  | Unavailable { reasonCode, safeAlternatives }
~~~

The app supplies opaque candidate tokens from the signed-in owner's permitted data. The agent cannot create grants, select another owner or send a general-purpose executable link. Bind every response to the initiating owner generation, query revision, request ID, approved scope and expiry. Derive durable references and the route inside the app. Validate everything again at activation.

| Destination | Actual route or proposed adapter | Safety boundary |
| --- | --- | --- |
| Path | /p/{encodedSlug} | Read the active owner’s current project, then encode that slug. |
| Current checkpoint | /p/{encodedSlug}/cp/{encodedCode} | Resolve through Study after finding the project. Missing or stale checkpoint offers the path. |
| Timer | /focus | The existing slash command navigates here. A compound action reuses startup while keeping the checkpoint on screen. A link itself cannot start a timer. |
| Capture | QuickCaptureSheet and the registered note or task command | Attachments stay local to the capture flow. Reuse a stable save ID on a retry. |
| Workflow editor | /life?section=workflows | OS-L72. Opening or editing a draft does not publish or execute it. |
| Run details | /life?section=workflows&task={task}&run={run} | Reuse OS-L73's destination helper after landing. Reload authoritative state. Link arguments carry no decision authority. |
| Native Drive | Existing owner decision path and validated run reference | A38 and A42 guard the selected visible, unlocked tab. Browser effects require current approval. |
