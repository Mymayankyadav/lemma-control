# OS-L35 · Claude reads along: reader tools in the Lemma connector 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started. Added by Control on 5 Dec 2026 on Mayank's word (plan 18 §B4).

## Specification (Control, 5 Dec 2026)

Decision D25: a Claude chat with the Lemma connector reads along. Model it on the tutor connector (`supabase/functions/mcp/tutor-connector.ts`, the `tutor_connector_command` RPC and `_shared/tutor-connector.ts`): the same grant hash, claim, renew and reply with expectedVersion and operationId, a 25-second wait for the next event and a 10-minute listening window. Lemma makes no paid AI call.

Done = In the Lemma MCP (study tools; the life profile is unchanged): reads `get(what=reader_books)` (books with progress and layer coverage), `get(what=reader_book, id)` (section tree with ids, labels, pages, minutes, layers present, the reader's position and mark counts), `get(what=reader_section, id, layer)` (blocks as Markdown with TeX, figures and page numbers; for maths-heavy PDF pages the instructions point to `read_pages` with page images), `get(what=reader_marks, id)` and `get(what=reader_position, id)`; study commands (operationId, expectedVersion, undo) `reader_layers` set and clear (Explained or Crash for a section; refs must name pages or sections that exist), `reader_figures` create, update and delete (spec v1 validated with the same rules and fixtures as OS-L31; a refusal names the field), `reader_checks` create, and `reader_plans` create and update; read-along handoffs: Lemma creates a reader handoff with a grant (OS-L36), `get(what=reader_next, id)` waits up to 25 seconds for the next event (a question on a passage, explain, example, visualise, quiz me, or the reader moving to another section), and `reader_turns` claim, renew and reply (Markdown with TeX, optional figure spec, optional quick check, refs). The instructions given to the model are short and factual: cite pages or sections, never invent page numbers, say when unsure, keep Crash to about a tenth of the original. An additive migration adds the connector RPCs (grant hash like the tutor's, owner checks, provenance per AGENTS.md Safety). Selftest and smoke cover the new tools within the existing limits.
Tests: SQL tests for the RPCs (claim races, expired claims, wrong grant, owner isolation); MCP unit tests for every read and command (limits, validation errors, refs that do not exist); the figure fixtures accepted and refused exactly as in OS-L31; a scripted read-along: ask, next, claim, reply, and the answer visible to the app's read.
Scope: supabase/functions/mcp/reader-*.ts, supabase/functions/mcp/tools/study.ts, supabase/functions/mcp/tools/registry.ts, supabase/functions/mcp/rules.ts, supabase/functions/mcp/server.ts, supabase/functions/mcp/index.ts, supabase/functions/_shared/reader-*.ts, supabase/migrations/*_reader_connector_*.sql, tests, docs/current/OS-L35.md.
Not: Lemma's asking UI (OS-L36); any paid AI call from Lemma.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/18-browser-use-v2-and-reader.md`; decisions D21–D25 in `DECISIONS.md`.
- No new dependencies.
