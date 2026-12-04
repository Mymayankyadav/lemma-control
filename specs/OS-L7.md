# OS-L7 · Migration L3: life data tables

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Life data · Status: open · Needs: OS-L6 · Assigned: —

Done = `life_sources`, `life_sites`, `life_activity_items`, `life_mail_messages` with dedupe keys and expiry; `life_command` covers owner actions on them.
Tests: SQL: RLS; a notification and a mail about the same order merge by `dedupe_key`; command receipts.
Scope: supabase/migrations/**, docs/v6/capability-registry/**, supabase/tests/life_03_data.sql, docs/current/OS-L7.md.
Not: Sync jobs, UI.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
