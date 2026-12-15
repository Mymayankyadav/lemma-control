# OS-L63 · Drive tasks in core: task records, participants and grants, and the task workspace 🔒

Repo: `lemma` (core) · Lane: roadmap · two approvals (🔒: `supabase/**` deploys to production on merge) · builders: one chat per part on `task/OS-L63-<letter>-<name>` from `task/OS-L63-drive-tasks`; Control checks the migrations on a branch database, merges the parts and opens the one PR

This file holds **the task records** of the programme "Lemma Drive v7" (B49–B52, A37–A39, OS-L63–OS-L66). OS-L64, OS-L65, B50 and A38 point here for tasks, participants, grants and files. Plan: `/mnt/project-files/drive-v7/PLAN.md`.

## Why

Owner, 14 Dec 2026: "we need to plan new tasks for lemma control task board so that the new proposed features drop asap" (Revision 7 of the Lemma Drive design, 14 Dec 2026).

Revision 7, page 46: "Keep the task independent of a session. Add task schema v1 around the planned v3 browser commands. Support planning with no browser attached." Page 28: "Only the manager can admit a file." Page 47: task files live in private storage with 15-minute staging and 24-hour retention, published only after the manager approves.

## Current state (core `main` 8af7586)

- The Life MCP endpoint (`supabase/functions/mcp/life-edge.ts`: `admit`, `call`) serves browser tools; the caller (owner, client, session) comes from `life-profile.ts`; browser records live in schema `lemma_life` (`site_access_*`, `browser_*`).
- Device-signed owner statements exist (`life-device-signature.ts` `deviceStatementFrame`, keys from OS-L40 `app_device_approval_keys`; `browser-approval.ts` `verifyBrowserApproval`).
- Private storage with signed uploads exists (`tools/source-upload.ts`, the `sources` bucket) and the cleanup pattern of `tutor-ink`: a SQL function lists candidates, `pg_cron` calls the `push` function, which deletes through the Storage API.
- Contracts: `contracts/manifest.json` with v1 and one v2 extension; the generator accepts `v1/` and `v2/` schema paths; tests validate fixtures with Ajv 2020 (`tests/unit/contracts/*`).
- Nothing exists for tasks, participants, roles, grants or task files.

## The task records

All tables in `lemma_life`, row-level security on, readable by their owner, written only through `security definer` functions granted to `service_role`. Ids are UUIDs inside; what tools see are opaque refs matching `^[A-Za-z0-9_-]{8,96}$`.

| Record | Fields (minimum) | Rules |
|---|---|---|
| `drive_tasks` | owner, title (≤ 80), goal (≤ 500), public brief (≤ 500, optional), goal revision, state (`planning`, `active`, `paused`, `closed`), revocation generation, retention until, closed reason | A task needs no browser. Stop closes it: generation + 1, every grant and participant ended, new actions refused. |
| `drive_task_sessions` | task, generation, browser session ref, started, ended, end reason | At most one active session per task (partial unique index). A new session starts with no grants carried over: "A later session rechecks all permissions." |
| `drive_task_participants` | task, principal (`owner` or a verified client ref from `life-profile.ts`), role (`main`, `reviewer`, `workspace`, `security`, `worker`), display name (≤ 40), reports to, host capabilities, state (`requested`, `active`, `revoked`, `closed`, `expired`), epoch, joined, ended | Membership is checked on every call, hidden tools included. Two workers may share a role; names are unique within a task. A worker reports to Main. |
| `drive_task_grants` | task, participant, resource (`file`, `site`, `case`), resource ref, access (`read`, `upload`, `offer`, `read_page`), expires, revoked, task generation | A grant from an older generation is dead. Expiry and revocation close access at once. |
| `drive_task_invitations` | task, role, scope (enumerated: input file refs, output kind, reports to), reference hash, expires (default 5 minutes), reserved by, consumed, retired | Single use: one atomic reservation; rejection or expiry retires it. Copying a prompt grants nothing; only the Owner's confirmation on the phone activates. |
| `drive_task_files` and `drive_task_file_versions` | file: task, name (≤ 120), state; version: number, sha256, size, mime, purpose (`source`, `derived`, `checkpoint`, `export`), access per participant, object path, staged, admitted, admitted by, expires, deleted, delete attempts | Bucket `drive-workspace`, private, 20 MB per file, PDF, JPEG, PNG, WebP and plain text. A staged upload expires after 15 minutes. Only a participant with role `workspace` admits a version; only the service writes an admitted version. An admitted version expires 24 hours after admission unless the Owner keeps the task longer. Expired versions are unreadable at once; deletion retries until the object is gone. |

Owner operations (confirm a participant, revoke, stop) arrive from the phone as device-signed statements through the device channel (`life-device-edge.ts`), never from an MCP tool. OS-L63 provides the SQL functions; the statement domains and the phone side are OS-L64 and A38.

The contract for these records is `contracts/v2/drive-task.schema.json` (title `DriveTaskRecords`; a closed union of `task`, `participant`, `grant`, `file_version`, tagged by `kind`) with `contracts/v2/drive-task.fixtures.json` (the PDF's "task_identity_examples": an owner-only planning task, Main and a Reviewer, a revoked worker, a stopped task, a staged and an admitted file version; one invalid example per bound).

## How the task is built (Owner, 14 Dec 2026: one chat, one branch, one PR)

- **One chat builds the whole task** in one reply: every Part below, in order, on the one task branch named in § The base. The Parts are the order of work and the review checklist, not separate branches or chats (split Parts took longer to merge than to build).
- **The chat also does the setup and joining** that § The base and § Control give to Control: it creates the task branch from the stated base (the parent's open branch when stacked), adds `docs/current/OS-L63.md` with a heading per Part, writes any skeleton, fixture copy or migration file named there, and joins the Parts itself. Control keeps only the `rules:` kit-pin PRs, the reviewer orders, and updating a stacked branch from `main` after its parent merges.
- **Name** `chat-<n>#<tag>`. Every commit message starts with `OS-L63` and ends with the line `Agent: <your name>`. Commit after each Part, so nothing is lost if the session ends.
- **You cannot build or run anything.** Read every file you change in full, and the callers of anything you change. Use only names that exist or that you add; every import, none unused.
- Stay inside Scope. Never delete, skip, retry or loosen a test; no new dependencies; never edit `AGENTS.md`, `.github/**`, `ci/**`, `scripts/ci/**` or test thresholds. Core: follow `specs/OS-L62.md` § Rules that apply here as well (migrations additive only; a new table revokes `insert, update, delete, truncate` from `anon, authenticated`; provenance settings trusted only for `service_role`; the flag off by default).
- **PR.** Open one normal PR from the task branch to `main`, titled and with body line 1 as § Control gives them, signed with your own name. Body: what you built, a table of every Done line (done / done, unverified / not done, and why), the tests you added, Needs, Questions. Then add the `ready` label and comment `Ready · Head: <full 40-character sha>` with `Agent: <your name>` on the next line, so CI's checks run. If your base is still a parent's open branch, or a Part is not done, do not add `ready`: say so in the body and stop; Control orders a continuation on the same branch.

## The base

`task/OS-L63-drive-tasks` from core `main`. Control adds `docs/current/OS-L63.md` (one heading per part) and two empty migration files with their timestamps.

## File ownership

| Part | Branch | Edits | New files |
|---|---|---|---|
| A · Task records | task branch | `contracts/manifest.json` (its v2 entry) | `supabase/migrations/<ts>_os_l63_drive_tasks.sql`, `supabase/tests/os_l63_drive_tasks.sql`, `contracts/v2/drive-task.schema.json`, `contracts/v2/drive-task.fixtures.json`, `tests/unit/contracts/os-l63-drive-task.test.ts` |
| B · The task workspace | task branch | `supabase/functions/push/index.ts` (one `driveWorkspaceCleanup` branch) | `supabase/migrations/<ts>_os_l63_drive_workspace.sql`, `supabase/tests/os_l63_drive_workspace.sql`, `supabase/functions/push/drive-workspace-cleanup.ts`, `tests/node/drive-workspace-cleanup.test.mjs` |
| C · The service layer | task branch | none | `supabase/functions/mcp/drive/records.ts`, `workspace.ts`, `refs.ts`, `tests/mcp/drive/records.test.mjs`, `tests/mcp/drive/workspace.test.mjs` |

## Part A · Task records

Done:
1. The tables `drive_tasks`, `drive_task_sessions`, `drive_task_participants`, `drive_task_grants`, `drive_task_invitations` (§ The task records) with their checks, indexes and row-level security.
2. Functions (service role only): `drive_task_create`, `drive_task_session_start`, `drive_task_session_end`, `drive_task_invite` (returns the reference once, stores its hash), `drive_task_join` (atomic reservation), `drive_task_confirm_participant`, `drive_task_revoke`, `drive_task_stop`, `drive_task_member` (the participant for a task and client, or null).
3. The contract and fixtures (§ The task records, last paragraph).

Tests: `supabase/tests/os_l63_drive_tasks.sql` (pgTAP, as the other files there): create a task with no session; one active session only; anon and authenticated cannot write; a revoked worker reads nothing; a second join on one invitation fails; an expired invitation fails; after Stop every action function refuses. `tests/unit/contracts/os-l63-drive-task.test.ts`: the manifest entry and every fixture.

## Part B · The task workspace

Done:
1. `drive_task_files`, `drive_task_file_versions` and the private bucket `drive-workspace` with no policy for `anon` or `authenticated` (all access through signed URLs the service makes).
2. Functions: `drive_file_offer` (a staged version and its object path; 15 minutes), `drive_file_admit` (role `workspace` only; the object's sha256 and size must match the offer), `drive_file_read` (a live read grant and an unexpired version, else nothing), `drive_workspace_cleanup_candidates` (service role).
3. A `pg_cron` job, as `tutor-ink`'s, calls `push` with `{"driveWorkspaceCleanup": true}`; `drive-workspace-cleanup.ts` deletes each candidate through the Storage API, marks it deleted, and counts a failed attempt for the next run.

Tests: `supabase/tests/os_l63_drive_workspace.sql` (a non-manager cannot admit; a worker cannot read a file outside its grant; an expired version returns no read; a staged version is a cleanup candidate after 15 minutes, an admitted one after 24 hours); `tests/node/drive-workspace-cleanup.test.mjs` (a failed delete is retried and the object is gone after the retry).

## Part C · The service layer

Done:
1. `records.ts`: typed wrappers of Part A's functions that take the caller from `life-profile.ts` and enforce membership and role on every call; return opaque refs only.
2. `workspace.ts`: offer (returns a signed upload URL for the staging path, as `tools/source-upload.ts` does), admit, read (a signed URL for one version, short-lived), list versions with their time left.
3. `refs.ts`: the opaque ref format and checks. No tool registration (OS-L65 adds the tools).

Tests: `tests/mcp/drive/records.test.mjs` and `workspace.test.mjs` with the existing MCP test helpers: a non-member is refused for every function; a worker cannot reach another job's file; an agent cannot write an admitted version.

## Control's answers (14 Dec 2026, to the first builder's questions)

1. **Workspace access is mediated per request.** The service mints a signed URL only after `drive_file_read` (or `drive_file_offer` for uploads) passes at that moment, with a lifetime of at most 60 seconds and never past the grant's or the version's expiry. "Revocation closes access at once" means no new URL is minted after a revoke, expiry or Stop; a URL already minted lives at most 60 seconds. The spec accepts that bound.
2. **Later versions.** `drive_file_offer` takes an optional existing file id. With it, the caller needs an `upload` or `offer` grant on that file, and the offer stages version n+1 of that file. Without it, the offer creates a new file at version 1.
3. **`lemma_life` tables need no revoke.** Supabase's default grants to `anon` and `authenticated` apply to the `public` schema only, and CI's MIGRATION-ADDITIVE check accepts a revoke only for new `public` tables. Tables in `lemma_life` get row level security and no revoke line, as merged `lemma_life` migrations do (for example `20261223214506_os_l60_site_access_epoch.sql`).
4. **Generated contract output** is regenerated by Control (`npm run contracts:gen`) after the builder's last push; the builder adds the schema, fixtures and manifest entry only.

## Control

The builder does every step below that leads to the PR and Ready (§ How the task is built); Control files the reviewer orders and any `rules:` pin PR.

Gives the migration timestamps; merges A–C into `task/OS-L63-drive-tasks`; runs `npm run contracts:gen` and commits it; runs `npx tsc -b`, the affected vitest and node tests and the pgTAP files on a branch database; opens the PR `OS-L63 Drive tasks in core: task records, participants and the task workspace`, body line 1 `Task: OS-L63 · Agent: <your name>`; two reviewer orders.

## Out of scope

Events, questions, decisions and Security (OS-L64); the MCP tools and the browser wire (OS-L65); any phone UI.

Scope: contracts/v2/**, contracts/manifest.json, src/contracts/index.ts, supabase/migrations/*_os_l63_*.sql, supabase/tests/os_l63_*.sql, supabase/functions/mcp/drive/**, supabase/functions/push/**, tests/mcp/**, tests/node/**, tests/unit/contracts/**, supabase/functions/account-delete/**, docs/current/OS-L63.md

Control, 15 Dec 2026: Scope now includes `supabase/functions/account-delete/**` so permanent account deletion also sweeps the Drive workspace objects under `staging/` and `admitted/` (Rework B1 on 3fc696c); its regression goes in `tests/mcp/sql/` or `tests/node/`.

No skipping, retrying or loosening tests; no new dependencies.
