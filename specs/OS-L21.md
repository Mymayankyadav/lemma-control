# OS-L21 · `lookup` and lookup windows

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Unattended · Status: open · Needs: OS-L18, A11 · Assigned: —

Done = MCP `lookup` with sources from `access(status)`; `access(request, lookup)`; approvals through FCM; task handles for slow lookups; budgets.
Tests: tests/mcp with a fake phone: approval timeout, unknown recipe, untrusted envelope present.
Scope: supabase/functions/mcp/lookup.ts, tests, docs/current/OS-L21.md.
Not: Recipes (`lemma-private`).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
