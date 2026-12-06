# OS-L29 · Reader data and commands 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes

## Current state

Not started. Added by Control on 5 Dec 2026 on Mayank's word (plan 18 §B9).

## Specification (Control, 5 Dec 2026)

The reader extends Lemma's sources (`public.sources`, `public.source_pages`, created in `20261029164215_lemma_tables.sql`): a source becomes a book when it is first structured. Every user edit goes through Lemma's command registry and action log like the study commands (DB-2: operationId, expectedVersion, undo and redo), so the app and Claude (OS-L35) write the same way.

Done = One additive migration (`supabase/migrations/<timestamp>_reader_01_books.sql`) creates owner-only tables with RLS like `sources` (owner = `auth.uid()`; composite foreign keys on `(user_id, …)` as `source_pages` does), and revokes `insert, update, delete, truncate` from `anon, authenticated` on every table that browsers must change only through commands (AGENTS.md Safety, bug #1094):
`reader_sections` (structure: id, source_id, parent_id, ord, kind in part, chapter, section, subsection, theorem, definition, lemma, proposition, corollary, proof, example, exercise, remark, figure, equation, other; label such as "4.4", "Theorem 3.2" or "(4.12)"; title; page_from and page_to for PDFs; anchor such as a LaTeX label; body, the original text as Markdown with TeX, at most 60 000 characters; words; minutes per layer; structure_version), `reader_layers` (section_id, layer explained or crash, body Markdown with TeX at most 40 000 characters, refs to the pages or sections it cites (at least one), author claude or owner, the reader handoff that wrote it, stale when the section's structure changes, version; one row per section and layer), `reader_marks` (highlight, bookmark or note; layer; colour yellow, pink, green or blue; a quote anchor {exact ≤ 500, prefix ≤ 64, suffix ≤ 64, optional offsets and page}; note ≤ 4 000), `reader_positions` (one per book: section, layer, anchor) and `reader_progress` (per section and layer: unread, reading, skimmed, done or skipped, and seconds read), `reader_figures` (section, anchor, spec as jsonb ≤ 64 KB, caption, author, version), `reader_checks` (quick checks: 1–10 questions {id, kind mcq, msq or short, prompt, 2–8 options, answer, explanation, anchor of the paragraph it tests}, for a section or a plan block) with `reader_check_answers`, `reader_plans` (crash plans: goal exam or skim, ends_at, minutes, 1–40 blocks {id, title, section ids, minutes, check id, state todo, doing, done or skipped}, optional link to an existing exam), and `reader_turns` (questions and answers pinned to a passage: section, layer, anchor, question ≤ 4 000, state waiting, claimed, answered or cancelled, answer Markdown with TeX ≤ 20 000, answer refs, optional figure and check; the connector RPCs come in OS-L35). Generated `tsvector` columns with GIN indexes on section bodies, layer bodies and turn answers, for OS-L34's search.
Commands registered for each resource (structure replace for a source as one atomic new structure_version that keeps marks by their quote anchors; layer set and clear; mark create, update and delete; position set; progress set; figure create, update and delete; check create and answer; plan create, update and delete; turn ask and cancel), each idempotent by operationId and checked by expectedVersion, and reversible with the existing undo except positions and progress (documented). Command functions follow AGENTS.md Safety for the provenance settings (bug #1051).
`src/data/reader.ts` (or `src/data/reader/**`) gives typed reads and command calls for all of this. `src/flags.ts` gains `reader` (default false, true in `betaDefaults`, BETA-FLAGS); nothing reads it yet.
Tests: SQL tests (`tests/mcp/sql/reader-*.mjs`, PGlite like the others): owner isolation and RLS for every table, direct writes refused where revoked, each command's idempotency, version conflict, limits and undo/redo, structure replace keeping marks; unit tests for `src/data/reader*`.
Scope: supabase/migrations/*_reader_*.sql, src/data/reader.ts, src/data/reader/**, src/flags.ts, tests, docs/current/OS-L29.md.
Not: UI, structure building (OS-L30), the connector RPCs and MCP tools (OS-L35).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/18-browser-use-v2-and-reader.md`; decisions D21–D25 in `DECISIONS.md`.
- Additive migration rules apply (AGENTS.md Safety, `scope` MIGRATION-ADDITIVE): only create things; this migration deploys to production on merge.
- No new dependencies.
- Control triage, 6 Dec 2026, 03:20 UTC (after 3 rounds; cap now 5): round 3 ended with `Approve` from `R-OS-L29-54a675f-2` on `3412885`. The other reviewer pushed fixes there, so it cannot approve. OS-L29 is 🔒 and needs two approvals on one head. Its `fast-gate` fails only on S0 incident #2004, fixed on core `main` by rules: PR #2008. As the incident rules say, the continuation updates from `main` once `main` is green, changes nothing else, and posts Ready. Fresh reviewers then review that head; the round-3 fixes and their regressions already have one independent pass.
