# OS-L16 · Life MCP profile: read tools, propose, access 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Life MCP · Status: open · Needs: OS-L15, OS-L7, OS-L8 · Assigned: —

Done = `/mcp/life` speaks MCP 2026-07-28 (stateless, `server/discover`, `ttlMs`, sorted tools) and 2025-11-25. Tools: `life_context`, `life_search`, `life_get`, `propose`, `access(status, stop)`. Tokens validated including `iss`; grants checked inside the serving transaction; one audit row per call.
Tests: tests/mcp/life: `tools/list` at most 8,000 characters, strict schemas, every error code, RLS refuses OAuth tokens on tables, audit before result.
Scope: supabase/functions/mcp/life-profile.ts and helpers, tests/mcp/life/**, docs/current/OS-L16.md, docs/guide connector setup (with the "Lemma Drive" project advice).
Not: `lookup`, browser tools.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
