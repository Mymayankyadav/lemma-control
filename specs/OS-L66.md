# OS-L66 · Claude in Private tabs, core side: live-only Companion turns that Lemma never saves (only if D36 says yes) 🔒

Repo: `lemma` (core) · Lane: roadmap · two approvals (🔒: `supabase/**` deploys to production on merge; Claude can read what the person sends from a Private tab) · gate: D36 (the board parks this task until Control records the Owner's answer) · builders: one chat per part on `task/OS-L66-<letter>-<name>` from `task/OS-L66-private-companion`; Control checks the migration on a branch database, regenerates the contracts, merges the parts and opens the one PR

Kit side: `specs/B51.md`. App side: `specs/A39.md`. Plan: `/mnt/project-files/drive-v7/PLAN.md` (decision D36).

## Why

Owner, 14 Dec 2026: "we need to plan new tasks for lemma control task board so that the new proposed features drop asap" (Revision 7 of the Lemma Drive design).

Revision 7, page 18, Private: "Show Private messages and decisions in the live thread. Exclude their contents from saved chat, alerts, logs and checkpoints." Page 52: "Agree on memory-only events and cleanup tests before enabling Private Drive."

## Current state

- The Companion's uploads reach core through `/functions/v1/mcp/life/device-result` (`life-device-edge.ts` → `storeSignedCobrowseUpload` in `life-device-cobrowse.ts`): owner messages, hand-off turns and captures, each saved by a `life_cobrowse_*` RPC, captures' images in the `owner-captures` bucket. Claude reads them with `readCobrowse` (`life-cobrowse.ts`).
- `readUpload` refuses every upload that is not `private: false`, and the v2 contract fixes `private` to `false` (`contracts/v2/owner-capture.schema.json`). So today nothing from a Private tab can reach Claude, which matches B47's rule.
- No table in core is `unlogged`; sweeps run from `pg_cron` (`lemma-life-site-access` runs `select lemma_life.sweep_site_access()` every minute).

## The design (applies only if D36 says yes)

1. **Private uploads.** An upload with `private: true` (new contract `contracts/v2/private-companion.schema.json`, title `PrivateCompanionUploadV2`: kinds `owner_message`, `handoff_turn` and `capture`, plus `private_close`) passes the same signature and session checks as today (`life_cobrowse_upload_authority`, domain `lemma.cobrowse-upload.v2`) and then goes only to the live-only store. It never reaches the `life_cobrowse_*` tables, the `owner-captures` bucket, notifications or the Inbox.
2. **The live-only store.** `lemma_life.private_companion_items` is an `unlogged` table: owner, session, device, generation, `tab_ref`, item id, kind, payload (≤ 8 KB), image (`bytea`, ≤ 1,000,000 bytes, JPEG only), created, expires (30 minutes after creation). RLS on, no policy, `revoke all … from anon, authenticated`; only `security definer` functions granted to `service_role` touch it (`set search_path = ''`, fully qualified names).
3. **Claude's read.** `readCobrowse` serves Private items through its existing ops (`turn`, `captures`, `capture`), each marked `private: true` and `live_only: true`, with the line "Private tab: live only. Lemma keeps none of this." The image goes to Claude as MCP image content and is never written to storage.
4. **Gone when the tab goes.** A `private_close` upload (one `tab_ref`, or every Private tab of the session) deletes the matching items at once. The app sends it when a Private tab closes or locks, on Stop and once at app start (A39). A sweep deletes anything older than 30 minutes every minute (`pg_cron`, `select lemma_life.sweep_private_companion()`). Stop and revoking the session's grant delete everything for that session in the same transaction.
5. **Audit without contents (RULES invariant 7).** Every put, read and close writes an audit row with the kind, outcome, time and the site's registrable domain, and no text, URL path, title or image.

## How the task is built (Owner, 14 Dec 2026: one chat, one branch, one PR)

- **One chat builds the whole task** in one reply: every Part below, in order, on the one task branch named in § The base. The Parts are the order of work and the review checklist, not separate branches or chats (split Parts took longer to merge than to build).
- **The chat also does the setup and joining** that § The base and § Control give to Control: it creates the task branch from the stated base (the parent's open branch when stacked), adds `docs/current/OS-L66.md` with a heading per Part, writes any skeleton, fixture copy or migration file named there, and joins the Parts itself. Control keeps only the `rules:` kit-pin PRs, the reviewer orders, and updating a stacked branch from `main` after its parent merges.
- **Name** `chat-<n>#<tag>`. Every commit message starts with `OS-L66` and ends with the line `Agent: <your name>`. Commit after each Part, so nothing is lost if the session ends.
- **You cannot build or run anything.** Read every file you change in full, and the callers of anything you change. Use only names that exist or that you add; every import, none unused.
- Stay inside Scope. Never delete, skip, retry or loosen a test; no new dependencies; never edit `AGENTS.md`, `.github/**`, `ci/**`, `scripts/ci/**` or test thresholds. Core: follow `specs/OS-L62.md` § Rules that apply here as well (migrations additive only; a new table revokes `insert, update, delete, truncate` from `anon, authenticated`; provenance settings trusted only for `service_role`; the flag off by default).
- **PR.** Open one normal PR from the task branch to `main`, titled and with body line 1 as § Control gives them, signed with your own name. Body: what you built, a table of every Done line (done / done, unverified / not done, and why), the tests you added, Needs, Questions. Then add the `ready` label and comment `Ready · Head: <full 40-character sha>` with `Agent: <your name>` on the next line, so CI's checks run. If your base is still a parent's open branch, or a Part is not done, do not add `ready`: say so in the body and stop; Control orders a continuation on the same branch.

## The base

`task/OS-L66-private-companion` from core `main`. Control adds `docs/current/OS-L66.md`.

## File ownership

| Part | Branch | Edits | New files |
|---|---|---|---|
| A · Private uploads and Claude's read | task branch | `supabase/functions/mcp/life-device-cobrowse.ts` (`readUpload`'s private branch and its store call only), `supabase/functions/mcp/life-cobrowse.ts` (the Private read only), `supabase/functions/mcp/browser-cobrowse-wire.ts` (the Private validators only) | `supabase/functions/mcp/cobrowse-private.ts`, `tests/mcp/life/cobrowse-private.test.mjs` |
| B · The store, the sweep and the contract | task branch | `contracts/manifest.json` (its entry) | `supabase/migrations/<timestamp>_os_l66_private_companion.sql`, `supabase/tests/os_l66_private_companion.sql`, `contracts/v2/private-companion.schema.json`, `contracts/v2/private-companion.fixtures.json`, `tests/unit/contracts/os-l66-private-companion.test.ts` |

Part A calls Part B's functions by these names, with the caller and signature arguments `life_cobrowse_upload_authority` already uses: `lemma_life.private_companion_put(…, p_tab_ref, p_id, p_kind, p_payload, p_image)` → boolean; `lemma_life.private_companion_read(…, p_request_key, p_op, p_args)` → jsonb; `lemma_life.private_companion_close(…, p_tab_ref)` (null for every Private tab of the session) → integer. Part A guards each call so that it refuses (409) when the function is missing, so A and B can merge in either order.

## Part A · Private uploads and Claude's read

Done: § The design 1, 3 and the calls of 4 and 5; `cobrowse-private.ts` holds the private branch so the existing paths change by one call each.

Guide: read `life-device-cobrowse.ts`, `life-cobrowse.ts`, `browser-cobrowse-wire.ts`, `life-device-signature.ts` and `tests/mcp/life/` co-browse tests for the style.

Tests: `tests/mcp/life/cobrowse-private.test.mjs`: a signed Private message is stored only through `private_companion_put` (a spy on every `life_cobrowse_*` RPC and on storage sees no call); a Private capture's image is never uploaded to `owner-captures`; a wrong signature, an unknown kind, extra fields and an image over 1,000,000 bytes refused; Claude's read returns `private: true` and `live_only: true` with the image as MCP content; after `private_close` the read returns nothing; a `private: false` upload behaves exactly as today.

## Part B · The store, the sweep and the contract

Done: § The design 2, 4 and 5 in SQL; the schema (closed objects, bounded strings, `private` const `true`) and fixtures (`valid`, `invalid`, as the other v2 fixtures).

Guide: read `supabase/migrations/20261222061800_cobrowse_01_captures.sql` (the co-browse functions and grants) and the `lemma-life-site-access` sweep for the house style.

Tests: `supabase/tests/os_l66_private_companion.sql` (pgTAP): the table is unlogged; `anon` and `authenticated` cannot select, insert, update or delete; put, read and close only for the session's owner and live generation; close and the sweep delete; Stop deletes the session's items; the audit row holds no text. `tests/unit/contracts/os-l66-private-companion.test.ts` (Ajv 2020, the fixtures).

## Control

The builder does every step below that leads to the PR and Ready (§ How the task is built); Control files the reviewer orders and any `rules:` pin PR.

Merges A and B; runs `npm run contracts:gen`, `npx tsc -b`, the affected node and vitest tests and the pgTAP file on a branch database; opens the PR `OS-L66 Claude in Private tabs, core side`, body line 1 `Task: OS-L66 · Agent: <your name>`; two reviewer orders.

## Out of scope

Drive tasks (their Private events are OS-L64's); the kit and the app (B51, A39); Watch in Private.

Scope: contracts/v2/**, contracts/manifest.json, src/contracts/index.ts, supabase/migrations/*_os_l66_*.sql, supabase/tests/os_l66_*.sql, supabase/functions/mcp/**, tests/mcp/**, tests/unit/contracts/**, docs/current/OS-L66.md

No skipping, retrying or loosening tests; no new dependencies.
