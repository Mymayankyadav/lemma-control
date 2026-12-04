# OS-L23 · Embeddings and blended memory search (L7)

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Memory · Status: open · Needs: OS-L8 · Assigned: —

Done = pgvector column and index on memories; a database webhook calls an Edge Function using Supabase's built-in `gte-small`; `life_search(kinds: memory)` blends text rank and similarity.
Tests: Function test with fixed vectors; ranking test.
Scope: supabase/migrations/**, supabase/functions/embed/**, the search query, tests, docs/current/OS-L23.md.
Not: Mail bodies.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
