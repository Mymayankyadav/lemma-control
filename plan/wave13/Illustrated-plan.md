# Lemma Android · Unified execution plan

**Action Bar, Money and Files · Proposed roadmap wave 13 · 22 tasks in 2 repositories**

One request can start in the search bar, Android Share, Money or a workflow. Resolve its purpose locally, carry permitted file references, show the next useful action and return a receipt to the same place. The connected agent only handles a proposal that needs it. An approved calculation can appear in Search and be pinned to Money with its own access scope.

**What changed**  This document replaces the separate execution schedules for the Action Bar and Money & Files. Preserve OS-L85 through OS-L104, A48 and A49. Consolidate both proposed waves into a single proposed wave 13 so independent work can start together. The 26 earlier workflow, habits and Tutor tasks stay on the existing board. The proposal adds seven dependency links and one combined verification brief under OS-L104. Do not append either earlier task file as well.

**First action**  After registration, open four separate core work items in parallel, subject to actual board capacity. OS-L85 defines actions. OS-L94 introduces attachments. OS-L98 builds the Money home. OS-L101 versions account rules. The team can start with OS-L85 and OS-L94 if only two slots are available.

**Status and assumptions**  This is a planning handoff using the 21 Dec 2026, 02:47 IST board snapshot. The suggested wave number, stack order, owners of shared edits and new flag names are proposed decisions. No GitHub work was registered, assigned or merged. Screens are illustrative. No financial facts, external orders, banking terms, performance numbers or live provider modes have been verified through these mockups.

**Use the package**  The PDF starts with the execution path, includes the two indexes on pages 8–9 and the 22 briefs on pages 10–20, then shows the interaction designs on pages 21–36. The offline tracker calculates what could start as dependencies land. It exports a scenario CSV. The proposed YAML and individual scopes are inside the handoff.

## Contents

- [02 First four tasks](#p02)
- [03 Live dependencies](#p03)
- [04 Request flow](#p04)
- [05 Ownership](#p05)
- [06 Execution order](#p06)
- [07 Release tests](#p07)
- [08 Board · stages 1–2](#p08)
- [09 Board · stages 3–5](#p09)
- [21 Search and Study](#p21)
- [25 Money and files](#p25)
- [31 Agents and Drive](#p31)
- [37 Merge and rollback](#p37)
- [Engineering contract and cutover](#contract)
- [Sources and PR heads](#evidence)

<a id="p02"></a>

## 02  Four tasks can start independently

All recorded prerequisites for these four proposals are done. Once Control registers the work, use separate core branches and coordinate the shared flags file. No Android change is required to start.

| Proposed task | First deliverable | Proof before dependent work lands |
| --- | --- | --- |
| OS-L85 · Actions | Define typed destinations and effects. Add fixtures for a focus session, one capture, a declined agent request and an ambiguous match. | Resolve a renamed path again. Reject a stale target. Demonstrate that typing or opening a link performs zero writes. |
| OS-L94 · Files | Build the private attachment picker, per-file validation and an owner-bound selection ID. Mount it on the existing capture and search surfaces. | Remove one of two files and keep the draft. Revoke access and switch owners. Demonstrate that no file bytes or handles reach search logs. |
| OS-L98 · Money | Add the new /money root with removable, reorderable built-in views. Preserve Log, Attach, Review and the old detail routes. | Save and undo a layout. Hide Inventory and still reach its history. Flip the flag off and open an existing deep link. |
| OS-L101 · Terms | Extend the existing interest engine with verified product versions, effective dates and source evidence. Start with synthetic cases. | A bank name saves a draft. A mid-month change alters only the eligible estimates. The ledger receives no new credits. |

Merge decision  ·  Fold both proposals into one proposed roadmap wave 13. Keep all 22 IDs and expand the final QA brief. Retire the two earlier YAML drafts. This is a planning package. No work has been assigned.

<a id="p03"></a>

## 03  Which features still need upstream work?

The board snapshot showed 348 tasks and 273 done. Fourteen proposed tasks have no unfinished external prerequisite in their dependency chain. Eight have at least one. Each still needs its proposed parents.

| Area | Observed state | Execution decision |
| --- | --- | --- |
| Current app | OS-F5, OS-F6, OS-F10, A23 and BUG2145 were done. OS-L63 and OS-L68–72 were done. Core integration #2205 was open in draft. | Reuse Search, Money, New Path, stock, Drive files and the workflow editor. Confirm installed flags. A board completion does not prove production rollout. |
| Run and routine | OS-L73 #2218 and OS-L74 #2216 were stalled. The run PR used the measures branch. | Continue the existing PRs under their orders. L91 can prepare against fixtures. Verify actual routine identity and run recovery before integration. |
| Goals and measures | OS-L75 #2215, OS-L78 #2207 and OS-L76 #2222 were stalled. The latter two were stacked. | L100 depends on L76. L102 depends on L75. L78 feeds the shared view chain indirectly. Preserve the built-in Money release. |
| Shared views | OS-L79 and OS-L80 were early. Their renderer and authoring work is shared with Goals, Workflows and Tutor. | Wait for verified versions and grants before activating L90 or L103. L103 adds Money as a placement with independent permissions. |
| Android | A38 #108 merged into Android integration. A42 #109 was stalled. A43 #110 was waiting. B56 was done. | A49 can follow L94. A48 waits for A42, A43, B56 and L91. A44 #111 governs optional local tabs. No new Kit change is proposed. |

The eight direct external blockers are OS-L73, 74, 75, 76, 79, 80 and Android A42, A43. Check live PRs again before branching. Stalled means continue the existing branch when ordered.

<a id="p04"></a>

## 04  One route from request to receipt

The starting point can be the bar, Android Share, a Money question or a workflow input. Keep owner, purpose and return destination attached to the same request.

**Direct**  Enter a request → resolve and validate locally → open a safe destination or preview a change → activate once → receipt.

**Assisted**  Approve a scoped request → receive a typed proposal → validate it as untrusted data → preview → activate once → receipt.

**Direct path**  Safe internal navigation opens a resolved destination. Local actions use the same checks before preview. A link never carries approval.

**Private data**  A selection identifies files on the device. An agent receives only expressly approved inputs. Money views read scoped totals through the trusted app.

**Uncertain result**  If a response is lost, check the existing receipt before retrying. Stop at unclear external effects. An expired attachment asks for a new selection.

<a id="p05"></a>

## 05  Who owns each shared change?

The two plans previously touched the same controls. Seven added dependency links make the handoffs explicit. Shared code stays inside the existing Lemma services.

| Boundary | Implementation owner | How the two plans meet |
| --- | --- | --- |
| Bar and files | L85 defines action types. L94 owns picker state. L86 owns the sheet, keyboard and attachment slot. | L88 now requires L94 and L86. Wire the action adapter once. Preserve a selected file and the typed request through Back, Cancel and retry. |
| Money review | L98 owns the Money root. L97 owns payment review, matching and balance observations. | L97 adds L98. Use the same review queue whether a screenshot enters via Search, Android Share or Money. |
| Drive input | L96 owns the input editor and grant checks. L91 owns the one-run receipt and link. | L91 adds L96. Recheck the exact input version at launch. A routine without files still works with intake off. |
| Generated views | L89 owns scoped consultation. L90 owns the Search placement. L102 supplies approved measures. | L103 adds L89 and L90. Reuse the same proposal and rendering pipeline for Money. Require separate grants for Search, Money, Tutor and Goals. |
| Android and QA | A49 delivers shares. A48 opens a verified run. L93 checks the complete bar in core. | L104 adds L93 and A48. It now consumes both Android walks and the core report, then tests cross-feature recovery and rollback. |

Several tasks touch the same files. Coordinate actual edits before stacking. In particular, serialize changes to flags.ts, the search registry, Money Page.tsx, manifests and the Android bridge.

<a id="p06"></a>

## 06  Five dependency stages, with overlap

A stage is the earliest possible position in this proposal. Advance each branch as soon as its own parents are satisfied. Use board status and current capacity to decide when to claim a task.

| Stage | Tasks in earliest order | Handoff and remaining gates |
| --- | --- | --- |
| 1  ·  Foundations | OS-L85, L94, L98, L101. Four independent core starts. If capacity is tight, begin L85 and L94 for the bar and files. | Agree the request, receipt and file reference formats in the PRs. Reconcile shared flag registrations in landing order. |
| 2  ·  Work surfaces | L86 and L89 after L85. A49, L95 and L96 after L94. L97 needs both L94 and L98. L99 and L100 follow L98. | The existing bar and Money home can ship independently. L100 also needs L76. A49 implements only file delivery. L89 needs a tested host for real use. |
| 3  ·  Journeys | L87 and L88 connect Study and capture. L90 shows approved results. L91 launches runs. L92 tests active pickup. L102 publishes Money measures. | L90 requires L79 and L80. L91 requires L73 and L74. L102 requires L75 and the completed financial calculations. Preserve manual and local fallbacks. |
| 4  ·  Completion | L93 verifies the complete bar. A48 verifies native run handoff. L103 offers agent-authored Money choices. | These can overlap. Test A48 against the actual A42 and A43 build. L103 needs authorized views and stock measures. No provider mode is enabled by default. |
| 5  ·  Release | L104 combines the integration evidence. The dependency graph reaches all 21 other proposals. | Reconcile current core and Android heads. Verify supported modes on Canary. Preserve the original flows with every new feature disabled. |

The longest new-task chains have five stages. One is L94 → L96 → L91 → A48 → L104. The configured stack depth is three. Wait for a parent to land before extending a full stack. Stages describe order only.

<a id="p07"></a>

## 07  Release checks for each journey

Use synthetic accounts and a test workspace. Compare each journey with today’s route. Record the exact build, owner scope, flag combination, number of activations and observed result.

| Journey | What to exercise | Pass condition |
| --- | --- | --- |
| Local search | Open a path, start linked study twice rapidly, close the app during the response and return. Save a note with and without an attachment. | One timer and one capture. No delayed reply steals focus. Back restores the draft. A failed navigation can be retried independently. |
| Phone share | Share two study sources and fail the second upload. Share one payment twice, then a balance image. | One path with a recoverable queue. One expense. The balance difference goes to Review. No new income or inferred purchase. |
| Money | Change the layout, adjust a target, record personal use, reverse it, then apply a dated interest revision in a fixture. | Stock and weekly goals recalculate. Spending changes only with a financial entry. Estimates never create credits. Old links still open. |
| Agent and view | Deny a scope, disconnect a provider, switch owner and revoke a widget measure while a chart is visible. | No private data reaches a host by default. Revoked values disappear from charts, text and accessibility labels. Local actions remain usable. |
| Drive and return | Bind one version, revoke it, replace it, run once, switch tabs, lock, resume and deny an external effect. | Missing access pauses work. Revalidate the file and tab. One receipt, zero purchases and a working Stop. A rejected action stays rejected. |

Before activation, run the relevant slice with its flags both ways. L93 later covers the complete bar. L104 adds cross-feature and real-device evidence. Neither task substitutes for the integration PR gates.

<a id="p08"></a>

## 08  Stages 1–2 · Foundations and surfaces

The first four rows can start after registration. L means OS-L and F means OS-F. A identifies Android. All other proposals target the core repository.

| ID | Task | Repo | Stage | Direct needs | Open external gate | Lock | First action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OS-L85 | Register typed actions and safe destinations | lemma | 1 | OS-F5, OS-F10 | — | Yes | Define actions |
| OS-L94 | Bring files into the Lemma bar and capture | lemma | 1 | OS-F5, OS-F10 | — | Yes | Build intake |
| OS-L98 | Make Money a rearrangeable workspace | lemma | 1 | OS-F6, OS-F10 | — | No | Wire home |
| OS-L101 | Version account terms and interest estimates | lemma | 1 | OS-F6 | — | Yes | Model terms |
| OS-L86 | Extend the existing Lemma bar with one next action | lemma | 2 | OS-L85 | — | No | Extend sheet |
| OS-L89 | Request a scoped plan from Codex or Claude Code | lemma | 2 | OS-L85, OS-L71, OS-L72 | — | Yes | Test reply |
| A49 | Route Android shares to the selected draft | lemma-android | 2 | A23, OS-L94 | — | Yes | Route shares |
| OS-L95 | Start one study path from selected sources | lemma | 2 | OS-L94 | — | No | Seed queue |
| OS-L96 | Bind a task file to a workflow input | lemma | 2 | OS-L94, OS-L63, OS-L72 | — | Yes | Bind input |
| OS-L97 | Review a payment or check a balance | lemma | 2 | OS-L94, OS-F6, OS-L98 | — | Yes | Review once |
| OS-L99 | Explain available cash, investments and deposits | lemma | 2 | OS-L98 | — | Yes | Trace totals |
| OS-L100 | Connect stock forecasts to personal goals | lemma | 2 | OS-L98, BUG2145, OS-L76 | OS-L76 | Yes | Link usage |

Track  ·  Proposed roadmap wave 13, priority 1. Every task needs a new PR after registration. The foreman computes live status.

<a id="p09"></a>

## 09  Stages 3–5 · Journeys and release

Select a task ID to open its brief. A listed gate is a direct unfinished board prerequisite. The tracker also shows inherited blockers.

| ID | Task | Repo | Stage | Direct needs | Open external gate | Lock | First action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OS-L87 | Start one focus timer and open the right checkpoint | lemma | 3 | OS-L86, OS-F10 | — | Yes | Link timer |
| OS-L88 | Capture notes and tasks in place | lemma | 3 | OS-L86, OS-L94 | — | Yes | Join files |
| OS-L90 | Show approved widgets directly in search results | lemma | 3 | OS-L86, OS-L79, OS-L80 | OS-L79, OS-L80 | Yes | Mount view |
| OS-L91 | Resolve saved routines and launch a reviewed Drive run | lemma | 3 | OS-L86, OS-L89, OS-L73, OS-L74, OS-L96 | OS-L73, OS-L74 | Yes | Check inputs |
| OS-L92 | Connect an available agent session for faster pickup | lemma | 3 | OS-L89 | — | Yes | Probe host |
| OS-L102 | Expose scoped Money measures to shared widgets | lemma | 3 | OS-L75, OS-L99, OS-L101 | OS-L75 | Yes | Scope totals |
| OS-L93 | Verify the bar across entry points and failure states | lemma | 4 | OS-L87, OS-L88, OS-L90, OS-L91, OS-L92 | — | No | Check bar |
| A48 | Connect the search handoff to the visible Drive session | lemma-android | 4 | OS-L91, A42, A43, B56 | A42, A43 | Yes | Check device |
| OS-L103 | Offer a few views for a plain-language request | lemma | 4 | OS-L102, OS-L79, OS-L80, OS-L100, OS-L89, OS-L90 | OS-L79, OS-L80 | Yes | Offer views |
| OS-L104 | Verify the combined Android and core release | lemma | 5 | A49, OS-L95, OS-L96, OS-L97, OS-L103, OS-L93, A48 | — | Yes | Run matrix |

Next  ·  The final task is L104. Start a slice as soon as its own parents allow it. Keep unverified host and device modes off.

## Shared delivery contract

- Control reconciles IDs, scopes and assignments, then updates the task source and specs. Only the foreman generates BOARD.md. Use one task PR per ID. A first claim requires the actual registered order. The proposed files contain neither assigned agents nor fabricated PRs.
- Use the current integration branch for the applicable repository. For a same-repo prerequisite still in flight, follow the eligible parent branch under the live stacking rules. Depth is three at the snapshot. At the limit, wait for a landing before extending the stack. A cross-repo need is a typed test fixture until the corresponding build is verified. Never merge a core branch into Android.
- Keep every edit in the approved Scope. No new npm, Gradle or CI dependencies are proposed. Protected paths, CI budgets and the Kit pin remain unchanged. Align actual tests with the runner at registration. Preserve owner isolation, account deletion and redaction. Migrations must be additive.
- Title the PR with the ID first. Start its body with `Task: <ID>` on line one and identify the agent on the next line. Include the required Agent trailer in commits. Record tests, affected suites, the required fresh-subagent self-review, limitations, rollback and evidence against the current head. Write `docs/current/<ID>.md` in the product repo.
- The gate and three focused runs must pass on the same task head. Apply the ready label and post the required two-line comment, `Ready · Head: <40-char SHA>` then `Agent: <name>`. Any new push invalidates previous Ready evidence. Follow the current runner retry rule. No manual reruns or manual product PR merges.
- Eligible task PRs squash automatically into integration. Integration gets the ordered review and full end-to-end run after the three focused passes. Core integration containing locked tasks needs two distinct approvals. Android follows its own rule. Only Mayank merges an integration PR into main, enables features and handles phone release checks. Supabase and Pages deploy from main.
- New features default off. Add each core flag to betaDefaults as true. Capability checks, owner locks, account boundaries and current grants still apply. Defaulting a feature on for beta does not authorize any provider, data read or external action.

<a id="contract"></a>

## Merge contract and cutover

### Register once

1. Refresh the live task IDs, incomplete parents, scopes, product integration branches and deployment flags. Check the current PR count. The observed manual mode allowed up to 10 simultaneous chats and reserved two of the 20 core PR slots for headroom. Four eligible starts do not imply four immediately available slots.
2. Compare `board/tasks.proposed.yaml` against the current task list. Insert only approved entries under the existing list. Copy the matching 22 specs into the reviewed Control change. If one earlier draft was registered after this snapshot, update its unclaimed rows in place through Control. Preserve any claimed task's current order and reconcile before dispatch.
3. After the board refresh, confirm the four root IDs. Start one PR per task. Follow the latest published order and do not revive stale scopes. The editable CSV is for reconciliation and simulation. It carries no authority.
4. Treat board dependencies as landing requirements. A team may prepare tests using a parent's spec while the parent is in flight. Recheck signatures and the current branch before Ready. An existing stalled task stays on its original PR. OS-L78 is an indirect gate for goals and views through OS-L76 and OS-L79.
5. Use one parent as the actual branch base. For several parents, use the eligible same-repo stack and fixtures for the others. Land after all required parents. When a published stack changes, reconcile through the board’s normal branch process. Keep immutable migration history.

### Seven new links

| Child | Added prerequisite | Reason |
| --- | --- | --- |
| OS-L88 | OS-L94 | One intake service handles the bar and quick capture. |
| OS-L97 | OS-L98 | Payment and balance drafts return into the same review queue. |
| OS-L91 | OS-L96 | Review a bound input before starting a file-dependent run. |
| OS-L103 | OS-L89 | Reuse the scoped provider request, expiry and cancellation. |
| OS-L103 | OS-L90 | Use the shared view contract across search and Money. |
| OS-L104 | OS-L93 | Import bar evidence into combined verification. |
| OS-L104 | A48 | Verify device handoff as well as file sharing through A49. |

### Landing order and parallel work

| Once this work lands | Start when the remaining needs are met | Shared edits to coordinate |
| --- | --- | --- |
| OS-L85 | OS-L86 and OS-L89 | L85 owns registration types. L86 owns UI. L89 owns consultation. |
| OS-L94 | A49, OS-L95 and OS-L96 | A49 reads one-use references. L95 uses the source queue. L96 owns only input mapping. |
| OS-L98 | OS-L99 and OS-L100 | L100 also waits on existing OS-L76. Keep projection and stock edits in separate modules. |
| OS-L94 plus OS-L98 | OS-L97 | Wire the review route once. Reuse existing statement and receipt imports. |
| OS-L86 | OS-L87, OS-L88 and eventually OS-L90 | L88 also needs L94. L90 needs OS-L79 and OS-L80. |
| OS-L89 | OS-L92 | Keep the manual and scheduled route independent of an active listener. |
| OS-L86, OS-L89 and OS-L96 | OS-L91 | Also wait for OS-L73 and OS-L74. The existing workflow editor owns launch validation. |
| OS-L99 plus OS-L101 | OS-L102 | Also wait for OS-L75. Publish typed totals with source dates and coverage. |
| L87, L88, L90, L91 and L92 | OS-L93 | Verify every Search entry point. Use existing proofs for the native journey separately. |
| L91 and native parents | A48 | Requires A42, A43 and B56. Follow A49’s bridge conventions if both touch the same file. |
| L89, L90, L100 and L102 | OS-L103 | Verify OS-L79 and OS-L80. Recheck all grants independently for the two surfaces. |
| L93, A48, A49, L95, L96, L97 and L103 | OS-L104 | Collect exact core, Android, Kit, provider-mode and fixture versions. |

### What a builder receives

The file `specs/<ID>.md` is the proposed brief for that task, including scope, acceptance tests and owner checks. The handoff includes a per-task launch sheet. Use it after the approved board order. Verify the ID and current scope first.

### Shared file ownership

- L85, L94, L98 and L101 can all touch `src/flags.ts`. Add one isolated registration per feature and its beta default. Inspect lower-stack diffs before landing. L89 owns actionBarAgents and L103 owns moneyWidgetProposals. Each flag edit must preserve earlier additions.
- L94 owns the file picker. L86 owns the search sheet and L88 wires the final action adapter. Register each destination only once, behind its own capability. The existing file sheet stays available if the new Search is disabled.
- L98 owns the Money root. L97 edits the evidence return path after L98. L99 and L101 coordinate edits to Interest.tsx by keeping calculation work and display adapters separate. L100 owns the stock-to-goal mapping. L102 owns aggregate reads and L103 owns generated placement.
- L89, L90, L92 and L102 stage independent contract fragments. Update a shared manifest or generated index in landing order. No last-writer replacement of a manifest. Migrations use unique ordered versions, cleanup and two-owner tests. Revalidate changed contracts with both repositories.
- Native A49 uses the share path and A48 uses a run resolver. Each receives identifiers scoped to the current owner. Incoming files, route text and provider output cannot grant access.

### Thin releases and fallback

| Increment | Eligible tasks | Minimum evidence | If disabled or blocked |
| --- | --- | --- | --- |
| Local action bar | L85, L86, L87, L88 and L94 | Find and open, one timer, a retained attachment and one editable capture across Back and retry. | Keep existing Search, Quick Capture and slash commands. |
| Money home and explanations | L98 and L99, then L101 for terms | Edit and undo layout, distinguish liquid and locked amounts, stale sources and a dated revision. | Keep original Money overview, routes and records. |
| Shared files | L94, A49 and the destination-specific L95, L96 or L97 | Real device share, permission loss, one path or expense, separate balance observation and named Drive port. | Open manual entry or existing source upload. Revoke a selected file. |
| Hosted planning and Drive | L89 and L91, A48 for visible execution, L92 only where verified | Test scheduled or manual pickup by installation, approval denial, resume, stop, stale version and no repeated checkout. | Local actions remain. Allow manual plan editing. Hide unverified pickup modes. |
| Scoped views | L90, L100, L102 and L103 plus upstream requirements | A forecast correction, unit-safe calculations, text parity, two separate grants and instant revocation. | Built-in Money views or authorized plain text remain available. |
| Combined verification | L93 and L104 | Verify shared links, cross-feature retries, flag rollback, Canary and actual integrations. | Hold affected activation, preserve recovery routes and collect new evidence. |

### Evidence template

~~~text
Task / PR / integration head / test head
Android build / Kit revision / OS / form factor / theme / text scale
Flags / owner fixture / provider installation and verified mode
Precondition / visible request / explicit activation
Expected and actual receipts / no duplicate effects / rollback behavior
Focused test list / run links / affected suite / self-review / gaps
Owner check / timestamp / outcome / unresolved blocker / safe fallback
~~~

Use synthetic values and redact private information. The focused test paths in these specs are proposed test targets. The packaging checks only verify this plan, tracker and internal references. They do not certify an implementation.

<a id="p10"></a>

## 10  OS-L85 and OS-L94

### OS-L85 · Register typed actions and safe destinations

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-F5, OS-F10  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 21 · Core · Search primitives

**Earliest stage**  1 · Brief on PDF page 10  
**First action**  Define actions

**Handoff**  Own the action vocabulary, preview effects, receipt shape and registered destinations. Accept opaque selection IDs from the caller. Keep files optional and avoid importing the picker. Publish fixture requests for L86, L88, L89 and L91.

**Direct dependents**  OS-L86, OS-L89  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Introduce actionBar and an allowlist of action IDs, typed arguments, resource resolvers and effect classes.
2. Match common requests locally.
3. Reject unknown actions, stale objects and ambiguous targets before any write.

**Contract**  Preserve existing exact URL, scope, slash-command, calculation and Money precedence. Recognize “focus for 25 minutes on topology” and “start 25 min timer and let’s study topology” as the same ordered intent. Resolve a path from authorized Search results, then its current checkpoint from Study. A model can choose candidate tokens only. Build internal destinations via registered routes. Do not use arbitrary model URLs. Each operation declares its preview, required grants, failure behavior and compensation.

**Tests**  Compare both word orders, a path and a checkpoint with the same name, stale slugs, two owners, unknown operations and the old slash suite. Check that private Money text stays on device.

Focused tests: tests/unit/search/action-registry.test.ts, tests/unit/flags.test.ts

**Owner check after merge**  Resolve a path from Search. Rename it and verify a fresh lookup before opening.

**Out of scope**  Any execution, new search index or outbound agent request.

Scope: `src/features/search/**`, `src/flags.ts`, `src/ui/v8/UniversalBarSlot.tsx`, `src/app/v7/searchModel.ts`, `src/data/search/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L85.md`

Dependencies: use existing packages.

### OS-L94 · Bring files into the Lemma bar and capture

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-F5, OS-F10  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 24 · Core · Attachment intake

**Earliest stage**  1 · Brief on PDF page 10  
**First action**  Build intake

**Handoff**  Own the selection lifecycle, capability checks and remove or replace events. Ship a picker mount usable by the existing bar and capture sheet. L88 owns the typed action adapter once both sides land. Do not change the search registry.

**Direct dependents**  A49, OS-L95, OS-L96, OS-L97, OS-L88  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Attach one or more files beside a request.
2. Retain order, inspect metadata and let the owner remove an item or choose a compatible destination.
3. Return to the same draft on Back.

**Contract**  Add fileIntake behind existing Search and capture. Use an in-memory selection ID with owner generation, acquisition channel, display name, type hint, byte length and revocation. Resolve the bytes only inside the chosen destination. Preserve existing receipt, investment and statement routing. Detect ambiguous images before suggesting an expense. A mixed batch retains excluded items with reasons. Expose a stable adapter for the proposed action bar.

**Tests**  Cover mixed batches, unknown types, cancellation, owner switch and Back. Verify that search logs, assistant prompts, routes and draft storage contain no file bytes or native handles.

Focused tests: tests/unit/money-files/intake.test.ts, tests/e2e/money-files/intake.spec.ts

**Owner check after merge**  Attach two files, remove one and return with the original request intact.

**Out of scope**  OCR, storage admission, new path or ledger writes.

Scope: `src/features/attachments/**`, `src/data/attachments/**`, `src/flags.ts`, `src/features/search/**`, `src/features/capture/**`, `src/data/quick-captures/**`, `src/features/money/sharePurpose.ts`, `src/app/v7/QuickCaptureSheet.tsx`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L94.md`

Dependencies: use existing packages.

<a id="p11"></a>

## 11  OS-L98 and OS-L101

### OS-L98 · Make Money a rearrangeable workspace

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock false  
**Needs**  OS-F6, OS-F10  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 25 · Core · Money home

**Earliest stage**  1 · Brief on PDF page 11  
**First action**  Wire home

**Handoff**  Own the /money root and the layout store. Keep legacy routes available. Offer a default layout from existing records and functional native Log, Review and Attach links even before custom views arrive.

**Direct dependents**  OS-L97, OS-L99, OS-L100  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Start with three useful views.
2. Keep Ask, Attach, Log, Review and All tools within reach.
3. Allow preview, reorder, edit, hide, restore and undo.
4. Preserve existing deep links.

**Contract**  Gate the new /money root on moneyWorkspace. Reuse the v12 frame, masks, lock, existing overview calculations and source routes. Save only versioned layout preferences per owner and device. Prefer first-party views until shared packages are ready. Where required data is absent show Add an account, Check inputs or an empty state. Render no private values in hidden controls. Provide buttons alongside drag gestures.

**Tests**  Check empty, sparse and long layouts, cancel after changes, reset, offline load, owner switch, deep links, Back, 200% type and TalkBack order. Verify flag-off rollback.

Focused tests: tests/unit/money-files/workspace.test.ts, tests/e2e/money-files/workspace.spec.ts

**Owner check after merge**  Move Inventory to the top, hide it and find the original stock history from All tools.

**Out of scope**  Bank inference, a second financial database and mandatory onboarding.

Scope: `src/flags.ts`, `src/features/money/Page.tsx`, `src/features/money/workspace/**`, `src/features/money/money.css`, `src/data/money/workspace.ts`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L98.md`

Dependencies: use existing packages.

### OS-L101 · Version account terms and interest estimates

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-F6  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 30 · Core · Account terms

**Earliest stage**  1 · Brief on PDF page 11  
**First action**  Model terms

**Handoff**  Own evidence, product versions and deterministic estimates. Start with a local product draft. Keep bank terms out of the generated widget. L103 later connects the conversational entry point.

**Direct dependents**  OS-L102  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Resolve account descriptions to product candidates.
2. Capture a dated source and preview rule changes.
3. Separate earned estimates from posted credits.
4. Support unknown, revised and conflicting terms.

**Contract**  Extend the existing trusted projection to use verified product versions with effective ranges, eligible balances, rate slabs, day count, rounding, credit cadence and revision history. Show a diff and require approval for changed economics. Recompute affected estimates with reproducible inputs. A name alone saves a draft. Preserve earlier confirmed postings, handle leap days and exclude unknown intervals.

**Tests**  Test two banks with different credit cycles, a mid-month change, missing days, a slab boundary, conflicting versions, a leap year and an early FD closure. Use synthetic rates.

Focused tests: tests/unit/money-files/bank-terms.test.ts, tests/e2e/money-files/bank-terms.spec.ts, supabase/tests/os_l101_terms.sql

**Owner check after merge**  Compare old and revised estimates. Confirm no Money entry was created.

**Out of scope**  Assuming public rates, bank sign-in and writing projected income.

Scope: `src/flags.ts`, `src/features/money/Interest.tsx`, `src/features/money/Accounts.tsx`, `src/features/money/terms/**`, `src/data/money/accrual-inputs.ts`, `src/data/money/terms.ts`, `supabase/migrations/*_os_l101_*.sql`, `supabase/functions/money-engine/**`, `supabase/functions/_shared/money/**`, `supabase/functions/account-delete/**`, `supabase/tests/os_l101_*.sql`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L101.md`

Dependencies: use existing packages.

<a id="p12"></a>

## 12  OS-L86 and OS-L89

### OS-L86 · Extend the existing Lemma bar with one next action

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock false  
**Needs**  OS-L85  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 21 · Core · Search overlay

**Earliest stage**  2 · Brief on PDF page 12  
**First action**  Extend sheet

**Handoff**  Own search sheet layout, keyboard and return focus. Expose one optional attachment slot. Reuse the existing intake mount when present and preserve text-only behavior with fileIntake off.

**Direct dependents**  OS-L87, OS-L88, OS-L90, OS-L91  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Show a single primary result, a path link and relevant alternatives.
2. Preserve full-screen phone, wide overlay, keyboard shortcuts and focus restoration.
3. Keep partial matches local while typing and mark agent origin on returned proposals.

**Contract**  Retain v7:search, Today, scoped entry and Ctrl/Cmd+K. Start with one query field. A selected internal result can open directly. Ordinary Enter searches or inspects a proposal. Explicit named activation starts a mutation. Do not reorder a selected row on a late response. Enter interactive mode outside the combobox for forms and charts. Back restores query and scroll. Keep Ask last.

**Tests**  Test IME composition, Enter on an ambiguous result, delayed provider response, Back, Escape, selection stability, flag off, TalkBack names and 200% text at 390 and 1180 px.

Focused tests: tests/unit/search/action-bar.test.tsx, tests/unit/v7/search-privacy.test.tsx

**Owner check after merge**  Open Search from Today, follow a result and press Back. Verify the same query, selected row and cursor.

**Out of scope**  New navigation roots, parallel search sheets or automatic model calls.

Scope: `src/features/search/**`, `src/app/v7/SearchSheet.tsx`, `src/ui/v8/UniversalBarSlot.tsx`, `src/app/v12/**`, `tests/unit/v7/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L86.md`

Dependencies: use existing packages.

### OS-L89 · Request a scoped plan from Codex or Claude Code

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L85, OS-L71, OS-L72  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 31 · Core · Agent proposals

**Earliest stage**  2 · Brief on PDF page 12  
**First action**  Test reply

**Handoff**  Own the consultation request and cancellation epoch used by L91 and L103. Supply typed replies and fake host tests. No agent receives the unsubmitted query or automatic access to a selected file.

**Direct dependents**  OS-L91, OS-L92, OS-L103  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Add a bar consultation producer and a typed reply validator.
2. Show the selected installation and exact share scope.
3. Reuse a tested OS-L71 binding and eligible Drive task.
4. Put returned plans in review.
5. Support Cancel, expiry and manual fallback.

**Contract**  Register actionBarAgents. Build a consultation-only plan through the existing workflow store, scoped to a dedicated eligible task chosen in Settings. If none exists, keep local actions and offer setup. Allow one explicit request at a time. Validate host, owner, reply schema, candidate IDs, expiry, request ID, revision and cancellation epoch. Use a durable response reference with short retention. A reply cannot issue an action or change the selected row. Never store raw query history on the server. Restrict any explicitly shared content to the authorized task and purge at expiry.

**Tests**  Use both provider fakes, a missing binding, wrong owner, malformed result, retry, cancellation race and stale epoch. Verify redaction and one valid result. Prove live pickup before enabling a provider.

Focused tests: tests/unit/search/action-proposal.test.ts, tests/mcp/life/action-proposal.test.mjs, tests/mcp/sql/os-l89-proposal.mjs

**Owner check after merge**  Inspect exactly what the chosen workspace will receive. Cancel and verify a late answer cannot navigate.

**Out of scope**  Waking an arbitrary chat, browser control or executing model output directly.

Scope: `src/features/search/**`, `src/workflows/hosts/**`, `src/features/settings/**`, `src/flags.ts`, `contracts/v3/**`, `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/migrations/*_os_l89_*.sql`, `supabase/functions/mcp/**`, `supabase/functions/account-delete/**`, `supabase/tests/os_l89_*.sql`, `tests/mcp/**`, `tests/unit/workflows/**`, `src/data/workflows/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L89.md`

Dependencies: use existing packages.

<a id="p13"></a>

## 13  A49 and OS-L95

### A49 · Route Android shares to the selected draft

**Repo**  `lemma-android` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  A23, OS-L94  
**Base**  `integration/lemma-android` subject to the listed needs and current stacking rules.  
**Design**  PDF page 24 · Android · Share and picker

**Earliest stage**  2 · Brief on PDF page 13  
**First action**  Route shares

**Handoff**  Own native share delivery and return only. Use one-use attachment IDs. Follow the L94 fixture. Do not edit the Drive run handler. A44 local tabs are optional.

**Direct dependents**  OS-L104  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Accept Android shares and the system picker.
2. Offer a safe return to Money, Study or Drive after unlock.
3. Revoke temporary access on discard and ask again if it expired.

**Contract**  Extend ShareIntake using ACTION_SEND, ACTION_SEND_MULTIPLE and the Storage Access Framework. Validate content URIs, ClipData, the receiving owner, stream bounds and type. Deduplicate redelivered intents. One-use references cross the app bridge. Persist a grant only for a supported ongoing need with explicit consent. Route to A44 local tabs only when available. Keep the Ask share target intact.

**Tests**  Exercise single, multiple and cancelled shares, cold start, rotation, denied reads, repeated delivery and wrong profile. Confirm lock hides previews and no global storage permission is added.

Focused tests: Android MoneyShareTest and attachment-intake instrumentation on Canary

**Owner check after merge**  Share a screenshot from Gallery with Lemma locked. Unlock and confirm the draft appears once.

**Out of scope**  Browser automation, new decoders and broad storage access.

Scope: `android/app/src/main/java/io/github/mymayankyadav/lemma/ShareIntake.java`, `android/app/src/main/java/io/github/mymayankyadav/lemma/bridge/**`, `android/app/src/main/AndroidManifest.xml`, `android/app/src/test/**`, `android/app/src/androidTest/**`, `android/app/src/canary/**`, `walk/**`, `docs/current/A49.md`

Dependencies: use existing packages.

### OS-L95 · Start one study path from selected sources

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock false  
**Needs**  OS-L94  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 24 · Core · Study

**Earliest stage**  2 · Brief on PDF page 13  
**First action**  Seed queue

**Handoff**  Consume the intake adapter as a destination. Keep accepted sources in order. The capture sheet returns the path link through the existing project resolver. The attachment feature can ship before the action bar.

**Direct dependents**  OS-L104  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Open New Path with a suggested title and the accepted files in order.
2. Show progress per source.
3. Retry a partial upload on the same path and offer Open path.

**Contract**  Reuse useNewPath, isSourceFile, useCreateProjectDraft and useAddSource. Ask for the title only when it cannot be inferred or is intentionally edited. Apply the existing cap and duplicate checks before upload. Preserve the project identity through retry and recover from a dropped acknowledgement by checking server state. Require fresh selection if a temporary handle is gone.

**Tests**  Mix PDF, Markdown, TeX and an unsupported image. Test duplicate content, empty input, the size boundary, mid-upload failure and a repeat tap. Assert one project.

Focused tests: tests/unit/money-files/new-path.test.ts, tests/e2e/money-files/new-path.spec.ts

**Owner check after merge**  Create from two sources and retry only the failed source.

**Out of scope**  Automatic checkpoint generation and changing Reader ingestion.

Scope: `src/features/attachments/**`, `src/data/attachments/**`, `src/features/new-project/**`, `src/features/projects/v7/NewPathSheet.tsx`, `src/pdf/validate.ts`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L95.md`

Dependencies: use existing packages.

<a id="p14"></a>

## 14  OS-L96 and OS-L97

### OS-L96 · Bind a task file to a workflow input

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L94, OS-L63, OS-L72  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 32 · Core · Drive setup

**Earliest stage**  2 · Brief on PDF page 14  
**First action**  Bind input

**Handoff**  Own input mapping inside the workflow editor. Offer status and actor-specific admission and grant checks. Return the version and readiness state to L91. Keep preview, publish and start independent.

**Direct dependents**  OS-L91, OS-L104  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Add Attach and Choose task file under Inputs.
2. Bind a specific admitted version to a compatible resource alias for one run.
3. Show the manager, reader, expiry and preview before execution.

**Contract**  Use OS-L63 admission and grant checks separately. The portable routine retains type, purpose and port requirements only. Keep the pending offer in task state until the workspace manager acts. Validate the version on preview, launch, resume and each read. Pause for a replacement on expiry. Rebinding invalidates the preview and any dependent approval. Scheduled runs need fresh evidence or an explicit valid renewable source policy.

**Tests**  Simulate denied admission, an absent reader grant, version replacement, wrong task, expired access during a wait and a repeated run. Verify simulation reads no bytes.

Focused tests: tests/unit/money-files/drive-input.test.ts, tests/e2e/money-files/drive-input.spec.ts

**Owner check after merge**  Select the wrong input, correct it, then revoke before the next read.

**Out of scope**  An implicit agent grant, browser uploads or a new host service.

Scope: `src/features/attachments/**`, `src/data/attachments/**`, `src/features/workflows/**`, `src/data/workflows/**`, `src/workflows/**`, `src/features/drive/**`, `tests/unit/workflows/**`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L96.md`

Dependencies: use existing packages.

### OS-L97 · Review a payment or check a balance

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L94, OS-F6, OS-L98  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 26 · Core · Money evidence

**Earliest stage**  2 · Brief on PDF page 14  
**First action**  Review once

**Handoff**  Use the single /money shell and Review link from L98. Own the evidence draft, duplicate check and observation receipt. Changes to a screenshot classification invalidate draft fields, not the underlying account.

**Direct dependents**  OS-L104  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Offer editable payment and balance drafts.
2. Match existing records before saving.
3. Keep a balance observation separate from the ledger and route unresolved differences to Review.

**Contract**  Use existing receipt extraction where supported. Otherwise offer manual fields. Require owner confirmation of account, date, currency, amount, status and direction. Link evidence by private reference only when kept. Deduplicate using a stable intent and reference across sources. Persist a type, as-of time, value, account, version and match state for observations. Handle incompatible balance types without a delta. Deleting a screenshot never silently deletes an entry.

**Tests**  Test failed, pending and successful payments, a transfer, a refund, duplicate notification, cropped reference, statement overlap and ledger vs available balance. Retry once after timeout.

Focused tests: tests/unit/money-files/money-evidence.test.ts, tests/e2e/money-files/money-evidence.spec.ts, supabase/tests/os_l97_observations.sql

**Owner check after merge**  Import the same payment twice, then a balance. Verify one expense and zero new income.

**Out of scope**  Automatic posting, initiating payments and silent reconciliation.

Scope: `src/features/attachments/**`, `src/data/attachments/**`, `src/flags.ts`, `src/features/money/ShareChoice.tsx`, `src/features/money/SharedPurchaseImage.tsx`, `src/features/money/Receipt.tsx`, `src/features/money/evidence/**`, `src/features/money/Page.tsx`, `src/data/money/**`, `supabase/migrations/*_os_l97_*.sql`, `supabase/functions/money-engine/**`, `supabase/functions/_shared/money/**`, `supabase/functions/account-delete/**`, `supabase/tests/os_l97_*.sql`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L97.md`

Dependencies: use existing packages.

<a id="p15"></a>

## 15  OS-L99 and OS-L100

### OS-L99 · Explain available cash, investments and deposits

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L98  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 29 · Core · Financial views

**Earliest stage**  2 · Brief on PDF page 15  
**First action**  Trace totals

**Handoff**  Use existing Money records for every built-in view. Publish trusted totals to L102. Include a flag-off path and a failing example for double-counted deposit principal.

**Direct dependents**  OS-L102  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Connect the cash, expense, holdings and deposit views to current records.
2. Explain every total with its source and time.
3. Display a shortfall and stale or incomplete data explicitly.

**Contract**  Calculate in minor units using balance-inclusion metadata, owner civil dates and the latest confirmed records. Subtract each uncovered obligation once. Respect liquidity, holds, bills, transfers, posted reversals, account exclusions and missing cost. Preserve different bank and market dates. Only show spendable cash after a maturity is actually available and counted exactly once. Reuse a trusted forecast when its assumptions match.

**Tests**  Cover holds, split expenses, reconciled transfers, partially paid bills, a reversed purchase, negative cash, an FD also present in holdings, stale quotes and missing cost.

Focused tests: tests/unit/money-files/money-views.test.ts, tests/e2e/money-files/money-views.spec.ts

**Owner check after merge**  Open the cash calculation and verify that maturing principal is still excluded.

**Out of scope**  Investment advice, trades, broker fixes and deposit renewal.

Scope: `src/features/money/workspace/**`, `src/features/money/AnswerOverview.tsx`, `src/features/money/Invest.tsx`, `src/features/money/Interest.tsx`, `src/data/money/workspace-projections.ts`, `src/data/money/value.ts`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L99.md`

Dependencies: use existing packages.

### OS-L100 · Connect stock forecasts to personal goals

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L98, BUG2145, OS-L76  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 28 · Core · Inventory and habits

**Earliest stage**  2 · Brief on PDF page 15  
**First action**  Link usage

**Handoff**  Own serving attribution and corrections. Emit typed summaries against the L75 descriptor format when its upstream chain is ready. L103 joins their controls to the same view host.

**Direct dependents**  OS-L103  
**Unfinished external gates in the proposal chain**  OS-L76

**Done**

1. Use stock observations to show runout, shopping needs and a separate personal-use goal.
2. Link an expense to stock once and allow a corrected serving to update the correct week.

**Contract**  Preserve count, level, purchase, use and waste. Attribute only confirmed personal use to the chosen goal. Define pack size and serving conversion or mark the conversion unknown. Keep household use and waste distinct. Use reliable existing estimate ranges, unit, daily rate, expiry and reorder threshold. Invalidate affected forecasts and goal periods after corrections. Deduplicate refill reminders and honor snooze.

**Tests**  Test a shared pack, lost stock, a purchase with no personal use, missing conversion, estimates with zero rate, expiry before runout and a backdated correction.

Focused tests: tests/unit/money-files/stock-goal.test.ts, tests/e2e/money-files/stock-goal.spec.ts, supabase/tests/os_l100_usage.sql

**Owner check after merge**  Log one serving, undo it and compare stock, goal and spend.

**Out of scope**  Automatic orders, inferred eating or treating waste as personal use.

Scope: `src/features/money/Supplies.tsx`, `src/features/money/SupplyHistory.tsx`, `src/features/money/workspace/stock/**`, `src/data/money/**`, `src/data/habits/**`, `src/features/progress/**`, `supabase/migrations/*_os_l100_*.sql`, `supabase/functions/money-engine/**`, `supabase/functions/_shared/money/**`, `supabase/functions/account-delete/**`, `supabase/tests/os_l100_*.sql`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L100.md`

Dependencies: use existing packages.

<a id="p16"></a>

## 16  OS-L87 and OS-L88

### OS-L87 · Start one focus timer and open the right checkpoint

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L86, OS-F10  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 22 · Core · Study and Focus

**Earliest stage**  3 · Brief on PDF page 16  
**First action**  Link timer

**Handoff**  Own the timer effect and checkpoint resolution. Navigation retries use the original receipt. Test the release slice even while Drive and generated results are disabled.

**Direct dependents**  OS-L93  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Factor timer startup away from its fixed /focus navigation.
2. Resolve the target first, start a linked study entry once and navigate to that checkpoint.
3. Offer Open only.
4. Keep the original /timer behavior and its version-checked Undo.

**Contract**  Extract shared start and preset cleanup from commands/study.ts. Carry project and subject identifiers, and checkpoint when valid. Lock activation while dispatching. Re-read activeStudyEntry on uncertain responses. Never start a second timer. If navigation fails, show the running timer and Retry opening. If another timer exists, offer Resume current or Open without timer. For an offline unresolved path, offer the existing timer-only route when eligible.

**Tests**  Cover 1 and 480 minutes, invalid durations, reordered input, retry after lost response, existing timer, changed checkpoint, failed navigation, preset cleanup and Undo after edits.

Focused tests: tests/unit/search/action-focus.test.tsx, tests/unit/search/action-registry.test.ts

**Owner check after merge**  Start a 25-minute session on Topology. Check the linked checkpoint, return, and confirm there is only one active timer.

**Out of scope**  Replacing the Focus engine or silently ending an active session.

Scope: `src/features/search/**`, `src/app/v7/focus*`, `src/data/study/**`, `src/data/presets/**`, `src/features/home/v7/**`, `src/features/checkpoint/**`, `tests/unit/study/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L87.md`

Dependencies: use existing packages.

### OS-L88 · Capture notes and tasks in place

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L86, OS-L94  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 23 · Core · Capture

**Earliest stage**  3 · Brief on PDF page 16  
**First action**  Join files

**Handoff**  Own the only adapter from selected refs to capture and the L86 action preview. Resolve registered selection destinations for New Path, Money and Drive when enabled. Respect each destination’s own effects and confirmation. Test the old capture flow with intake off.

**Direct dependents**  OS-L93  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Save notes and tasks once from the bar.
2. Preserve the original text and selected files.
3. Route richer requests to the right draft.
4. Restore the query after Save or a valid Undo.

**Contract**  Use one capture ID across a retry with identical files. Reconcile an uncertain task result before trying again. Keep unsaved content owner-local and clear it on account change. Never promote a note to a task by guessing. If a due date or attachment is unsupported by the inline form, preserve the text and route to the existing editor. Suppress web and agent suggestions for the draft.

**Tests**  Check multiline notes, private text, task titles, multiple taps, save timeout, file handoff, version mismatch on Undo, account rotation and recovery of unsaved edits.

Focused tests: tests/unit/search/action-capture.test.tsx, tests/unit/v7/search-privacy.test.tsx

**Owner check after merge**  Edit a note, save, undo, then try a task. Check that no duplicate item appears.

**Out of scope**  Another storage model or sending unsaved capture text to a host.

Scope: `src/features/search/**`, `src/app/v7/QuickCaptureSheet.tsx`, `src/data/quick-captures/**`, `src/data/tasks/**`, `tests/unit/quick-captures/**`, `src/features/attachments/adapters/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L88.md`

Dependencies: use existing packages.

<a id="p17"></a>

## 17  OS-L90 and OS-L91

### OS-L90 · Show approved widgets directly in search results

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L86, OS-L79, OS-L80  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 34 · Core · Shared component placement

**Earliest stage**  3 · Brief on PDF page 17  
**First action**  Mount view

**Handoff**  Implement the Search placement on the common view host. Keep Money placement authorization independent. A route to a permitted widget may appear without exposing any private amount.

**Direct dependents**  OS-L93, OS-L103  
**Unfinished external gates in the proposal chain**  OS-L79, OS-L80

**Done**

1. Add a search.result placement to the existing package and grant model.
2. Mount one authorized view below the answer, with native text or table fallback.
3. Support local controls and host-owned Open, Inspect and Remove actions.

**Contract**  Require an approved digest, placements, grants, version and current session. Existing Tutor, goal and run grants are separate. A model may propose a visualization through the shared authoring flow. The preview stays synthetic until accepted. Row selection and chart selection must never dispatch actions. Apply source masks to derived text, tables and screen-reader labels. Unmount on query change, sign-out or revoke.

**Tests**  Render one fixture across existing hosts and Search. Test chart-table parity, revoked inputs, budget exhaustion, unknown renderer, keyboard focus and clearing a result on account change.

Focused tests: tests/unit/search/action-widget.test.tsx, tests/unit/widgets/search-slot.test.ts, tests/mcp/sql/os-l90-placement.mjs

**Owner check after merge**  Inspect a day, switch to the table, revoke the source and confirm the data disappears from both.

**Out of scope**  A second renderer, arbitrary HTML, silent installation or inherited permissions.

Scope: `src/features/search/**`, `src/features/widgets/**`, `src/widgets/view/**`, `src/data/widgets/**`, `tests/unit/widgets/**`, `contracts/v3/**`, `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/migrations/*_os_l90_*.sql`, `supabase/functions/mcp/**`, `supabase/functions/account-delete/**`, `supabase/tests/os_l90_*.sql`, `tests/mcp/**`, `tests/unit/workflows/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L90.md`

Dependencies: use existing packages.

### OS-L91 · Resolve saved routines and launch a reviewed Drive run

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L86, OS-L89, OS-L73, OS-L74, OS-L96  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 33 · Core · Workflow launch

**Earliest stage**  3 · Brief on PDF page 17  
**First action**  Check inputs

**Handoff**  Recheck declared input aliases using L96 before publication or launch. A missing required file routes to Inputs. A saved routine without attachments still works if intake is disabled. Agent consultation stays optional for existing routines.

**Direct dependents**  OS-L93, A48  
**Unfinished external gates in the proposal chain**  OS-L73, OS-L74

**Done**

1. Find an owner-scoped routine by name or review an agent proposal in the existing editor.
2. Check the pinned plan, task and runtime before one manual start.
3. Return the authoritative run link, device requirements, next decision and Stop.

**Contract**  Use OS-L68 validation and OS-L69 simulation. A local draft can exist without a task. Publication and execution require the eligible task and current participant. Keep publish, schedule and run separate. One invocation key maps to one run receipt. An unavailable phone opens the pending state. A shopping request can prepare options only. Exact basket, total, recipient and effect still need the native Drive path. Browser capture restrictions in OS-L74 continue to apply.

**Tests**  Run with a saved name, duplicate matches, absent task, changed revision, no phone, stale tab and duplicate activation. Recover after app death. Confirm an uncertain checkout cannot be replayed.

Focused tests: tests/unit/search/action-workflow.test.tsx, tests/unit/workflows/os-l73-runs.test.tsx

**Owner check after merge**  Open one saved routine, return from the run page and stop it. Confirm no second run or order.

**Out of scope**  New browser automation, repeated purchasing or a separate approval sheet.

Scope: `src/features/search/**`, `src/data/workflows/**`, `src/features/workflows/**`, `src/workflows/**`, `src/features/life/**`, `tests/unit/workflows/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L91.md`

Dependencies: use existing packages.

<a id="p18"></a>

## 18  OS-L92 and OS-L102

### OS-L92 · Connect an available agent session for faster pickup

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L89  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 31 · Core · Optional active session

**Earliest stage**  3 · Brief on PDF page 18  
**First action**  Probe host

**Handoff**  Add active pickup only to installations that verify it. The UI and receipt stay usable on manual or scheduled mode. A missing live proof keeps the mode disabled and must be recorded. Never report a fake as live evidence.

**Direct dependents**  OS-L93  
**Unfinished external gates in the proposal chain**  None in the snapshot.

**Done**

1. Offer a bounded active-session mode for each supported host.
2. Verify a connected workspace can claim and report a test request.
3. Display availability, expiry and last pickup.
4. Fall back to tested schedule or manual review if disconnected.

**Contract**  Use an owner-started task in the attached workspace. Where supported, a short active listener checks only its scoped pending work through the existing lease path. Expose availability using an expiring heartbeat. Reuse one request ID across modes. Never enable unsolicited inbound wake. A hook is eligible only after separate authenticated capability testing. A 3-second UI wait reveals Continue locally and Check later. It never grants permission or promises latency. Bound attempts and provider cost. No new persistent service.

**Tests**  Simulate heartbeat loss, duplicate pickups, backgrounded app, host pause, revocation and backoff. Require a real claim, report and cancellation receipt for each enabled host mode. Keep unsupported modes hidden.

Focused tests: tests/unit/search/action-pickup.test.ts, tests/mcp/life/action-pickup.test.mjs, tests/mcp/sql/os-l92-pickup.mjs

**Owner check after merge**  Disconnect the workspace while a question waits and finish a local action without losing the request.

**Out of scope**  Always-on compute, a guaranteed instant response or bypassing provider limits.

Scope: `src/workflows/hosts/**`, `src/features/settings/**`, `src/features/search/**`, `contracts/v3/**`, `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/migrations/*_os_l92_*.sql`, `supabase/functions/mcp/**`, `supabase/functions/account-delete/**`, `supabase/tests/os_l92_*.sql`, `tests/mcp/**`, `tests/unit/workflows/**`, `docs/current/action-bar-hosts/**`, `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L92.md`

Dependencies: use existing packages.

### OS-L102 · Expose scoped Money measures to shared widgets

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L75, OS-L99, OS-L101  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 35 · Core · Shared measures

**Earliest stage**  3 · Brief on PDF page 18  
**First action**  Scope totals

**Handoff**  Own the Money projection boundary for scoped aggregates. Stock support uses a capability check until L100 is present. Both view hosts consume the same measure contract with separate grants.

**Direct dependents**  OS-L103  
**Unfinished external gates in the proposal chain**  OS-L75

**Done**

1. Expose the approved Money totals with unit, date range, freshness, exclusions and version.
2. Honor masking and revocation on every read.
3. Support text fallback on incomplete inputs.

**Contract**  Extend OS-L75 descriptors for spend, cash, portfolio, maturity, recorded interest and eligible estimates. Accept stock and personal goal summaries through a gated adapter after OS-L100. Resolve owner and scoped aggregates in trusted code. Keep per-entry evidence, native handles, sessions and database credentials out of widgets. Invalidate cache keys on owner, source revision, rule, scope or lock change.

**Tests**  Test stale scopes, RLS with two owners, expense reversal by value date, missing observations, grant removal and preview fixtures. Check that masked text and charts reveal no values.

Focused tests: tests/unit/money-files/measures.test.ts, tests/e2e/money-files/measures.spec.ts, tests/mcp/money-measures.test.ts

**Owner check after merge**  Remove the grant and verify that a pinned chart and its text are hidden.

**Out of scope**  Raw SQL, statement export and access to another owner.

Scope: `src/data/money/measures/**`, `src/data/habits/**`, `src/data/widgets/**`, `contracts/v3/**`, `contracts/manifest.json`, `src/contracts/index.ts`, `supabase/functions/mcp/**`, `tests/mcp/**`, `supabase/migrations/*_os_l102_*.sql`, `supabase/functions/money-engine/**`, `supabase/functions/_shared/money/**`, `supabase/functions/account-delete/**`, `supabase/tests/os_l102_*.sql`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L102.md`

Dependencies: use existing packages.

<a id="p19"></a>

## 19  OS-L93 and A48

### OS-L93 · Verify the bar across entry points and failure states

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock false  
**Needs**  OS-L87, OS-L88, OS-L90, OS-L91, OS-L92  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 7 · Core · Release evidence

**Earliest stage**  4 · Brief on PDF page 19  
**First action**  Check bar

**Handoff**  Verify Search, keyboard, local effects, granted views, provider loss and the run link with core fixtures. Send the evidence to L104. This task covers the full bar. Earlier releases use the narrower checks in each feature PR.

**Direct dependents**  OS-L104  
**Unfinished external gates in the proposal chain**  OS-L73, OS-L74, OS-L79, OS-L80

**Done**

1. Add integrated journeys, fixtures and redacted evidence for the active flags.
2. Compare existing Search and the extension across Today, shortcut, scoped search, Back and direct destinations.
3. Record action counts and first-result timing for each path.

**Contract**  Use the original universalSearch baseline. Demonstrate that typing never dispatches effects. Run 390 × 844 and 1180 × 820, both themes, large type, keyboard, IME, offline, expired sessions and app restart. Verify the older three component placements. Test the same response with both providers disconnected. Keep tests synthetic and report the actual devices covered.

**Tests**  Assert one linked timer, one capture, an editable proposal, widget fallback, one workflow run, no purchase, stale links denied and no private query in remote logs.

Focused tests: tests/unit/search/action-journey.test.tsx, tests/unit/v7/search-privacy.test.tsx

**Owner check after merge**  Compare the old route and the bar for the same three requests. Report unnecessary steps or surprises.

**Out of scope**  Changing test budgets, coupling the first local release to later features or approving production rollout.

Scope: `tests/unit/search/**`, `tests/e2e/action-bar/**`, `tests/unit/v7/**`, `docs/current/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L93.md`

Dependencies: use existing packages.

### A48 · Connect the search handoff to the visible Drive session

**Repo**  `lemma-android` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L91, A42, A43, B56  
**Base**  `integration/lemma-android` subject to the listed needs and current stacking rules.  
**Design**  PDF page 36 · Android · Native handoff

**Earliest stage**  4 · Brief on PDF page 19  
**First action**  Check device

**Handoff**  Own the separate native run route. A49 owns native file handling. Carry only a verified run identity. Record a real Canary lock, stale input, resume and Stop walkthrough for L104.

**Direct dependents**  OS-L104  
**Unfinished external gates in the proposal chain**  A42, A43, OS-L73, OS-L74

**Done**

1. Resolve a verified run reference in the current owner session.
2. Reuse A42 binding and A43 return handling.
3. Validate the foreground phone, selected tab and current decision.
4. Preserve the search return path and Stop from Companion.

**Contract**  Use the existing native route or a narrow host adapter if needed. Receive identifiers only. Never accept an arbitrary browser URL, script or approval in the link. Resolve the current owner and run on the device. Pause when the pane loses visibility or the device locks. A Personal read requires a separate active grant. Verify the integration Kit pin includes the required capabilities through Control. Back returns to the initiating view without restarting.

**Tests**  Exercise stale notification, mismatched account, tab switch, lock, missing capability, duplicate handoff, denied review, offline Stop and process loss on Canary. Keep a receipt for every attempted effect.

Focused tests: BrowserStateInstrumentation, CompanionHostInstrumentation, A37ProfilesInstrumentation

**Owner check after merge**  Open the phone step, switch tabs, lock, resume and deny the transaction. Check that the run stops safely.

**Out of scope**  New permissions, changes to the protected Kit pin or approving checkout through the bar.

Scope: `app/browser/session/**`, `app/browser/src/canary/**`, `android/app/src/canary/**`, `android/app/src/main/java/io/github/mymayankyadav/lemma/bridge/**`, `tests/android/**`, `walk/**`, `docs/current/A48.md`

Dependencies: use existing packages.

<a id="p20"></a>

## 20  OS-L103 and OS-L104

### OS-L103 · Offer a few views for a plain-language request

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  OS-L102, OS-L79, OS-L80, OS-L100, OS-L89, OS-L90  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 27 · Core · Agent and widget host

**Earliest stage**  4 · Brief on PDF page 20  
**First action**  Offer views

**Handoff**  Use L89 consultation, L90 placement rules and L102 projections. Join the stock capability after L100 and supply the same preview in Ask Money and Search. Register moneyWidgetProposals behind eligibility checks.

**Direct dependents**  OS-L104  
**Unfinished external gates in the proposal chain**  OS-L75, OS-L76, OS-L79, OS-L80

**Done**

1. Return up to three previews for one request.
2. Show the source, calculation and controls before pinning.
3. Let the owner revise, compare or restore the last accepted widget.

**Contract**  Prefer existing templates. Where permitted, an attached agent receives a minimized intent and allowed schema only. Validate its typed view and pure calculation against fixtures using the shared package pipeline. Require a versioned Money placement, scoped read and owner choice. The authenticated app resolves data after selection. Apply an edit to a draft first. A widget can only request a registered action that the app reviews.

**Tests**  Cover a named bank with no product, a daily cap, a stock goal, an unsupported operation, host timeout, stale response, failed package tests, undo and revocation.

Focused tests: tests/unit/money-files/widget-choices.test.ts, tests/e2e/money-files/widget-choices.spec.ts

**Owner check after merge**  Ask for a daily limit. Compare three views, change the target and undo the layout.

**Out of scope**  Model-defined money writes, arbitrary UI code and changes to a bank’s terms.

Scope: `src/flags.ts`, `src/features/money/workspace/**`, `src/features/money/terms/**`, `src/features/widgets/**`, `src/data/widgets/**`, `src/features/search/**`, `src/workflows/hosts/**`, `tests/unit/money-files/**`, `tests/e2e/money-files/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L103.md`

Dependencies: use existing packages.

### OS-L104 · Verify the combined Android and core release

**Repo**  `lemma` · roadmap · priority 1 · proposed wave 13 · lock true  
**Needs**  A49, OS-L95, OS-L96, OS-L97, OS-L103, OS-L93, A48  
**Base**  `integration/lemma` subject to the listed needs and current stacking rules.  
**Design**  PDF page 37 · Core · Release verification

**Earliest stage**  5 · Brief on PDF page 20  
**First action**  Run matrix

**Handoff**  Own combined release evidence. Reuse L93 results and A48/A49 device evidence. Exercise bar → file → Money or Study, file → reviewed Drive launch and Money → shared view revocation. Record exact versions, signed-off modes and rollback.

**Direct dependents**  Final evidence for integration and rollout.  
**Unfinished external gates in the proposal chain**  A42, A43, OS-L73, OS-L74, OS-L75, OS-L76, OS-L79, OS-L80

**Done**

1. Combine bar, file and Money tests.
2. Record both Canary handoffs, supported provider modes and rollback evidence against the final integration heads.
3. Preserve legacy paths.

**Contract**  Run the route and privacy matrix with flags both ways. Trace a duplicated share through review, an expired attachment through rebind and a corrected use through a goal. Include an offline device, restored drafts, TalkBack, two owners, masking, old links, a disabled provider and denied grants. Record Android evidence against A49. Leave unverified combinations disabled.

**Tests**  Replay a share, expire a run input and revoke a chart. Verify one effect, recovery, isolation and both Android returns. Compare taps, time and wrong turns with the old routes.

Focused tests: tests/e2e/money-files/integration.spec.ts, tests/unit/money-files/revocation.test.ts

**Owner check after merge**  Walk both share routes on Canary. Toggle the flags off and reopen the original screens.

**Out of scope**  Production rollout, broker changes, real transactions or signing.

Scope: `tests/e2e/money-files/**`, `tests/unit/money-files/**`, `tests/fixtures/money-files/**`, `docs/current/money-files/**`, `tests/e2e/action-bar/**`, `docs/current/action-bar/**`, `tests/unit/flags.test.ts`, `docs/current/OS-L104.md`

Dependencies: use existing packages.

<a id="p21"></a>

## 21  Start where you already are

Keep the Today search field, the existing Search sheet and Ctrl/Cmd+K. The five shortcuts outside the phone belong to the prototype only.

<img alt="Start where you already are first screen" width="315" src="ui/empty.png"> <img alt="Start where you already are second screen" width="315" src="ui/find.png">

**Existing entry point → One resolved destination**

**Before typing**  Show an active run or timer when relevant, then a few recent destinations. Keep the Capture action within reach. No new bottom tab, separate assistant home or mode selection.

**While typing**  Resolve familiar commands on the device. Preserve ordinary results and the existing permissions for indexed search. Keep the selected row stable when slower providers return.

**On submit**  “Open topology” can follow the one valid internal link. Plain “topology” shows the path and its checkpoint. Back restores the query. A tie asks which path before starting anything.

*OS-L85  ·  OS-L86*

<a id="p22"></a>

## 22  Two actions, one decision

“Start a 25 min timer and let’s study topology” needs a study destination and a timer linked to that destination.

<img alt="Two actions, one decision first screen" width="315" src="ui/study.png"> <img alt="Two actions, one decision second screen" width="315" src="ui/darkfocus.png">

**Review the request → Study with the timer visible**

**Resolve first**  Use the current owner’s path and checkpoint. Show both in the preview. If two paths match, ask only for the missing choice. An unavailable target cannot silently start a timer.

**Start once**  Start & open creates one linked study entry, then opens the checkpoint. Open only follows the link. The two actions stay separately testable and replaying the link cannot start a second timer.

**Keep studying**  The timer stays visible beside the checkpoint. Pause, Resume and Undo use the existing study entry. On a navigation failure offer Retry opening while preserving the running timer.

*OS-L85  ·  OS-L86  ·  OS-L87*

<a id="p23"></a>

## 23  Capture without leaving the page

Tap Capture or type a clear note or task instruction. Edit the content directly in search. Keep the previous destination underneath.

<img alt="Capture without leaving the page first screen" width="315" src="ui/capture.png"> <img alt="Capture without leaving the page second screen" width="315" src="ui/saved.png">

**Edit the note inline → Receipt with Undo**

**Start with the original words**  Strip only an explicit command prefix. Let the owner edit line breaks and switch the destination. Phrases like “tomorrow” remain text unless the owner chooses a supported scheduling field.

**Save through Lemma**  Use the same capture API and stable capture ID on retry. The existing sheet handles attachments and richer fields. Task creation uses the existing task service.

**Return with confidence**  Show where the item went. Undo checks the current version or capture state. If a response is uncertain, reconcile before trying again. Never send an unsaved draft to a host by default.

*OS-L86  ·  OS-L88  ·  OS-L94*

<a id="p24"></a>

## 24  Start a path with the files

Attach next to a request, use Android Share, or pick documents inside Study. A clear request can open the matching draft immediately.

<img alt="Start a path with the files first screen" width="315" src="ui/route.png"> <img alt="Start a path with the files second screen" width="315" src="ui/path.png">

**Choose a destination → Confirm one path**

**Keep the selection in sight**  Show names, size and destination. Remove a file without losing the prompt. Split a mixed batch with explicit reasons for anything left behind.

**Reuse New Path**  Suggest a title from the selected sources. Accept the existing PDF, TeX and Markdown types. The user can edit the name before creating one private path.

**Recover from partial success**  Show progress per source. Keep the created path ID and retry only missing uploads. Offer Open path once it exists. A suggested study plan is a separate action.

*OS-L94   ·   A49   ·   OS-L95*

<a id="p25"></a>

## 25  What can I spend this week?

Give the first screen one job. Show what is left, why, and what could change the decision.

<img alt="What can I spend this week? first screen" width="315" src="ui/money.png"> <img alt="What can I spend this week? second screen" width="315" src="ui/available.png">

**A personal home → Trace the figure**

**Begin with three views**  Start with available cash, spending and inventory. Let the owner move, change or remove any of them. Keep Log and Attach reachable independently.

**Show the working**  ₹18,800 of available cash less ₹9,500 of unpaid bills and a ₹5,000 buffer leaves ₹4,300. Tap once to inspect the dates and exclusions.

**Keep uncertainty visible**  When balances are incomplete, offer Check inputs. Flag stale sources and unresolved differences on affected views. A negative result reads Shortfall.

*OS-L98   ·   OS-L99*

<a id="p26"></a>

## 26  A payment and a balance mean different things

The same Share action can start two different reviews. Keep the source visible while the owner checks the proposed interpretation.

<img alt="A payment and a balance mean different things first screen" width="315" src="ui/payment.png"> <img alt="A payment and a balance mean different things second screen" width="315" src="ui/balance.png">

**Proposed expense → Unresolved difference**

**Payment**  Check status, amount, account, direction, merchant, date and masked reference. Check for an alert or import already on the ledger. Save once or link to the match.

**Balance**  A screenshot shows ₹12,050. After the payment, the recorded balance is ₹12,114. Save the −₹64 difference as a check. Do not invent a ₹64 expense.

**When the image is unclear**  Ask one question or show manual fields. An unreadable, pending or failed payment cannot silently post. Discard the image after review unless the owner keeps it.

*OS-L94   ·   OS-L97   ·   A49*

<a id="p27"></a>

## 27  Ask once. Choose a view.

“Keep my spending under ₹200 a day” describes a goal. A remaining amount, a trend and a breakdown can all use the same expenses.

<img alt="Ask once. Choose a view. first screen" width="315" src="ui/choices.png"> <img alt="Ask once. Choose a view. second screen" width="315" src="ui/change.png">

**Compare three views → Adjust the trend**

**Offer a few real choices**  Show up to three distinct answers. Let the owner choose a simple number, a chart or details. If a suitable widget exists, offer to change it in place.

**Make the choice editable**  Expose the daily target, date window, size and source. Updating the displayed target need not enable alerts. Offer that separately through Goals.

**Keep one calculation**  Use ₹160 of posted spending across every preview. Pinning Left today shows ₹40. A new entry updates every view from the same ledger.

*OS-L102   ·   OS-L103*

<a id="p28"></a>

## 28  When will I run out?

Inventory helps with two decisions. It tells you when to replenish supplies and when you might want to wait.

<img alt="When will I run out? first screen" width="315" src="ui/stock.png"> <img alt="When will I run out? second screen" width="315" src="ui/habit.png">

**Refill timing → After a second serving**

**Estimate from stock**  At 300 ml per day, 600 ml of milk lasts about two days. Show the last count, uncertainty, refill point and expiry. Add to the shopping list once.

**Count personal use separately**  Buying five servings adds five to stock. Only “I ate one” changes personal use. Shared use and waste reduce stock without increasing the personal total.

**Offer a small action**  At the weekly limit, suggest skipping the next purchase. A correction restores stock and recalculates the affected week. The purchase remains in spending.

*OS-L100   ·   OS-L76*

<a id="p29"></a>

## 29  What is available, and when?

Investments and deposits deserve distinct answers. Pin either next to spending or open them on demand.

<img alt="What is available, and when? first screen" width="315" src="ui/assets.png"> <img alt="What is available, and when? second screen" width="315" src="ui/fd.png">

**Portfolio value → Next maturity**

**Investments**  ₹84,600 is the last market value. Against ₹80,000 of known cost, the unrealised change is ₹4,600. Show the valuation date, individual holdings and any missing prices.

**Deposits**  Show principal, next maturity, credit instructions and availability. An unknown renewal instruction leaves the future cash amount uncertain.

**Count each amount once**  A fixed deposit can appear in both the holdings feed and account data. Resolve its identity before summing. Repayment moves principal to cash. Only credited interest is income.

*OS-L99   ·   OS-L101*

<a id="p30"></a>

## 30  “I have a slice account.”

Use the bank name to begin a draft. Offer useful views immediately. Ask for the product only when it changes an answer.

<img alt="“I have a slice account.” first screen" width="315" src="ui/options.png"> <img alt="“I have a slice account.” second screen" width="315" src="ui/terms.png">

**From a sentence → Illustrative revision**

**Resolve the actual product**  Match existing accounts first. Offer balance, interest or deposit views. Keep an unverified account out of totals until its balance is known.

**Find terms with evidence**  Show an official source or selected document, the effective dates and the rule in plain language. Verify the right product for slice and SBI separately.

**Preview future changes**  Explain what changed and from which day. A reviewed revision updates estimates. Confirmed credits remain intact. The example rates at right are entirely fictional.

*OS-L101   ·   OS-L103*

<a id="p31"></a>

## 31  Ask an agent only when useful

A connected workspace is optional. The owner sees exactly what would leave Lemma and which attached task would receive it.

<img alt="Ask an agent only when useful first screen" width="315" src="ui/host.png"> <img alt="Ask an agent only when useful second screen" width="315" src="ui/wait.png">

**Review the shared text → Keep working during pickup**

**Show the handoff**  Resolve the selected Codex or Claude Code binding. Send only the submitted request and approved references. Suppress host suggestions for private queries, sensitive drafts and unapproved data.

**Let the user continue**  Show Scheduled, Manual or a verified active session. A queued request can be cancelled. Continuing in search preserves the pending reference and does not block local actions.

**Return a proposal**  A reply can suggest steps or ask one question. Check the owner, request, revision and cancellation epoch. A late or unrelated result cannot move focus, navigate or run anything.

*OS-L89  ·  OS-L92  ·  Reuses OS-L71*

<a id="p32"></a>

## 32  Attach a file at setup

A workflow step needs a named input. The chosen file supplies one version for this run. A reusable routine can ask again next time.

<img alt="Attach a file at setup first screen" width="315" src="ui/drive.png"> <img alt="Attach a file at setup second screen" width="315" src="ui/grant.png">

**Bind a source → Manager review**

**Choose the input**  From Inputs, pick a file or choose an existing task version. Show the task, step, required type and missing fields. Map several files only to a declared list.

**Separate admission and reading**  The workspace manager admits the version. Then a scoped grant names the reader. If the owner lacks the role, send an offer and show Waiting for manager.

**Recheck on resume**  Replacing or losing access invalidates the preview. Pause at the affected step and ask for a new file. A website upload requires a separate decision.

*OS-L96   ·   OS-L63   ·   OS-L72*

<a id="p33"></a>

## 33  Turn a request into a plan

“Order from Zomato” is a request to begin an assisted workflow. Search can offer a saved routine or collect the one missing detail before asking for a plan.

<img alt="Turn a request into a plan first screen" width="315" src="ui/order.png"> <img alt="Turn a request into a plan second screen" width="315" src="ui/plan.png">

**Start from one sentence → Review an agent proposal**

**Use the shortest route**  A recognized routine can go straight to a run review with its parameters. A new request follows the workspace handoff on page 8. The production view uses the common workflow preview.

**Review the steps**  The returned proposal declares inputs, site, resource scope, time limit, actions and stop condition. Validate the plan and simulate it before offering publication. Editing opens the existing outline.

**Keep the commitment clear**  Saving a plan, starting once, enabling a schedule and approving a transaction are distinct decisions. No cart or purchase permission follows from the original query.

*OS-L89  ·  OS-L91*

<a id="p34"></a>

## 34  Answer first. Explore in place.

A complex result should save a trip through Progress. The top line answers the question. A shared component lets the owner inspect how that result was calculated.

<img alt="Answer first. Explore in place. first screen" width="315" src="ui/darkchart.png"> <img alt="Answer first. Explore in place. second screen" width="315" src="ui/table.png">

**Inspect one day → Same values in a table**

**Reuse a trusted view**  Register search.result alongside run output, goal detail and Checkpoint Tutor. Check the approved package version and the grant for this placement. Make a new component a separate proposal.

**Make detail optional**  Select a day to see the subject split. Switch to an accessible table without changing the input data or making another agent call. Open Progress for the full source view.

**Respect missing access**  A failed chart can fall back to an authorized table. Failed calculations show Unknown. Revoked access clears values, cached summaries and spoken labels. Money stays local and masked.

*OS-L90  ·  Reuses OS-L79 and OS-L80*

<a id="p35"></a>

## 35  Arrange the page around a decision

Edit opens the current order. Add widget offers a small set of useful choices and a field for a request.

<img alt="Arrange the page around a decision first screen" width="315" src="ui/edit.png"> <img alt="Arrange the page around a decision second screen" width="315" src="ui/add.png">

**Move or modify → Add a question**

**Keep editing reversible**  Drag a row or use Move up and Move down. Preview size and settings before saving. Cancel restores the opening layout. Undo restores the previous one.

**Hide a view safely**  Removing Inventory leaves its counts, goals and reminders in place. All Money tools retains a route to every detail screen, even with an empty home.

**Remember the layout**  Save placement, view version and safe display preferences per owner. Initially keep layout preferences on this device. Separate financial records from layout data.

*OS-L98   ·   OS-L103*

<a id="p36"></a>

## 36  Hand control to Drive

The search result points to the authoritative run. Drive owns the selected tab and any native approval, including after the user leaves the search bar.

<img alt="Hand control to Drive first screen" width="315" src="ui/run.png"> <img alt="Hand control to Drive second screen" width="315" src="ui/cart.png">

**Visible device step → Sample preview · no order**

**Bind one run**  Recheck task, participant, pinned revision, device and active tab. A missing capability explains what is needed. A safe return link resolves the same run after interruption.

**Pause visibly**  Loss of focus, lock or a tab switch invalidates browser eligibility. Recheck the binding before resuming. Stop remains accessible without a model or a custom view.

**Stop at review**  The demo builds a local price preview only. A real checkout requires the exact merchant, basket, fees, total, address and payment review on the authorized phone. An uncertain effect needs reconciliation.

*OS-L91  ·  A48  ·  Reuses A38, A42 and A43*

<a id="p37"></a>

## 37  From task PR to release

Control registers approved rows and scopes. Use the current integration branch or an eligible same-repository parent. Preserve the original routes and recovery controls through every rollout.

| Checkpoint | Action and evidence | Who decides |
| --- | --- | --- |
| Register | Apply only the merged proposal. Recheck task IDs, parents, protected paths, migration numbering and live capacity. Each proposed task maps to one PR. | Control owns the task source. The board is generated. Manual build mode and the configured stack depth remain in effect. |
| Build | Use the task ID at the start of the title and on the first body line. Run specified and affected tests, document the required self-review and record the exact head. | The assigned builder stays inside scope. Reuse existing packages. Additive migrations only. Core flags default off and are true in betaDefaults. |
| Ready | Require the task gate, three focused passes on one head, the ready label and the two-line Ready comment. A push invalidates previous evidence. | The merge bot lands eligible task PRs into integration. No task PR review. Use ordered reviews on integration. |
| Integrate | At the integration head, require focused passes and full end-to-end tests. Record Android device results and the core release matrix. | Core needs two independent ordered approvals if any locked task is included. Android follows its integration rule. Only Mayank merges to main. |
| Recover | Disable the affected surface or mode. Keep old Search, Log, review queues, file revocation, active run links and Stop. Fix deployed migrations forward. | Mayank controls activation and release. Supabase and Pages deploy from main. Reconcile any uncertain external effect before retrying. |

Use the accompanying Markdown for complete contracts, scopes and tests. The offline tracker can simulate progress without changing GitHub. The 32 phone screens are design references with sample data.

## Request resolution and recovery

### Retain existing behavior

Use the existing search event, overlay and entry points. Keep the full-screen phone sheet, centered panel on wide screens, keyboard shortcuts, accessible group counts, private Money scope and a final explicit Ask row. Never ship an independent command center. The sample selectors are outside the proposed product.

Existing exact commands are /task, /note, /timer, /log, /review, /read, /settings and /research. Existing URLs, scoped searches, calculations and Money intents keep their precedence. Check private scope before considering a host. Search may already use an authenticated owner-scoped index. Local intent parsing does not imply the entire data set is offline. No search-as-you-type request reaches an attached agent.

### Proposed return type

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

### Focus transaction

1. Parse the duration using existing Study bounds. Resolve the owned subject, project and current checkpoint. If ambiguous, ask only for that choice.
2. Build a preview with Open only and Start & open. The first route has zero writes. Enter from free text cannot dispatch a mutation.
3. Start under one invocation key. Guard against double taps and re-read activeStudyEntry. Reuse preset lifecycle, avoid duplicate presets on failure, and announce the focus change. Associate project and checkpoint where supported.
4. Navigate after the start receipt. If the destination is stale, keep the timer and offer Retry opening or the path. Reconciliation checks whether the prior start succeeded. Never assume a timeout means it failed.
5. Back restores the query. Undo references only the exact entry and version originally created. A changed entry requires the existing review path.

### Provider pickup

Settings binds an eligible workspace and an existing Drive task with Main authority. Reuse OS-L71 tests, challenge receipts, expiry, claim/report and cancellation. OS-L89 supplies a consultation-only request. A consultation can suggest a validated plan or ask a narrow question. A report does not itself advance a run. Existing search queries must never become a server-side history. Keep only explicitly authorized task payloads within their defined task lifetime, with reference-only logs.

The optional active-session mode requires a successful integration test. Use an owner-started session and a verified short availability signal. This can reduce latency while an agent is already listening. Otherwise show an actual schedule or a supported manual handoff. A lifecycle hook alone cannot wake a dormant chat. Keep inbound wake disabled until a provider supports authenticated activation and it passes a real end-to-end probe. No dedicated always-on server is assumed.

### Release measurement

Compare the current path and the proposed bar on the same signed-in test fixture. Measure time from submission to useful result, activation count, choice corrections, duplicate effects and successful return. The local target is one deliberate activation for linked study or note capture after entering the text. Treat the existing 50 ms initial result merge and the index budget as regression constraints. Showing a fallback after three seconds is a UI choice. Actual pickup latency depends on the provider.

Use fresh fixtures at 390 × 844 and 1180 × 820, day and night, 200% text, TalkBack and keyboard. Verify owner switch, expired grants, no connection, offline retry, killed app, stale tab and late response. Log only operation kinds, timing, counts and coarse outcome codes. No raw query, capture text, destination contents, web page or financial values belong in telemetry.

## Files, Money and rules

### One request with several inputs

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

### What the workflow retains

During setup show port, type, multiplicity, source, consumer, retention and an expiry warning. Keep portable templates free of device handles, evidence and live grants. Bind the resource alias to a specific task file version and port only in authorized task state. General input types take file references only where already supported. Preserve plan language compatibility. A single-file port rejects a mixed batch. A required file missing at trigger time yields Waiting for input. Optional ports use the declared absence behavior. If a participant loses its role or the owner changes, require fresh access before continuing. After a write with unknown outcome, reconcile before resuming.

A local document or media tab is a distinct capability. A44 access does not admit a file. An admitted document does not confer upload rights to an external website. Keep an Android Drive action that needs a live selected tab on-device. Scheduled Codex or Claude Code workspaces may plan or process expressly granted task inputs in supported modes. Never count on an off-screen phone tab, instant event wake or a permanent task grant.

### Money navigation and editing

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

### How account recognition should behave

1. Recognise a bank name, look up existing owner candidates and ask only if the account or product is ambiguous. Allow an incomplete draft. No products, rates, balances or permissions follow from a name.
2. Offer a balance, accrued-versus-credited view or a maturity view. State the input still missing for each option. Keep a bank account draft outside totals.
3. If authorized, resolve the applicable product schedule from a first-party dated document or an owner-supplied source. Record issuer, product, eligibility, source locator, retrieved date, effective interval, verification, basis, slabs, compounding or credit dates, day count and rounding. Show the exact supporting passage or page. A quoted headline rate alone is insufficient.
4. Use the trusted interest engine. It selects the applicable version for each calendar day. Distinguish a rate on the entire balance from marginal tiers. Record credits separately. Never infer daily credit from daily accrual. Deposit principal, lock-in, payout and renewal terms are distinct. An unexplained mismatch remains a check.
5. When a supported scheduled source check finds a change, show old and new terms, the effective date, affected accounts, the estimate difference and the source. Deduplicate identical notices. Reverify the product and require review before activation. A correction with a past effective date creates a revision, recomputes only affected estimates and keeps an audit trail. A stale or conflicting rule suspends the affected projection. Existing confirmed ledger entries remain unchanged.

### Typed views and agent isolation

A built-in widget is preferable when it answers the question directly. For a custom one, ask a connected workspace only after explicit approval of a minimized request. A time-limited request ID, allowed descriptors, units, placement and fictional inputs are sufficient to author most components. In private Money mode keep raw financial text and documents local. Ignore late results after an edit, cancellation, lock, revocation or account switch.

~~~text
ViewProposal = id + version + placement + scopeRequests + calculation
               + typedLayout + fixtureTests + fallback + declaredActions
Measure      = alias + unit + window + coverage + asOf + revision + permittedValue
LayoutItem   = instanceId + packageVersion + position + density + safePreferences
~~~

Validate every package using OS-L78–80. Allow only typed nodes and supported pure calculations with bounded input, execution time, memory and output. No raw HTML, arbitrary network, host navigation, eval, session credentials, Supabase client or SQL in the generated component. The trusted app uses the signed-in session and owner-scoped access controls. Only necessary summaries enter the renderer. A stepper changes local what-if inputs. Recording use or opening an expense goes through an allowlisted host action with its own review and receipt. A package cannot grant itself access.

Reuse the renderer, versioning and tests from Goals, Tutor and Workflows. Money placement and grants remain separate. On grant loss invalidate values, chart data, spoken descriptions and cached summaries, including any mirrored surface. On model or renderer failure show a built-in result and a way to retry. A new view can be useful without a remote agent on every refresh.

### Synthetic verification cases

| Check | Inputs | Expected result |
| --- | --- | --- |
| Available now | ₹18,800 liquid less ₹9,500 uncovered bills and ₹5,000 reserved | ₹4,300. A new debit of ₹186 yields ₹4,114. A subsequent snapshot already including that debit leaves ₹4,114. |
| Spending | Today ₹160 against ₹200. Last seven days ₹1,120. | ₹40 left. Save the payment once to get ₹346 today and ₹1,306 over seven days. A duplicate does not change either. |
| Balance | SBI ledger after payment ₹12,114. Matching screenshot ₹12,050. | −₹64 to investigate. No income or spending delta. An available balance and a ledger balance are incomparable unless holds are reconciled. |
| Stock | Five servings purchased. One personal use. Then one household use and one wasted. | Two left, one toward the goal. A new personal use leaves one and reaches two. Undo returns to the earlier figures. |
| Depletion | Fresh 600 ml count, recent use 300 ml/day, refill threshold 300 ml. | About two days until empty and one day to refill. Zero or missing rate suppresses the estimate. |
| Interest | Fictional ₹10,000 daily closing balance. Actual/365 at 3.65% on 14 Dec and 4.38% on 15–16 Dec. | ₹1 + ₹1.20 + ₹1.20 = ₹3.40 estimated. A matching ₹3.40 credit is one cash movement. |
| Investment | ₹84,600 market value and ₹80,000 known cost. A separate ₹25,000 FD is in two feeds. | ₹4,600 unrealised gain. Count principal once outside instant cash until settled. |
| Access | Start a workflow with one file. Revoke while waiting, then trigger it again. | Stop new reads and request a replacement. Keep the routine and earlier receipt. |

<a id="evidence"></a>

## Evidence and branch snapshot

[Live board](https://github.com/Mymayankyadav/lemma-control/blob/main/BOARD.md) · [Task source](https://github.com/Mymayankyadav/lemma-control/blob/main/board/tasks.yaml) · [Rules](https://github.com/Mymayankyadav/lemma-control/blob/main/RULES.md) · [Stacking and capacity](https://github.com/Mymayankyadav/lemma-control/blob/main/board/settings.yaml)

The generated board was checked at its 21 Dec 2026, 02:47 IST revision. It contained 348 tasks, 273 done. The new IDs were unclaimed there. Validate PR heads and actual branch ancestry again at dispatch. The reviewed PRs below are distinct from the proposed work. The branch links that follow point to the underlying code or task guidance and can evolve.

| Work | Reviewed PR | State | Head prefix | Impact |
| --- | --- | --- | --- | --- |
| Core integration | [#2205](https://github.com/Mymayankyadav/lemma/pull/2205) | Open draft | 87a3059b | Recheck integration and release status. |
| OS-L75 | [#2215](https://github.com/Mymayankyadav/lemma/pull/2215) | Open | 0f5f58fc | Measures on integration/lemma. |
| OS-L73 | [#2218](https://github.com/Mymayankyadav/lemma/pull/2218) | Open | 822bdd95 | Run recovery stacked on L75. |
| OS-L74 | [#2216](https://github.com/Mymayankyadav/lemma/pull/2216) | Open | b74dd5a4 | Saved routines on integration/lemma. |
| OS-L78 | [#2207](https://github.com/Mymayankyadav/lemma/pull/2207) | Open | 98c97316 | Bounded calculations stacked on L73. |
| OS-L76 | [#2222](https://github.com/Mymayankyadav/lemma/pull/2222) | Open | 17710338 | Goals stacked on L78. |
| A38 | [#108](https://github.com/Mymayankyadav/lemma-android/pull/108) | Merged to integration | ae8f8623 | Native task decisions. |
| A42 | [#109](https://github.com/Mymayankyadav/lemma-android/pull/109) | Open | 0eb0701b | Visible Android executor. |
| A43 | [#110](https://github.com/Mymayankyadav/lemma-android/pull/110) | Open | f03befa4 | Resume stack based on A42. |
| A44 | [#111](https://github.com/Mymayankyadav/lemma-android/pull/111) | Open | 0f600442 | Local tabs remain optional for intake. |
| A47 | [#114](https://github.com/Mymayankyadav/lemma-android/pull/114) | Open | c1022b84 | Retain the existing Canary walk alongside new tests. |

### Implementation anchors from the design reviews

- [OS-F5 search handoff](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-F5.md) — Existing OS-L43 index, OS-L44 bar and OS-L45 phone providers.
- [LemmaBar](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/LemmaBar.tsx) — Retain search selection and overlay ownership.
- [Search engine](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/engine.ts) — Local classification, provider budgets and stable results.
- [Registry](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/commands/index.ts) — Add typed operations beside registerSearchCommand. Retain exact slash commands.
- [Study command](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/commands/study.ts) — The current timer accepts 1–480 minutes, checks for an active entry, creates a preset, starts study and navigates to /focus.
- [Today entry and study references](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/home/v7/V7Today.tsx) — Existing UniversalBarSlot and Study links.
- [Task and note commands](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/commands/workspace.ts) — Reuse task creation, capture save and Undo.
- [Capture API](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/data/quick-captures/contract.ts) — Stable ID, files and safe retry.
- [Search result types](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/search/lemmaProvider.ts) — A project is a search result. Resolve its current checkpoint using Study data. Do not assume a standalone checkpoint result.
- [Workflow storage](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-L70.md) — Owner-bound state, one slot, expected version and idempotent receipt.
- [Attached workspaces](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-L71.md) — A binding is tested per installation and mode. The recorded build tested fake hosts only. Event wake was rejected in this deployment.
- [Workflow editor](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-L72.md) — Life entry, target task, validation, preview, publish and launch boundaries.
- [Shared renderer](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L79.md) — Planned typed controls, grants, placements and fallback behavior.
- [Agent packages](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L80.md) — Planned package tests and versioned authoring.
- [Drive Personal rules](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/B52.md) — Short-lived read approval separate from individual effects.
- [Money milestone](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-F6.md) — Existing overview, fast Log, Entries, Review and Bills.
- [Money shell](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/money/Page.tsx) — V12 routes, tools, stock detail destinations, investment routes and review sheet.
- [Money domain](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/data/money/contract.ts) — Entry and reversal identity, coverage, liquidity, stock observations and holdings.
- [Interest](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/money/Interest.tsx) — Existing projections for savings, FD, PPF and EPF. Current ledger coverage checks matter.
- [Inventory](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/money/Supplies.tsx) — Existing grading, stock history, quantity and shopping list.
- [Share hint](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/money/sharePurpose.ts) — Current image hint treats a supported image as a receipt. Extend it at intake.
- [Path ingestion](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/src/features/new-project/useNewPath.ts) — One project, content deduplication, per-file status and retry.
- [Android share entry](https://github.com/Mymayankyadav/lemma-android/blob/integration/lemma-android/android/app/src/main/java/io/github/mymayankyadav/lemma/ShareIntake.java) — Reconcile native sharing against the current Android tree.
- [Drive files](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L63.md) — Workspace admission, private versions, size, type, expiry and per-participant access.
- [Drive handoff](https://github.com/Mymayankyadav/lemma/blob/integration/lemma/docs/current/OS-L63.md) — Existing file offers and task membership.
- [Local tabs](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/A44.md) — Local file access and revocation in the Android browser.
- [Signed-in measures](https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L75.md) — Money semantics and owner-scoped access.
