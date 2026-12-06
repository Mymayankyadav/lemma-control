# OS-L37 · Crash plans and quick checks

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. Added by Control on 5 Dec 2026 on Mayank's word (plan 18 §B7).

## Specification (Control, 5 Dec 2026)

The exam sprint from Mayank's example, inside the book. Mock (lemma-control): `plan/mockups/v8/reader-crash.png`. Lemma builds a plan by itself from the contents and reading times; Claude can refine it and write quick checks through OS-L35.

Done = Behind `reader`: Make a crash plan on a book from the hours available or an end time, optionally linked to an exam on a Path (exam mode). Lemma builds at most 40 blocks from the contents and the Crash reading times (else Explained, else Original), most important first (sections with more theorems, and sections an exam names). The plan screen shows the time left, the blocks with their states, the current block, Skip and Replan (recompute from the time left and what was skipped). Quick checks: a block's check (written by Claude, or none) with one-choice, several-choice and short answers; a wrong answer shows the explanation and a link to the exact paragraph; answers are saved. Progress feeds the block state and the book's progress.
Tests: Unit tests for plan building (budget, order, replan after skips, limits); Playwright on phone and wide: a 2-hour plan from a fixture book, a check answered right and wrong, the paragraph link, Replan.
Scope: src/features/reader/plan/**, src/features/reader/read/Page.tsx, src/data/reader/types.ts, supabase/migrations/*_reader_02_plan_*.sql, tests, docs/current/OS-L37.md.
Not: Day plans and the calendar.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/18-browser-use-v2-and-reader.md`; decisions D21–D25 in `DECISIONS.md`.
- No new dependencies.
- Control, 6 Dec 2026, 20:50 UTC: answer to the scope request in PR #2017's hand-off. The Scope line above now adds three paths:
  - `src/features/reader/read/Page.tsx`, for the entry, navigation and progress wiring (Mayank approved it in the build chat);
  - `src/data/reader/types.ts`, for the optional per-block section and layer completion field;
  - one new migration `supabase/migrations/*_reader_02_plan_*.sql`.

  The migration must be additive (AGENTS.md Safety). It may compatibly replace `reader_blocks_valid` and `reader_plan_blocks`: older clients that send no section evidence keep working, and existing rows stay valid. Add the PR body lines `Replaces function: reader_blocks_valid (reviewer verified signature and behaviour)` and `Replaces function: reader_plan_blocks (reviewer verified signature and behaviour)`.

  Apply the prepared patch, merge `origin/main` (OS-L33 has merged), let CI run the SQL suite through `fast-gate`, and post Ready. Do at most one self-review round. Anything that does not block goes under "Notes for Harden".
