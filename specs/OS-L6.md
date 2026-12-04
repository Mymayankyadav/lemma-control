# OS-L6 · Migration L1: life access tables 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

PR #1943 (head 057c3009) passed SQL and scope checks; the old Ready/merge/deploy hold is released (DECISIONS OP5). Reconcile with current main, confirm the SQL tests on PostgreSQL 17, get two reviews. Merging deploys the additive migration to production; no app code reads it until flags are on.

Spec question answered (Control, 5 Dec 2026): add `tests/mcp/sql/life-01-access.mjs` (now in Scope) so the SQL assertions run in CI. See the Control note below.

## Original specification (plan of 1 December 2026)

Stage: Life data · Status: open · Needs: N296 merged · Assigned: —

Done = `life_clients`, `life_grants`, `life_grant_uses`, `life_access_requests`, `life_policy` with owner RLS, revokes of browser writes, OAuth-client tokens refused, fixed scope list, expiry bounds, capability-registry entries, and `life_stop_all()`.
Tests: SQL on the Postgres 17 job: RLS per role, revokes, scope and expiry checks, `life_stop_all()` ends everything in one transaction.
Scope: supabase/migrations/*_life_01_access.sql (from `templates/sql/life_01_access.sql`), docs/v6/capability-registry/**, supabase/tests/life_01_access.sql, tests/mcp/sql/life-01-access.mjs, docs/current/OS-L6.md.
Not: Edge Functions, UI.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
- Control, 5 Dec 2026 (spec question by codex-R-OS-L6-4b8250a-1 on head 4b8250a): Scope adds `tests/mcp/sql/life-01-access.mjs`. It runs `supabase/tests/life_01_access.sql` in a fresh database on the PostgreSQL 17 job and fails on any SQL assertion error, so the PR gate's and main CI's SQL jobs (which run every `tests/mcp/sql/*.mjs`) execute the owner-isolation, revoke, scope, expiry and atomic-Stop assertions. Reuse the pattern of the existing runners in that folder; change nothing under `.github/` or `scripts/ci/`.
