# OS-L14 · Security centre and What it saw

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Life MCP · Status: open · Needs: OS-L6, OS-L16 · Assigned: —

Done = Settings › Connections and security: live session card, connections (revoke, suspend), entry points to site rules and Blocked for AI, What it saw (from `life_grant_uses`, later `life_browser_steps`), this phone, Stop all AI access behind the app lock; screenshots blocked on Android through `PlatformPort`.
Tests: e2e: Stop all from the iPad viewport ends grants (SQL assertion); a What it saw line for every call kind (U10).
Scope: src/features/security/**, tests, docs/current/OS-L14.md.
Not: Editing rules (OS-L19).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
