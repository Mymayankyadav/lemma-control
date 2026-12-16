# OS-L67 · Original question bindings in the signed Owner event read 🔒

Repo: `lemma` (core) · Lane: roadmap · two approvals (🔒: `supabase/**` deploys to production on merge) · built by wave 2's core lane on main after OS-L65 merges · Control decision of the coordinator, 16 Dec 2026 (answer to QUESTION A38 of 09:10 UTC)

Needed by: A38 (the app shows a question on an active card only with its authenticated original generation and tab version). B50-3 only declares the matching nullable Kit fields. Not folded into OS-L65 or B50.

## Current state

The signed Owner read `public.drive_task_events_read` (`supabase/migrations/20261224000200_os_l64_drive_events.sql`, lines 136–160, reached through `drive_phone_action`, `…201_os_l64_drive_decisions.sql` lines 906–907) emits task, sequence, sender, recipients, kind, body, tab ref, profile, transient flag, timestamps and carrier, but neither the original generation nor the tab version. The continuation view (`…203_os_l64_drive_continuation.sql`, lines 7–26 and 107–118) already stores `carrier_generation` and `carrier_version` for Personal questions and the transient event generation and stored carrier version for Private questions.

## Specification

Done:
1. The owner event read returns two new nullable output fields, the original generation and the tab version, projected from the continuation view's stored values, for Personal and Private bound questions. Tabless questions return null for both.
2. Nothing else changes: existing fields, the reply shape, the answer checks and every existing caller keep their behaviour. `supabase/functions/mcp/drive/events.ts` preserves the two fields when it verifies the Companion carrier; `owner-statements.ts` passes them through.
3. Tabless questions asked during an active session stay planning-only: no generation is synthesised and nothing is filled from the current snapshot.
4. Tests: a pgTAP or SQL test for both profiles (bound question returns the stored pair; tabless returns null; existing columns unchanged), and an MCP test for the pass-through. No test is skipped or loosened.
5. `docs/current/OS-L67.md` records the contract.

Scope: `supabase/migrations/*_os_l67_*.sql`, `supabase/tests/os_l67_*.sql`, `supabase/functions/mcp/drive/events.ts`, `supabase/functions/mcp/drive/owner-statements.ts`, `tests/mcp/**`, `docs/current/OS-L67.md`
No new dependencies. Migrations are additive only (AGENTS.md): do not drop or alter an existing function. If the read's result type would have to change, add a new function and switch its callers by a compatible replacement with the PR body line `Replaces function: <name> (reviewer verified signature and behaviour)`; if that is unclear, write QUESTION OS-L67.
Not: tab or generation checks beyond the stored values; changes to existing migrations; any Kit or Android change.
