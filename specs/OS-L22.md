# OS-L22 · Swiggy and Zomato read-only proxy (only if O4 says yes)

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Unattended · Status: blocked · Needs: O4 · Assigned: —

Done = `life-sync` connects as an MCP client, compares `tools/list` with an allowlist of read tools by exact name and schema, refuses anything else, and turns results into `lookup` items.
Tests: Recorded tool lists (a changed tool is refused); result normalisation.
Scope: supabase/functions/life-sync/mcp-proxy/**, tests, docs/current/OS-L22.md.
Not: Cart or order tools, ever.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
