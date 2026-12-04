# OS-L20 · Migration L9, collections and memory categories

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started.

## Original specification (plan of 1 December 2026)

Stage: Drive · Status: open · Needs: OS-L8, OS-L17 · Assigned: —

Done = `life_collections`, `life_collection_rows`, `memory_categories`, `memories.category_id`; `collection` proposals in the Inbox; Life › Web lists collections with CSV export; Life › Memory groups by category with "Chats can read this".
Tests: SQL; e2e for saving a collection and turning a category's AI access off; `life_search(category)` respects it.
Scope: supabase/migrations/**, src/features/life/web/**, src/features/life/memory/**, the MCP search filter, tests, docs/current/OS-L20.md.
Not: Memory signals on the phone (B21).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- The original wording "needs your review" or "Owner `rules:` PR" is replaced by RULES.md: 🔒 tasks get two independent reviews; protected paths are Control-lane.
- Dependencies: only those named in this spec or approved in `DECISIONS.md` (D5).
