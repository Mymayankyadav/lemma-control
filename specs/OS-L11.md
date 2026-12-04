# OS-L11 · Today's Life card and `home_summary.life` (L6)

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Life data · Status: open · Needs: OS-L10 · Assigned: —

Done = `home_summary` gains a `life` key (compatible replacement; Money's key kept). Today shows the Life card (at most four rows) when `life` is on. Money's row moves into it once both are released, never shown twice.
Tests: SQL: both keys survive; e2e: Today stays within 3 API requests and 1,500 DOM nodes with Life on; the card has at most four rows.
Scope: supabase/migrations/** (function replacement), Today feature files, tests, docs/current/OS-L11.md.
Not: New data sources.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
