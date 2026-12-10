# Bug hunt, 10 Dec 2026

Three ChatGPT bug-hunt chats reviewed the code on 10 Dec 2026, Owner's request. Each finding has a dossier, a portable regression test at its repository path and a suggested patch.

- `A/`: core backend and data (60 findings). The hunt pinned core `92641b5c`.
- `B/`: core web app, core CI scripts and the foreman (57 findings). Same core pin; lemma-control `1a705e88`.
- `C/`: Android and browser kit. Progress snapshot only (18 unverified leads); that chat was stopped by ChatGPT's filter.

## Control's check (10 Dec 2026, 09:00–09:45 UTC)

Control re-ran the regression tests against current main (core `714a303b`, lemma-control `bee3651`), not the pinned commits:

- B: all 41 core unit tests and all 15 foreman tests still fail on their reported assertions. B-009 (Playwright layout) was not re-run.
- A: all 44 Node tests still fail on their reported assertions (local PostgreSQL 16). The 16 Deno tests were not re-run; their cited files are unchanged on main since the hunt.

Only `supabase/functions/mcp/reader-pdf.ts` (A-057) changed on main after the pin, and A-057 still fails.

## Where each finding went

Core fixes are grouped into board tasks (one bug issue and one PR each); see `groups.md`. The 7 core CI-script findings (B-002, B-013, B-018, B-029, B-036, B-037, B-049) touch protected paths and go to a Control `rules:` PR. The 15 foreman findings are fixed by Control in this repository.

## Using a test

Copy `<hunt>/tests/<ID>/.` into a core checkout at its root, then run the command in the dossier (`<hunt>/findings/<ID>.md`). Hunt A's commands and database prerequisites are in `A/test-index.json` and `A/RUNNING.md`; hunt B's are in `B/evidence/regression-manifest.json`. The patches target the pinned commit; read each dossier's overlap notes before combining.
