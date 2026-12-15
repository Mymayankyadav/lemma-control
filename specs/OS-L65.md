# OS-L65 · Drive task tools for Claude: drive_task, drive_workspace, drive_review, and tab_open with its opener 🔒

Repo: `lemma` (core) · Lane: roadmap · two approvals (🔒: `supabase/**` deploys to production on merge; widens what Claude can do) · builders: one chat per part on `task/OS-L65-<letter>-<name>` from `task/OS-L65-drive-tools`; Control regenerates the contracts, merges the parts and opens the one PR

Records: `specs/OS-L63.md`. Thread, decisions and Security: `specs/OS-L64.md`. Profile rules: `specs/B49.md`. Wire v3: `specs/B48.md` and `specs/OS-L62.md`. Plan: `/mnt/project-files/drive-v7/PLAN.md`.

## Why

Owner, 14 Dec 2026: "we need to plan new tasks for lemma control task board so that the new proposed features drop asap" (Revision 7 of the Lemma Drive design).

Revision 7, page 46 (Proposed tool behavior), row `drive_task`: "Join, request a worker, ask the owner or read events. Use report to return findings. The search itself stays in the chat host." Row `drive_workspace`: "Offer a file, request a read or propose a use. Only the service writes an approved version. A proposal carries no storage credential." Row `drive_review`: "Use next and assess for Security. Reserve decide for a verified Reviewer or Workspace Manager. The server assigns the stage." Row Browser tools: "tab_open carries kind, opener_ref and opener_version. Standalone opens Private. A verified link or pop-up inherits its opener. Only a native user choice overrides it." Page 54: "Keep the v3 command kind intact and negotiate the extra opening context separately."

## Current state

- The Life endpoint (`supabase/functions/mcp/life-edge.ts`) dispatches `research`, `lookup`, `access`, `browser_read`, `browser_act`, `browser_request_site`; tool schemas live in `life-schema.ts` and `browser-tool-schema.ts`; `researchEnabled` reads the owner's `settings.flags`.
- OS-L62 (waiting for A36) adds wire v3 (`contracts/v3/*`, `browser-v3.ts`), screenshots and the "What Claude saw" step details; B48's `tab_open` is `{"kind":"tab_open","url":"https://…"}`.
- OS-L63 and OS-L64 (this programme) give records, the workspace, events, decisions and Security as service functions with no tools.

## The design

1. **Flag.** A new flag `driveTasks` (default off; on in `betaDefaults`) in `src/flags.ts`. The three tools are listed and callable only when the owner's flags have it, as `researchRuns` is checked today. Old clients and owners without the flag see no change.
2. **Membership first.** Every call resolves the caller's participant (`drive/records.ts` `member`) and its role before anything else; a non-member, a revoked participant and an older task generation are refused, hidden ops included.
3. **`drive_task`** ops: `create` (the Owner's chat becomes Main; goal, public brief; no browser needed), `status`, `join` (an invitation reference; returns pending only), `events` (since a cursor, filtered by participant), `say` (with mentions), `ask_owner` (OS-F10 Part M's limits), `report`, `request_worker` (Main only: role, input file refs, output kind; the Owner's phone issues the reference), `request_security` (Main, Reviewer or Workspace Manager; payload `RequestSecurity`), `join_security` (payload `JoinSecurity`), `appointment_status` (payload `AppointmentStatus`, owner view only through the app).
4. **`drive_workspace`** ops: `offer` (a staging upload for one file; the service, not the agent, writes the admitted version), `read` (a short-lived URL for one admitted version within a live read grant), `propose_use` (to use a file version in a site field: creates an OS-L64 request; carries no storage credential), `versions`.
5. **`drive_review`** ops: `next` (the Reviewer's next item, or Security's active case only: `SecurityCase`), `assess` (Security only: `SecurityAssess`), `decide` (a verified Reviewer's check or the Workspace Manager's admission; never an Owner decision; the server assigns the stage).
6. **The phone's capabilities.** Today nothing tells core what a phone supports. The phone now sends a device-signed capability report to the existing device-result endpoint (envelope key `capabilities_json`, domain `lemma.device-capabilities.v1`, built with `deviceStatementFrame` like results): a closed list from `tab_profiles_v1` and `drive_task_v1`. Core keeps the latest report per device in `lemma_life.drive_device_capabilities` (additive migration; RLS on; owner select; `revoke insert, update, delete, truncate … from anon, authenticated`). Drive-task commands, decision events and the opening context go only to a device whose latest report lists them; otherwise the call is refused with OS-L62's "Lemma on the phone needs an update for this step". This is the "Verify old clients refuse unsupported work" check of Revision 7, page 51, and page 59's "check the phone's capabilities separately".
7. **`tab_open` opening context.** A batch with `tab_open` may carry `opening` (`source_kind` `standalone`, `link` or `popup`; `opener_ref`; `opener_version`; schema `contracts/v3/browser-opening.schema.json`, title `TabOpening`) only for a device that reported `tab_profiles_v1`. There is no field for a profile: the phone resolves it (B49 rules) and returns `missing_opener`, `stale_opener` or `stale_tab` as step results. The v3 step kinds stay as OS-L62 defines them.
8. **Task binding.** A browser call made inside a Drive task names its `task_ref`; the relay checks the task's live session generation and the caller's grants before relaying.
9. **Private steps.** A phone that reported `tab_profiles_v1` names the tab's profile in each result's `page` (B50 Part E, A38 Part A); a result from such a phone with no profile counts as Private. For a step on a Private tab, OS-L62's step details keep the kind, outcome, time and the site's registrable domain, and no screenshot, page text or values (RULES invariant 7; Revision 7 page 18; work packages K4: "Verify masking and no stored Private screenshot."). The screenshot still reaches Claude as the step's result: the stored copy that carries it from the phone's result to the waiting read is deleted as soon as that read returns, and by a sweep within 5 minutes if the read never comes. Results from phones without the capability are recorded exactly as OS-L62 does today.

## How the task is built (Owner, 14 Dec 2026: one chat, one branch, one PR)

- **One chat builds the whole task** in one reply: every Part below, in order, on the one task branch named in § The base. The Parts are the order of work and the review checklist, not separate branches or chats (split Parts took longer to merge than to build).
- **The chat also does the setup and joining** that § The base and § Control give to Control: it creates the task branch from the stated base (the parent's open branch when stacked), adds `docs/current/OS-L65.md` with a heading per Part, writes any skeleton, fixture copy or migration file named there, and joins the Parts itself. Control keeps only the `rules:` kit-pin PRs, the reviewer orders, and updating a stacked branch from `main` after its parent merges.
- **Name** `chat-<n>#<tag>`. Every commit message starts with `OS-L65` and ends with the line `Agent: <your name>`. Commit after each Part, so nothing is lost if the session ends.
- **You cannot build or run anything.** Read every file you change in full, and the callers of anything you change. Use only names that exist or that you add; every import, none unused.
- Stay inside Scope. Never delete, skip, retry or loosen a test; no new dependencies; never edit `AGENTS.md`, `.github/**`, `ci/**`, `scripts/ci/**` or test thresholds. Core: follow `specs/OS-L62.md` § Rules that apply here as well (migrations additive only; a new table revokes `insert, update, delete, truncate` from `anon, authenticated`; provenance settings trusted only for `service_role`; the flag off by default).
- **PR.** Open one normal PR from the task branch to `main`, titled and with body line 1 as § Control gives them, signed with your own name. Body: what you built, a table of every Done line (done / done, unverified / not done, and why), the tests you added, Needs, Questions. Then add the `ready` label and comment `Ready · Head: <full 40-character sha>` with `Agent: <your name>` on the next line, so CI's checks run. If your base is still a parent's open branch, or a Part is not done, do not add `ready`: say so in the body and stop; Control orders a continuation on the same branch.

## The base

`task/OS-L65-drive-tools` from core `main` after OS-L62 and OS-L64 merge. Control adds `docs/current/OS-L65.md` and copies the kit's `tests/profiles/tab_open_examples.json` (B49, at a recorded kit commit) to `tests/mcp/fixtures/tab_open_examples.json`.

## File ownership

| Part | Branch | Edits | New files |
|---|---|---|---|
| A · `drive_task` and the tool list | task branch | `supabase/functions/mcp/life-edge.ts` (dispatch and admit for all three tools), `life-schema.ts` (the three tool schemas), `src/flags.ts` (`driveTasks`) | `supabase/functions/mcp/drive/tool-task.ts`, `tests/mcp/life/drive-task-tool.test.mjs` |
| B · `drive_workspace` and `drive_review` | task branch | none | `supabase/functions/mcp/drive/tool-workspace.ts`, `tool-review.ts`, `tests/mcp/life/drive-workspace-tool.test.mjs`, `drive-review-tool.test.mjs` |
| C · The opening context, capabilities and Private steps | task branch | `contracts/manifest.json` (its entries), `supabase/functions/mcp/browser-wire.ts`, `browser-v3.ts`, `browser-relay.ts`, `browser-screenshot.ts` (the Private branch only), `life-device-edge.ts` (the `capabilities_json` branch only) | `contracts/v3/browser-opening.schema.json`, `contracts/v3/device-capabilities.schema.json` and their fixtures, `supabase/migrations/<timestamp>_os_l65_device_capabilities.sql`, `supabase/tests/os_l65_device_capabilities.sql`, `supabase/functions/mcp/drive/capabilities.ts`, `supabase/functions/mcp/drive/browser-task.ts`, `tests/mcp/life/browser-opening.test.mjs`, `device-capabilities.test.mjs`, `browser-private-audit.test.mjs` |

Part A calls Part B's handlers by these names: `driveWorkspace(db, caller, key, args, signal)` and `driveReview(db, caller, key, args, signal)`.

## Part A · `drive_task` and the tool list

Done: § The design 1 to 3; the three tool schemas (closed objects, bounded strings, an `op` enum per tool) and their dispatch; `appointment_status` is not callable by an agent.

Tests: each op for its allowed role; every op refused for a non-member, a revoked worker and after Stop; `create` works with no device; the tool list is unchanged when the flag is off.

## Part B · `drive_workspace` and `drive_review`

Done: § The design 4 and 5.

Tests: a worker reads only its granted file; an agent cannot admit; `propose_use` returns a request ref and no URL; Security's `next` returns only its active case; a second different `assess` is a conflict; `decide` refuses the Owner's decisions and any caller that is not the verified Reviewer or Workspace Manager.

## Part C · The opening context, capabilities and Private steps

Done: § The design 6 to 9; both schemas; A38 Part A sends the report.

Guide: read `life-device-edge.ts`, `life-device-result.ts`, `life-device-signature.ts`, OS-L62's `browser-v3.ts`, `browser-screenshot.ts` and its step-details migration, and `life-device-cobrowse.ts` `cleanExpiredCaptureObjects` with its `life_cobrowse_cleanup` job: the Private screenshot sweep works the same way (a `pg_cron` job in this task's migration, the delete through the Storage API).

Tests: a report with a wrong signature, an unknown capability or extra fields refused; a later report replaces the earlier one; every case of `tests/mcp/fixtures/tab_open_examples.json` passes through translation unchanged; `opening` and drive-task commands refused for a device with no report (the old phone); an input that names a profile refused; a browser call with a stale task generation refused; a Private-tab step leaves no screenshot in storage after the read returns (and none after the sweep when it never does), no page text, and an audit row with only kind, outcome, time and domain.

## Control

The builder does every step below that leads to the PR and Ready (§ How the task is built); Control files the reviewer orders and any `rules:` pin PR.

Merges A–C; runs `npm run contracts:gen`, `npx tsc -b`, the affected vitest and node tests, `supabase/tests/os_l65_device_capabilities.sql` on a branch database; opens the PR `OS-L65 Drive task tools for Claude`, body line 1 `Task: OS-L65 · Agent: <your name>`; two reviewer orders.

- Control note (15 Dec 2026, #1433 7741186831): `drive_workspace/propose_use` may take an optional bounded `frame`. It defaults to `top`; any other value must be an exact canonical HTTPS origin, matching the shared upload binding in specs/B50.md. It selects only an inert proposal. Nothing is granted until the enrolled phone's native classifier resolves one authenticated live route and signs the exact `policy_request` ref, revision and digest. Ambiguous, stale, unsigned or mismatched targets are refused. `recipient` stays server-derived from the request reference, and caller `policy_facts` and profile stay rejected. Tests: a non-HTTPS, userinfo, path or over-long frame is refused; the default is `top`; a proposal for a child frame grants nothing before the signed classification.

Owner after merge: "In Claude with the Lemma connector and Beta testing on: create a Drive task with a public brief, post a report, and see both in the task."

## Out of scope

Owner operations (device-signed, OS-L64, A38); any model; Personal profile from Claude (never).

Scope: contracts/v3/**, contracts/manifest.json, src/contracts/index.ts, src/flags.ts, supabase/migrations/*_os_l65_*.sql, supabase/tests/os_l65_*.sql, supabase/functions/mcp/**, tests/mcp/**, tests/unit/contracts/**, docs/current/OS-L65.md, tests/unit/flags.test.ts

No skipping, retrying or loosening tests; no new dependencies.
