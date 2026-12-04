# OS-L18 · `browser_read`, `browser_act` and Drive requests 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Drive · Status: open · Needs: OS-L16, OS-L17, B14 on canary · Assigned: —

Done = `browser_read` (attach, next, snapshot, tabs, history) and `browser_act` (up to five steps) relay through device commands with 20 s and 25 s waits. `access(request, drive|watch)` creates a request and sends FCM `drive_request`. Attach codes are single-use and expire after 5 minutes. Step budgets. Audit rows written in the releasing transaction.
Tests: tests/mcp with a fake phone: `done`, `refused`, `waiting_for_owner`, `handed_over`, `paused`, `stale_ref`; attach expiry and reuse; Stop mid-session.
Scope: supabase/functions/mcp/browser-*.ts, the push function's message kinds, tests, docs/current/OS-L18.md. Schemas from `templates/contracts/life-tools.schema.json`.
Not: Rule decisions (the phone makes them).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
