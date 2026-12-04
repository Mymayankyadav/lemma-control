# OS-L8 · Migration L4: memories, life proposals, Inbox superset

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Life data · Status: open · Needs: OS-L6 · Assigned: —

Done = `memories`, `life_proposals`, and `inbox_items_v` replaced by a compatible superset of study, money and life rows. The PR carries "Replaces view: inbox_items_v (compatible superset; reviewer verified)".
Tests: SQL: study and money rows unchanged in the view; existing Inbox e2e unchanged; life rows appear.
Scope: supabase/migrations/**, docs/v6/capability-registry/**, supabase/tests/life_04_memory_inbox.sql, Inbox adapter types, docs/current/OS-L8.md.
Not: Memory UI, embeddings.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
