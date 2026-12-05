# OS-F4 · Browser tools and lookup in MCP 🔒

Repo: `lemma` · Lane: roadmap · 🔒 needs two approvals: yes (OS-L18 is 🔒)

## Current state

Parked: folded into OS-F3 (Control, 5 Dec 2026, for the 8 Dec beta). Its members OS-L18 and OS-L21 are built in the OS-F3 PR; do not open a PR for OS-F4.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F4 Browser tools and lookup in MCP 🔒` and its body starts with `Task: OS-F4 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F4.

1. OS-L18 · `browser_read`, `browser_act` and Drive requests 🔒: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L18.md
2. OS-L21 · `lookup` and lookup windows: https://github.com/Mymayankyadav/lemma-control/blob/main/specs/OS-L21.md

Needs (from outside the bundle, all merged before this starts): OS-L16, OS-L17, B14, A11.

## Done

Done = every member's Done, Tests and Not lines, exactly as each member spec states them (copied below; the member spec wins if they differ). A missing member Done line or test blocks the whole bundle, as for any task (RULES.md row 4).

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F4.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

Order: OS-L18 (browser_read, browser_act, Drive requests), then OS-L21 (`lookup` and lookup windows), which reuses OS-L18's device-command relay.

## How to build a bundle

- One commit or more per member, each message starting with the member ID (for example `OS-L18: …`), so reviewers can follow the parts. Every commit carries `Agent: <your name>`.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write one `docs/current/<member>.md` note per member that changes what exists.
- New features stay behind their flags in the default-off state (Build stage), exactly as each member spec names them, and each new flag is `true` in `betaDefaults` in `src/flags.ts` so beta testing devices see it (DECISIONS.md BETA-FLAGS).
- Post Ready only when every member is complete. If your session ends first: push, and write the hand-off note naming the members that are complete and the next one to build; the continuation finishes the rest in this same PR.
- Reviewers: review against every member spec and REVIEW.md. A blocking finding in any member is a blocking finding for the bundle.

## Members

### OS-L18 · `browser_read`, `browser_act` and Drive requests 🔒

Done = `browser_read` (attach, next, snapshot, tabs, history) and `browser_act` (up to five steps) relay through device commands with 20 s and 25 s waits. `access(request, drive|watch)` creates a request and sends FCM `drive_request`. Attach codes are single-use and expire after 5 minutes. Step budgets. Audit rows written in the releasing transaction.

Tests: tests/mcp with a fake phone: `done`, `refused`, `waiting_for_owner`, `handed_over`, `paused`, `stale_ref`; attach expiry and reuse; Stop mid-session.

Paths (member Scope): supabase/functions/mcp/browser-*.ts, the push function's message kinds, tests, docs/current/OS-L18.md. Schemas from `templates/contracts/life-tools.schema.json`.

Not: Rule decisions (the phone makes them).

### OS-L21 · `lookup` and lookup windows

Done = MCP `lookup` with sources from `access(status)`; `access(request, lookup)`; approvals through FCM; task handles for slow lookups; budgets.

Tests: tests/mcp with a fake phone: approval timeout, unknown recipe, untrusted envelope present.

Paths (member Scope): supabase/functions/mcp/lookup.ts, tests, docs/current/OS-L21.md.

Not: Recipes (`lemma-private`).

## Notes

- Rules: `RULES.md`. Builder protocol: `roles/BUILDER.md`. Review rubric: `REVIEW.md`.
- Dependencies: only those named in a member spec or approved in `DECISIONS.md` (D5).
