# OS-L64 · Drive task conversation, decisions and the Security appointment, core side 🔒

Repo: `lemma` (core) · Lane: roadmap · two approvals (🔒: `supabase/**` deploys to production on merge; it decides who may approve what) · builders: one chat per part on `task/OS-L64-<letter>-<name>` from `task/OS-L64-drive-decisions`; Control checks the migrations on a branch database, merges the parts and opens the one PR

This file holds **the thread and the decisions** and **Security** of the programme "Lemma Drive v7". OS-L65, B50 and A38 point here. Task records: `specs/OS-L63.md`. Plan: `/mnt/project-files/drive-v7/PLAN.md`.

## Why

Owner, 14 Dec 2026: "we need to plan new tasks for lemma control task board so that the new proposed features drop asap" (Revision 7 of the Lemma Drive design, with its attached "Security agent appointment protocol" v1.0 and its JSON Schema).

Revision 7, page 46, row Requests and decisions: "Bind the revision and digest to tab, profile, context version, effect, target and expiry. Keep the assessment, assessor and model version separate." Row Events and receipts: "Filter by participant. Link each receipt to its request. Keep private tab messages, mentions, decisions and outcomes transient." Page 38: "Ship the policy checks without an AI dependency. Let the owner add @Security for an unfamiliar step."

## Current state

- OS-F10 Part M (merged) gives Claude `ask_owner` (question ≤ 200 characters, ≤ 3 choices, expiry ≤ 30 minutes, optional `tab_ref`) with replies as owner messages carrying `answer_to`, and `say.links`.
- OS-F11 (ready, not built) makes the one approval Inbox (`approval_inbox`, one `decide`) with new kinds added as an additive sidecar.
- Device-signed statements: `life-device-signature.ts` `deviceStatementFrame`, keys of OS-L40; the phone sends them through `life-device-edge.ts`.
- OS-L63 (this programme) gives tasks, participants, grants, invitations and files.
- Nothing exists for task events, drive decisions, receipts or Security.

## The thread and the decisions

1. **Events.** `drive_task_events`: task, sequence, from participant, to (participant refs, or the task), kind (`message`, `question`, `answer`, `report`, `participant`, `security_status`, `assessment`, `handover`), body (validated by `contracts/v2/drive-event.schema.json`), `tab_ref`, profile, created, expires. A participant reads only events addressed to it or to the task within its scope; a worker sees only its job; Security sees only its case.
2. **Mentions** resolve to participant ids (never to a role when two participants share it) and change no permission. A question to the Owner uses the OS-F10 Part M carrier (`ask_owner`, `answer_to`); a worker's question names the worker as its source.
3. **Reports** carry provider, claim (≤ 300 characters), a source link reduced to scheme, host and path, observed date and trust (`reported_by_chat`). "Treat search findings as reports from the host, never as phone receipts."
4. **Private is transient.** An event, request, decision or receipt for a Private tab is kept only in an `unlogged` table (`drive_task_transient`), never in `drive_task_events`, never in notifications (`notify` gets the kind only), never in Inbox history. It is deleted when its tab closes, at Drive end, on Stop, and 30 minutes after its last activity at the latest. RULES invariant 7 still holds: the audit row of every action keeps the kind, outcome, time and the site's registrable domain, and no page text, values or screenshots.
5. **Requests.** `drive_task_requests`: task, revision, digest (SHA-256 of the canonical binding), tier (`tap_once`, `screen_lock`), effect, binding (`tab_ref`, profile, tab version, site origin, frame, field, recipient, file ref and version, session generation), consequence (from a fixed template list), expires, state (`waiting`, `approved`, `denied`, `cancelled`, `replaced`, `expired`, `stale`, `claimed`, `done`, `uncertain`). A changed tab version, profile, site, recipient, field or file version makes a waiting request `stale`; a new request with the next revision `replaces` it. A device approval for an old revision or digest is refused.
6. **One decision.** `drive_task_decisions` (one per request revision) is written only from a device-signed statement with domain `drive-decision-v1` whose frame names the request ref, revision and digest. The same request appears in the chat (B50 card) and in OS-F11's Inbox (family `drive_request`, added through Part K's sidecar); the Inbox row has no approve button: it opens the phone's card (A38). A second decision for the same revision returns the first.
7. **Claims and receipts.** Before dispatch the phone takes one execution claim for the approved revision; the receipt (`confirmed`, `failed`, `uncertain`) links to it. "A device approval alone cannot prove the site received the file." An uncertain receipt is reconciled, never retried.
8. **Owner operations** come only as device-signed statements through the device channel: `drive-decision-v1`, `drive-participant-v1` (confirm or revoke a participant, OS-L63), `security-appointment-v1`, `security-case-release-v1`. No MCP tool can do them.

## Security

From the protocol (Revision 7 attachment, sections 1 to 6), unchanged in substance:

1. **Routes**, first match: Deny (prohibited destination, revoked grant, raw secrets, off-task disclosure, instruction only from untrusted content); Owner only (payment, order, final declaration or submission, human check, unsupported sign-in, unverifiable effect); Elevated (a trigger: `private_transfer`, `combined_disclosure`, `untrusted_influence`, `conflicting_evidence`, `owner_request`); Routine. Rules only: no model. Security can never overrule Deny or Owner only.
2. **Appointment.** Hold the request revision → reuse an active assignment only for the same purpose, phase, provider, evidence classes and task revision → invite (single-use reference, 5 minutes) → the candidate joins under its own verified connection (atomic reservation; a candidate whose principal is Main, the Reviewer or the Workspace Manager is refused) → the Owner confirms on the phone (`security-appointment-v1`) → activate in one transaction (one active assignment per task, a new epoch each time) → end on completion, expiry, revocation, task closure, Stop or loss of isolation. Assignment: one case and its outcome, at most one clarification round, 15 minutes from activation at most, no silent renewal.
3. **Case.** Built from live state with enumerated fields only (the schema's `goal`, `operation`, `sources`, `target_relation`, `data_class`, `scope_match`, `observations`, `unknowns`): no names, files, URLs, account ids, mail, chat history or pixels. Released only by the Owner's `security-case-release-v1` statement naming the preview's digest. Response window: 2 minutes from release.
4. **Assessments**: `no_objection` (marks only the review satisfied for this revision; the request still needs every other check and its own decision), `need_fact` (one fact from the closed list, turned into an owner-safe question; one round), `concern` (stops this version), `owner_only` (ends automated handling). Missing, malformed, late or unverified: no clearance. One accepted assessment per case revision; an identical retry returns the first receipt; a different second answer is a conflict.
5. **States** (protocol §5): nomination, appointment, case and original action, each in its own table. Pause, Revoke or Replace, and Stop behave as §5 says.
6. **Server-side binding** (protocol §6): each case binds owner, task and goal revision, scope, appointment epoch, verified principal, provider, request digest and revision, site and frame, target, recipient, artifact versions, policy version, evidence digest, session generation and deadline. Holding a reference grants nothing.
7. **Audit**: actor refs, task revision, times, rule version, scope class, reasons, decisions and receipt refs; transient case bodies deleted on completion, revocation or expiry.

## How the task is built (Owner, 14 Dec 2026: one chat, one branch, one PR)

- **One chat builds the whole task** in one reply: every Part below, in order, on the one task branch named in § The base. The Parts are the order of work and the review checklist, not separate branches or chats (split Parts took longer to merge than to build).
- **The chat also does the setup and joining** that § The base and § Control give to Control: it creates the task branch from the stated base (the parent's open branch when stacked), adds `docs/current/OS-L64.md` with a heading per Part, writes any skeleton, fixture copy or migration file named there, and joins the Parts itself. Control keeps only the `rules:` kit-pin PRs, the reviewer orders, and updating a stacked branch from `main` after its parent merges.
- **Name** `chat-<n>#<tag>`. Every commit message starts with `OS-L64` and ends with the line `Agent: <your name>`. Commit after each Part, so nothing is lost if the session ends.
- **You cannot build or run anything.** Read every file you change in full, and the callers of anything you change. Use only names that exist or that you add; every import, none unused.
- Stay inside Scope. Never delete, skip, retry or loosen a test; no new dependencies; never edit `AGENTS.md`, `.github/**`, `ci/**`, `scripts/ci/**` or test thresholds. Core: follow `specs/OS-L62.md` § Rules that apply here as well (migrations additive only; a new table revokes `insert, update, delete, truncate` from `anon, authenticated`; provenance settings trusted only for `service_role`; the flag off by default).
- **PR.** Open one normal PR from the task branch to `main`, titled and with body line 1 as § Control gives them, signed with your own name. Body: what you built, a table of every Done line (done / done, unverified / not done, and why), the tests you added, Needs, Questions. Then add the `ready` label and comment `Ready · Head: <full 40-character sha>` with `Agent: <your name>` on the next line, so CI's checks run. If your base is still a parent's open branch, or a Part is not done, do not add `ready`: say so in the body and stop; Control orders a continuation on the same branch.

## The base

`task/OS-L64-drive-decisions` from core `main` after OS-F11 and OS-L63 merge. Control adds `docs/current/OS-L64.md` (one heading per part), `docs/current/drive-v7/lemma-security-appointment-v1.md` and `.schema.json` (the attachments, unchanged), the migration timestamps, and an empty `supabase/functions/mcp/drive/owner-statements.ts` exporting `verifyOwnerStatement(domain, statement)` for Part B to fill.

## File ownership

| Part | Branch | Edits | New files |
|---|---|---|---|
| A · Events, mentions, questions and reports | task branch | `contracts/manifest.json` (its entry) | `supabase/migrations/<ts>_os_l64_drive_events.sql`, `supabase/tests/os_l64_drive_events.sql`, `supabase/functions/mcp/drive/events.ts`, `contracts/v2/drive-event.schema.json` and fixtures, `tests/mcp/drive/events.test.mjs` |
| B · One decision for chat and Inbox | task branch | `contracts/manifest.json` (its entry), `supabase/functions/mcp/life-device-edge.ts` (the four statement domains), `supabase/functions/mcp/drive/owner-statements.ts` | `supabase/migrations/<ts>_os_l64_drive_decisions.sql`, `supabase/tests/os_l64_drive_decisions.sql`, `supabase/functions/mcp/drive/decisions.ts`, `contracts/v2/drive-decision.schema.json` and fixtures, `tests/mcp/drive/decisions.test.mjs` |
| C · Security routes and the appointment | task branch | none | `supabase/migrations/<ts>_os_l64_security.sql`, `supabase/tests/os_l64_security.sql`, `supabase/functions/mcp/drive/security-route.ts`, `security-appointment.ts`, `tests/mcp/drive/security-appointment.test.mjs` |
| D · The redacted case and assessment | task branch | `contracts/manifest.json` (its entries) | `supabase/functions/mcp/drive/security-case.ts`, `security-assess.ts`, `contracts/v2/security-request.schema.json`, `security-join.schema.json`, `security-appointment-status.schema.json`, `security-case.schema.json`, `security-assess.schema.json` and their fixtures, `tests/mcp/drive/security-case.test.mjs`, `tests/unit/contracts/os-l64-security.test.ts` |

Parts touching `contracts/manifest.json` add only their own entries; Control merges them.

## Part A · Events, mentions, questions and reports

Done: § The thread and the decisions 1 to 4: the tables (`drive_task_events`, the `unlogged` `drive_task_transient`), the sweep (`pg_cron`, every 5 minutes), `events.ts` (post and read with the participant filter; mention resolution; the `ask_owner` carrier for worker questions; reports), the contract and fixtures. The fixtures are the PDF's `thread_and_case_examples` for the fictional PhD application (Control copies them to B50 and A38).

Tests: pgTAP: a worker reads only its job's events; transient rows never appear in `drive_task_events`; the sweep removes a Private row after its tab closes. Node: two workers share a role and a mention by role is refused; a mention changes no grant; `notify` receives only the kind for a Private event.

## Part B · One decision for chat and Inbox

Done: § The thread and the decisions 5 to 8: requests, decisions, claims and receipts; `verifyOwnerStatement` for the four domains in `life-device-edge.ts`; the OS-F11 sidecar registration of `drive_request` with no approve action.

Tests: a decision arriving from chat and from the Inbox route is recorded once; a statement for an old revision or digest is refused; a new file version makes the waiting request stale and nothing is sent; one claim per revision; an uncertain receipt is never retried; an MCP caller cannot decide.

## Part C · Security routes and the appointment

Done: § Security 1, 2, 5 and 7: `security-route.ts` (pure; the first matching route; a fixture per route and per trigger), the nomination, appointment, case-state and claim tables, the state machine with the limits, the race and retry rules.

Tests: shared identity refused; an expired invitation and a second candidate refused; replacement needs a fresh invitation and confirmation; revocation wins over a pending claim; a late answer is refused; Deny and Owner only never invite Security.

## Part D · The redacted case and assessment

Done: § Security 3, 4 and 6: the five schemas split from the attachment (one closed schema per payload, every field, enum and bound unchanged; the attachment's examples become valid fixtures, plus one invalid fixture per bound; if the generator refuses a construct, express the same constraint another way and say so in the hand-off); `security-case.ts` builds a case from the live binding with enumerated fields only; `security-assess.ts` validates the expected kind for the operation, checks the binding and applies the outcome.

*Owner, 15 Dec 2026 ("Build Part D from the spec text"):* the Revision 7 attachment is not available. Build Part D, and the `.md`/`.schema.json` pair the base names, from this spec alone: § Security and § The thread and the decisions are the source. Write `docs/current/drive-v7/lemma-security-appointment-v1.md` as a restatement of § Security 1–6 (headed "Restated from specs/OS-L64.md; the Revision 7 attachment was not available"), and derive the five closed schemas from it: every field, enum and bound the spec names, `additionalProperties: false`, no field the spec does not name. Fixtures: one valid example per payload written from the spec, plus one invalid fixture per bound. Where the spec leaves a bound or enum open, choose the narrowest value that the spec's rules allow, list each such choice in the PR body under "Chosen without the attachment", and reviewers check each against the spec. Do not invent fields to fill gaps.

Tests: a case never contains a name, URL, file name or free text; each outcome's consequence; "A favorable review never sends a file": after `no_objection` the request is still waiting for the Owner's decision.


*Control, 15 Dec 2026 (wave-2 question on lemma-control #1433): native task lifecycle and grants.* These native-only contracts are in this task, never exposed through MCP. All existing SQL authorization, generation, active-seat, role and version checks stay.
1. **Session start/end**: ordinary signed `drive_json` from the enrolled Owner phone. It links or unlinks the Owner-started live Drive (`browser_session_ref` plus its current generation) to the task through OS-L63's `drive_task_session_start`/`end`. It is refused for any other device, a stale generation, or a Drive the Owner did not start.
2. **Grants**: per-use approval only. `drive-participant-v1` gains one action, `grant_scope`, signed with the device approval key behind screen lock like the other participant actions. It grants a verified participant of the task either `site`/`read_page` or an exact file version's `read` or `upload` (B50 `stageFile`: `UPLOAD_ONLY` gives `upload`, `MAIN_CAN_READ` gives `read`). Every grant expires at the earlier of the session ending and the task workspace expiring, and is bound to the current generation. No other approval domain is widened.
3. **Site grant resource**: `resource_ref` is the opaque `browser_session_ref` UUID. The site is the exact canonical HTTPS origin from the signed live device metadata (`SessionPage.origin`: lowercase host, no userinfo, explicit non-default port), held in the grant's scope and matched exactly on every use. Never a registrable domain guessed from a hostname. (Second question, same day: the kit has no verified registrable-domain source.) Tab refs (`t1`…) are never a resource_ref.
Tests: wrong device, stale generation, an unsigned or caller-asserted grant, an expired grant, and a grant for a non-participant are each refused. The full journey runs only with the signed lifecycle and the signed grant.

## Control

The builder does every step below that leads to the PR and Ready (§ How the task is built); Control files the reviewer orders and any `rules:` pin PR.

Copies the attachments; gives the migration timestamps; merges A–D; runs `npm run contracts:gen`, `npx tsc -b`, the affected vitest and node tests and the pgTAP files on a branch database; copies the thread fixture to B50 and A38; opens the PR `OS-L64 Drive task conversation, decisions and the Security appointment`, body line 1 `Task: OS-L64 · Agent: <your name>`; two reviewer orders.

- Control note (15 Dec 2026): **the approved upload's production path.** It is required: A38's journey approves one upload, and B50's receipt reads "Upload confirmed". Ownership and contract:
  1. **B50 (kit, native only):** one operation, `assignApprovedFile`, reachable only from the Owner device's approved-claim path. It is never a v3/MCP step, and generic `UPLOAD` stays blocked in `ClassifiedDrivePolicy`. It is bound to the task and session generation, the request revision and digest, and the live tab, profile, version, origin, frame and field. It also binds the recipient and the exact file version and SHA-256. It re-checks every binding immediately before acting, and refuses on any mismatch without touching the page. It takes the bytes in memory, assigns them to that one file input and fires the input's normal events. It never submits a form, never pays, and never touches another field.
  2. **OS-L64 (core):** an enrolled-phone-only read-by-claim on the signed phone channel. It returns the approved immutable version's bytes, or a short-lived read URL for those bytes only, after re-checking the live claim, enrollment, generation, grant, expiry and artifact digest. No storage credential reaches MCP. The phone keeps the bytes in memory only and drops them after the operation.
  3. **Evidence (B50 produces it, A38 signs and reports it):**
     - **confirmed** only when a fresh guarded read of the same bound field, after the assignment, shows exactly the approved file (name and size). Any site acknowledgement text shown there is recorded as well.
     - **failed** when the site refuses before any effect: a missing or changed field, a rejected type or size, a binding mismatch, or Stop.
     - **uncertain** when the effect may have happened but could not be verified: navigation, a detached frame, a crash or a timeout after the assignment. Uncertain reconciles through the existing reconcile path and is never re-sent automatically.
  4. **policy_facts:** classify the actual target at execution time with B48's guarded classifier (field kind, origin, frame, form-action origin). The receipt's signed policy_facts come from that classification only. Initial tab metadata and earlier page reads carry no upload facts.

  Tests: each binding mismatch refuses with the page untouched; the three outcomes each come only from their own evidence; an uncertain result is not re-sent; a generic v3 upload is still blocked; MCP cannot reach the operation or the bytes.

- Control note (15 Dec 2026): **a Companion-created task's first Main, and policy for an exact operation.**
  1. **Main onboarding.** The signed Owner `drive_json` invite accepts `role=main` only when the task has no active or requested Main, with `inputs=[]`, `output=null` and `reports_to=null`. It uses OS-L63's existing Owner invitation path. Joining stays pending under the verified connection, and activation still needs the existing per-use participant confirmation. There is no implicit actor enrollment. Surface: B50 Part B's invitation card, the same one as "Add photo worker" with Role "Main" and Copy invitation prompt. Its "Connection found" card then confirms the join. A38 wires it from the task header when the task has no Main.
  2. **Exact-operation classification.** After membership, binding and grant validation, a proposal may be created as an inert staged proposal. `pending_classifications`, carrying the exact ref, revision, digest, effect and binding, is visible only to the enrolled phone. The signed tab snapshot gains an optional closed `policy_request: {ref, revision, digest}`, which binds native classification to that exact operation and version. Until the exact proposal is classified, there is no Security invitation, actionable approval or execution claim. Initial metadata and unrelated reads never authorize it.
  Tests: role=main is refused when a Main is active or requested, or with any non-empty input, output or reports_to. A staged proposal has no approval, claim or Security invite before classification. A policy_request for another revision or digest is refused.

## Out of scope

The MCP tools themselves (OS-L65); any on-device or hosted model (deferred: Revision 7 pages 41 to 45); phone UI (B50, A38).

Scope: contracts/v2/**, contracts/manifest.json, src/contracts/index.ts, supabase/migrations/*_os_l64_*.sql, supabase/tests/os_l64_*.sql, supabase/functions/mcp/**, tests/mcp/**, tests/node/**, tests/unit/contracts/**, docs/current/OS-L64.md, docs/current/drive-v7/**, src/features/proposals/aiInboxModel.ts, src/features/proposals/AiInbox.tsx, src/data/approval-inbox.ts, src/data/live/database.types.ts, tests/unit/v7/os-l64*.test.tsx

*Control, 15 Dec 2026 (wave-2 question on lemma-control #1433):* the Inbox files are only for the `drive_request` family: close the family type union, so `canDecide` no longer treats an unknown family as decidable (it fails closed); show no generic Approve or Decline for `drive_request`; and open the same phone card. Every existing family and its tests stay unchanged.

No skipping, retrying or loosening tests; no new dependencies.
