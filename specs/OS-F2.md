# OS-F2 · Life hub and Today's Life card

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: no

## Current state

Not started. A bundle (Control, 5 Dec 2026, for the beta): it replaces one PR per member.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F2 Life hub and Today's Life card` and its body starts with `Task: OS-F2 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F2.

1. OS-L10 · Life hub behind `life`: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L10.md
2. OS-L11 · Today's Life card and `home_summary.life` (L6): https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L11.md

Needs (from outside the bundle, all merged before this starts): OS-L7, OS-L8.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F2.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

OS-L11 replaces `home_summary` compatibly: put `Replaces function: home_summary (reviewer verified signature and behaviour)` in the PR body (AGENTS.md Safety).

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `OS-L10: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- New features stay behind their flags in the default-off state (Build stage), exactly as each member spec names them, and each new flag is `true` in `betaDefaults` in `src/flags.ts` so beta testing devices see it (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### OS-L10 · Life hub behind `life`

Done = Life hub with Activity · Mail · Money · Web · Memory, live and demo adapters, empty states and Needs-you items as in `13-screens.md` (2, 12, 15). The Money tab opens the existing Money screen.

Tests: e2e per tab with demo data; release-audit checks (320 px at 200 % text, contrast); adapter unit tests.

Paths (member Scope): src/features/life/**, src/data/life/**, src/flags.ts (`life: false`), tests, docs/current/OS-L10.md.

Not: Navigation (OS-L13), MCP, Today.

### OS-L11 · Today's Life card and `home_summary.life` (L6)

Done = `home_summary` gains a `life` key (compatible replacement; Money's key kept). Today shows the Life card (at most four rows) when `life` is on. Money's row moves into it once both are released, never shown twice.

Tests: SQL: both keys survive; e2e: Today stays within 3 API requests and 1,500 DOM nodes with Life on; the card has at most four rows.

Paths (member Scope): supabase/migrations/** (function replacement), Today feature files, tests, docs/current/OS-L11.md.

Not: New data sources.

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
