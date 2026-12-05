# OS-L37 · Crash plans and quick checks

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. Added by Control on 5 Dec 2026 on Mayank's word (plan 18 §B7).

## Specification (Control, 5 Dec 2026)

The exam sprint from Mayank's example, inside the book. Mock (lemma-control): `plan/mockups/v8/reader-crash.png`. Lemma builds a plan by itself from the contents and reading times; Claude can refine it and write quick checks through OS-L35.

Done = Behind `reader`: Make a crash plan on a book from the hours available or an end time, optionally linked to an exam on a Path (exam mode). Lemma builds at most 40 blocks from the contents and the Crash reading times (else Explained, else Original), most important first (sections with more theorems, and sections an exam names). The plan screen shows the time left, the blocks with their states, the current block, Skip and Replan (recompute from the time left and what was skipped). Quick checks: a block's check (written by Claude, or none) with one-choice, several-choice and short answers; a wrong answer shows the explanation and a link to the exact paragraph; answers are saved. Progress feeds the block state and the book's progress.
Tests: Unit tests for plan building (budget, order, replan after skips, limits); Playwright on phone and wide: a 2-hour plan from a fixture book, a check answered right and wrong, the paragraph link, Replan.
Scope: src/features/reader/plan/**, tests, docs/current/OS-L37.md.
Not: Day plans and the calendar.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Plan: `plan/18-browser-use-v2-and-reader.md`; decisions D21–D25 in `DECISIONS.md`.
- No new dependencies.
