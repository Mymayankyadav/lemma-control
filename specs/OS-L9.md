# OS-L9 · Migration L5 and the capture endpoint

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Life data · Status: open · Needs: OS-L6 · Assigned: —

Done = `life_health_daily`, `life_usage_daily`, `life_capture_tokens`. Edge Function `capture` takes text, a URL or a file with a hashed per-device token and creates an Inbox capture item; Settings lists and revokes tokens; docs include the Apple Shortcut.
Tests: SQL; function tests for hashing, revocation and size limits; e2e for the Settings list.
Scope: supabase/migrations/**, supabase/functions/capture/**, the Settings section, tests, docs/current/OS-L9.md, docs/guide shortcut page.
Not: Health or usage collection.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
