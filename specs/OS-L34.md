# OS-L34 · Textbook tools: search, highlights, bookmarks, notes and peeks

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. Added by Control on 5 Dec 2026 on Mayank's word (plan 18 §B6).

## Specification (Control, 5 Dec 2026)

What makes the reader a textbook and not a chat. Mock (lemma-control): `plan/mockups/v8/reader-navigate.png`.

Done = Behind `reader`: search in a book and across the library (section text, layers, page text and answers), where labels such as "Theorem 3.2" and "(4.12)" jump to their target and TeX matches after normalising spaces and braces, results grouped by section and highlighted in place; highlights in four colours, bookmarks and notes on any layer, anchored by quote so they survive a rewritten layer (re-anchored by the quote, flagged when it is gone); a Marks list per book filtered by kind and colour; contents with reading time per layer, progress and the state of each section (done, skimmed, reading, skipped); tap a reference to peek (a popover with the theorem, equation or figure; a side card on wide screens); Make a card from a highlight through Lemma's existing card proposal flow; export a book's marks as Markdown. A search function may come in a new additive migration.
Tests: Unit tests (anchoring and re-anchoring, label jumps, TeX normalisation, ranking); SQL tests for the search function; Playwright on phone and wide: search, highlight, bookmark, note, peek, make a card.
Scope: src/features/reader/tools/**, src/features/reader/read/**, supabase/migrations/*_reader_search_*.sql, tests, docs/current/OS-L34.md.
Not: Ask (OS-L36), plans (OS-L37).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/18-browser-use-v2-and-reader.md`; decisions D21–D25 in `DECISIONS.md`.
- In `src/features/reader/read/**` change only what places the tools.
- No new dependencies.
