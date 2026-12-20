# OS-F15 · Agent plans, workflow inputs and reviewed runs

Repo: `lemma` · Lane: roadmap · wave 13 · priority 1 · 🔒 needs two approvals: yes

## Current state

Not started. A bundle (Control, 21 Dec 2026, on Mayank's word): it replaces one PR per member, so one builder session builds a whole chain at once instead of waiting for each parent to merge. Mayank: "I would suggest fusing dependencies into one build so that everything is built all at once". It is the core half of the plan's thin release "Hosted planning and Drive" (`plan/wave13/Lemma-Unified-Execution.md`, Thin releases and fallback); the native hand-off is A48.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F15 Agent plans, workflow inputs and reviewed runs` and its body starts with `Task: OS-F15 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F15.

1. [OS-L89](OS-L89.md) · Request a scoped plan from Codex or Claude Code 🔒
2. [OS-L92](OS-L92.md) · Connect an available agent session for faster pickup 🔒
3. [OS-L96](OS-L96.md) · Bind a task file to a workflow input 🔒
4. [OS-L91](OS-L91.md) · Resolve saved routines and launch a reviewed Drive run 🔒

Needs from outside the bundle that are not done on 21 Dec 2026: OS-L85 (built in OS-F12), OS-L94 (built in OS-F12), OS-L86 (built in OS-F12), OS-L73 (open, lemma #2218), OS-L74 (open, lemma #2216). Every other need of a member is done. The foreman computes the live list from the members; BOARD.md shows it.

## Done

Done = every member's Done, Tests and Out of scope lines, exactly as each member spec states them. The member specs are the authority; nothing is copied here, so nothing can drift. A missing member Done line or test blocks the whole bundle, as for any task (RULES.md rows 2 and 4).

Evidence for the bundle as a whole, recorded in `docs/current/OS-F15.md`: Scheduled or manual pickup tested by installation, approval denial, resume, stop, a stale version and no repeated checkout. With the bundle's features off: Local actions remain, a plan can be edited by hand, and an unverified pickup mode is not shown.

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F15.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

## Order

1. **OS-L89.** The request, waiting and plan screens, and the flag `actionBarAgents`.
2. **OS-L92.** Active pickup, only on an installation where a live probe passed. A missing proof keeps the mode off and is recorded; it does not block the bundle.
3. **OS-L96.** Bind a task file to a workflow input, with its access review.
4. **OS-L91.** Saved routines and one reviewed run, re-checking inputs through OS-L96. This member also needs OS-L73 and OS-L74.

## Starting before those needs merge

When BOARD.md offers a stacked start, follow the order's stack line exactly (roles/BUILDER.md): start from the base branches it names, build against a need's spec for what its branch does not contain yet, and keep those calls behind one small adapter per need so the real code replaces them in one place. Never post Ready or add `ready` while a base is unmerged. Once every base has merged, take the base branch your order names (no rebase, no force-push), replace the adapters and re-run the tests. A member whose need has no code yet is built last.

## Flags

This bundle registers `actionBarAgents` (OS-L89). Each is default off and `true` in `betaDefaults`, one isolated block in `src/flags.ts` per member, exactly as the member spec says. A member that registers no flag gates on the flags its own **Flags** line names.

## Focused tests

One line in the PR body: the union of the members' lines, in member order. Each selector is a literal tracked path.

`Focused tests: tests/unit/search/action-proposal.test.ts, tests/mcp/life/action-proposal.test.mjs, tests/mcp/sql/os-l89-proposal.mjs, tests/unit/search/action-pickup.test.ts, tests/mcp/life/action-pickup.test.mjs, tests/mcp/sql/os-l92-pickup.mjs, tests/unit/money-files/drive-input.test.ts, tests/e2e/money-files/drive-input.spec.ts, tests/unit/search/action-workflow.test.tsx, tests/unit/workflows/os-l73-runs.test.tsx`

## How to build this bundle

- A builder session lasts at most 6 hours (Mayank, 21 Dec 2026). Build the members in order. Commit and push when each member is complete, with its tests passing, so a later session never redoes it. Push work in progress at least once an hour as well: a PR with no push for an hour is offered to a continuation.
- If the session will end before the bundle is done: push, and write the hand-off note in the PR body naming the members that are complete, the member in progress, what is left in it and any failing test. The continuation finishes the rest in this same PR. Never split the bundle and never open a second PR.
- One or more commits per member, each message starting with the member ID (for example `OS-L89: …`). Every commit carries one `Agent: <your name>` trailer.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write `docs/current/<member>.md` for each member and `docs/current/OS-F15.md` for the bundle's evidence.
- A file several members change (`src/flags.ts`, `src/features/search/**`, `contracts/manifest.json`, `src/contracts/index.ts`) still gets one isolated block per member, in member order, so a reviewer can follow each part.
- `plan/wave13/UI.md` and `plan/wave13/acceptance-vectors.json` apply to every member as its spec says.
- Post Ready only when every member is complete.
- Review: the integration review reads this PR against every member spec and REVIEW.md. A blocking finding in any member blocks the bundle.

Scope: `docs/current/OS-F15.md`

Dependencies: none

## Owner check after merge

Send one request to a workspace and cancel another, bind a file to a routine's input, and start one reviewed run and stop it; check that nothing was sent before `Send request`.

Each member's own check:

- OS-L89: Inspect exactly what the chosen workspace will receive. Cancel and verify a late answer cannot navigate.
- OS-L92: Disconnect the workspace while a question waits and finish a local action without losing the request.
- OS-L96: Select the wrong input, correct it, then revoke before the next read.
- OS-L91: Open one saved routine, return from the run page and stop it. Confirm no second run or order.
