# OS-F18 · Goals and habits in Progress, connected to runs and views

Repo: `lemma` · Lane: roadmap · wave 12 · priority 1 · 🔒 needs two approvals: yes

## Current state

Not started. A bundle (Control, 21 Dec 2026, on Mayank's word): it replaces one PR per member, so one builder session builds a whole chain at once instead of waiting for each parent to merge. Mayank: "I would suggest fusing dependencies into one build so that everything is built all at once". It fuses the two wave-12 tasks that put goals in front of the owner and connect them (`plan/wave12/`).

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F18 Goals and habits in Progress, connected to runs and views` and its body starts with `Task: OS-F18 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F18.

1. [OS-L77](OS-L77.md) · Ship Goals and habits in Progress
2. [OS-L81](OS-L81.md) · Connect habits, workflow results and optional views 🔒

Needs from outside the bundle that are not done on 21 Dec 2026: OS-L76 (open, lemma #2222), OS-L80 (built in OS-F17), OS-L73 (open, lemma #2218). Every other need of a member is done. The foreman computes the live list from the members; BOARD.md shows it.

## Done

Done = every member's Done, Tests and Out of scope lines, exactly as each member spec states them. The member specs are the authority; nothing is copied here, so nothing can drift. A missing member Done line or test blocks the whole bundle, as for any task (RULES.md rows 2 and 4).

Evidence for the bundle as a whole, recorded in `docs/current/OS-F18.md`: One goal created, met and corrected in Progress, and one workflow result and one optional view linked to a habit. With the bundle's features off: Progress stays as it is, and habits work without a workflow or a custom view.

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F18.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

## Order

1. **OS-L77.** Goals and habits in Progress. It needs OS-L76.
2. **OS-L81.** Habits connected to workflow results and optional views, on OS-L77. It also needs OS-L80 (built in OS-F17) and OS-L73.

## Starting before those needs merge

When BOARD.md offers a stacked start, follow the order's stack line exactly (roles/BUILDER.md): start from the base branches it names, build against a need's spec for what its branch does not contain yet, and keep those calls behind one small adapter per need so the real code replaces them in one place. Never post Ready or add `ready` while a base is unmerged. Once every base has merged, take the base branch your order names (no rebase, no force-push), replace the adapters and re-run the tests. A member whose need has no code yet is built last.

## Flags

Flags are those the member specs name (`habitGoals`, `customViews` and the others from wave 12), in the default-off state and `true` in `betaDefaults`.

## Focused tests

One `Focused tests:` line in the PR body, listing the tests this PR adds or extends for its members. Each selector is a literal tracked path that core's runner accepts (vitest `tests/unit/**`, node `tests/mcp/**/*.test.mjs`, SQL runners `tests/mcp/sql/<name>.mjs`, deno `tests/mcp/**/*.test.ts`, Playwright `tests/e2e/**/*.spec.ts`).

## How to build this bundle

- A builder session lasts at most 6 hours (Mayank, 21 Dec 2026). Build the members in order. Commit and push when each member is complete, with its tests passing, so a later session never redoes it. Push work in progress at least once an hour as well: a PR with no push for an hour is offered to a continuation.
- If the session will end before the bundle is done: push, and write the hand-off note in the PR body naming the members that are complete, the member in progress, what is left in it and any failing test. The continuation finishes the rest in this same PR. Never split the bundle and never open a second PR.
- One or more commits per member, each message starting with the member ID (for example `OS-L77: …`). Every commit carries one `Agent: <your name>` trailer.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write `docs/current/<member>.md` for each member and `docs/current/OS-F18.md` for the bundle's evidence.
- A file several members change (`src/flags.ts`, `src/features/search/**`, `contracts/manifest.json`, `src/contracts/index.ts`) still gets one isolated block per member, in member order, so a reviewer can follow each part.
- Post Ready only when every member is complete.
- Review: the integration review reads this PR against every member spec and REVIEW.md. A blocking finding in any member blocks the bundle.

Scope: `docs/current/OS-F18.md`

Dependencies: none

## Owner check after merge

Create one goal, log against it and correct yesterday's entry; then link one routine's result to the habit.

Each member's own check:

- OS-L77: Create a goal in Progress, correct a day, inspect its explanation and hide it from Today.
- OS-L81: Attach one view to a goal and one to a run. Remove both and confirm history and controls remain.
