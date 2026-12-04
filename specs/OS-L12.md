# OS-L12 · `life-sync`: Gmail index, YouTube, arXiv, GitHub

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Life data · Status: open · Needs: OS-L7, D8 · Assigned: —

Done = pg_cron Edge Function: Gmail `gmail.readonly` index rows (snippets of at most 200 characters with addresses and phone numbers redacted; seminars and deadlines extracted), YouTube public search cache, arXiv saved queries, GitHub activity; tokens in Vault; connect and disconnect in Settings › Integrations.
Tests: Recorded API fixtures; redaction tests; quota guard (YouTube's daily search limit).
Scope: supabase/functions/life-sync/**, integrations settings UI, tests, docs/current/OS-L12.md.
Not: Storing mail bodies, IMAP, Swiggy or Zomato.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
- Control, 5 Dec 2026: D8 decided all four sources (Gmail index, YouTube, arXiv, GitHub). Build and test against recorded fixtures; no live keys exist yet. docs/current/OS-L12.md lists exactly which secrets the Owner sets and where; until Google verifies the app, Gmail runs in Testing mode (listed test users, reconnect every 7 days).
