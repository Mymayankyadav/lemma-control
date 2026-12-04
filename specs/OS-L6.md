# OS-L6 · Migration L1: life access tables 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

PR #1943 (head 057c3009) passed SQL and scope checks; the old Ready/merge/deploy hold is released (DECISIONS OP5). Reconcile with current main, confirm the SQL tests on PostgreSQL 17, get two reviews. Merging deploys the additive migration to production; no app code reads it until flags are on.

## Original specification (plan of 1 December 2026)

Stage: Life data · Status: open · Needs: N296 merged · Assigned: —

Done = `life_clients`, `life_grants`, `life_grant_uses`, `life_access_requests`, `life_policy` with owner RLS, revokes of browser writes, OAuth-client tokens refused, fixed scope list, expiry bounds, capability-registry entries, and `life_stop_all()`.
Tests: SQL on the Postgres 17 job: RLS per role, revokes, scope and expiry checks, `life_stop_all()` ends everything in one transaction.
Scope: supabase/migrations/*_life_01_access.sql (from `templates/sql/life_01_access.sql`), docs/v6/capability-registry/**, supabase/tests/life_01_access.sql, docs/current/OS-L6.md.
Not: Edge Functions, UI.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
