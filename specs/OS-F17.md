# OS-F17 · Shared views, widget proposals and Tutor components

Repo: `lemma` · Lane: roadmap · wave 12 · priority 1 · 🔒 needs two approvals: yes

## Current state

Not started. A bundle (Control, 21 Dec 2026, on Mayank's word): it replaces one PR per member, so one builder session builds a whole chain at once instead of waiting for each parent to merge. Mayank: "I would suggest fusing dependencies into one build so that everything is built all at once". It fuses the wave-12 chain that had not started: the shared renderer, agent-proposed widgets and both Checkpoint Tutor tasks (`plan/wave12/`).

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F17 Shared views, widget proposals and Tutor components` and its body starts with `Task: OS-F17 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F17.

1. [OS-L79](OS-L79.md) · Render shared views for goals, runs and Tutor 🔒
2. [OS-L80](OS-L80.md) · Let an agent propose, test and revise widgets 🔒
3. [OS-L82](OS-L82.md) · Attach a versioned widget to a Checkpoint Tutor reply 🔒
4. [OS-L83](OS-L83.md) · Render interactive components inside Checkpoint Tutor 🔒

Needs from outside the bundle that are not done on 21 Dec 2026: OS-L78 (open, lemma #2207), OS-L75 (open, lemma #2215), OS-L76 (open, lemma #2222). Every other need of a member is done. The foreman computes the live list from the members; BOARD.md shows it.

## Done

Done = every member's Done, Tests and Out of scope lines, exactly as each member spec states them. The member specs are the authority; nothing is copied here, so nothing can drift. A missing member Done line or test blocks the whole bundle, as for any task (RULES.md rows 2 and 4).

Evidence for the bundle as a whole, recorded in `docs/current/OS-F17.md`: One layout tree rendered in the three hosts, one proposed widget tested and revised, and one versioned widget attached to a Tutor reply and used inside it, with its text equivalent. With the bundle's features off: Goals, runs and Tutor replies keep their plain text and built-in views.

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F17.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

## Order

1. **OS-L79.** The shared renderer for goals, runs and Tutor. It needs OS-L78 and OS-L75.
2. **OS-L80.** Agent-proposed widgets on OS-L79. It also needs OS-L76.
3. **OS-L82.** A versioned widget attached to a Checkpoint Tutor reply, on OS-L80.
4. **OS-L83.** Interactive components inside Checkpoint Tutor, on OS-L82 and OS-L79.

## Starting before those needs merge

When BOARD.md offers a stacked start, follow the order's stack line exactly (roles/BUILDER.md): start from the base branches it names, build against a need's spec for what its branch does not contain yet, and keep those calls behind one small adapter per need so the real code replaces them in one place. Never post Ready or add `ready` while a base is unmerged. Once every base has merged, take the base branch your order names (no rebase, no force-push), replace the adapters and re-run the tests. A member whose need has no code yet is built last.

## Flags

Flags are those the member specs name (`habitGoals`, `customViews` and the others from wave 12), in the default-off state and `true` in `betaDefaults`.

## Focused tests

One `Focused tests:` line in the PR body, listing the tests this PR adds or extends for its members. Each selector is a literal tracked path that core's runner accepts (vitest `tests/unit/**`, node `tests/mcp/**/*.test.mjs`, SQL runners `tests/mcp/sql/<name>.mjs`, deno `tests/mcp/**/*.test.ts`, Playwright `tests/e2e/**/*.spec.ts`).

## How to build this bundle

- A builder session lasts at most 6 hours (Mayank, 21 Dec 2026). Build the members in order. Commit and push when each member is complete, with its tests passing, so a later session never redoes it. Push work in progress at least once an hour as well: a PR with no push for an hour is offered to a continuation.
- If the session will end before the bundle is done: push, and write the hand-off note in the PR body naming the members that are complete, the member in progress, what is left in it and any failing test. The continuation finishes the rest in this same PR. Never split the bundle and never open a second PR.
- One or more commits per member, each message starting with the member ID (for example `OS-L79: …`). Every commit carries one `Agent: <your name>` trailer.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write `docs/current/<member>.md` for each member and `docs/current/OS-F17.md` for the bundle's evidence.
- A file several members change (`src/flags.ts`, `src/features/search/**`, `contracts/manifest.json`, `src/contracts/index.ts`) still gets one isolated block per member, in member order, so a reviewer can follow each part.
- Post Ready only when every member is complete.
- Review: the integration review reads this PR against every member spec and REVIEW.md. A blocking finding in any member blocks the bundle.

Scope: `docs/current/OS-F17.md`

Dependencies: none

## Owner check after merge

Open one goal view, approve one proposed widget after reading what it may read, and use one component inside a Tutor reply.

Each member's own check:

- OS-L79: see the member spec
- OS-L80: see the member spec
- OS-L82: see the member spec
- OS-L83: Open a checkpoint, adjust a value, add it to an existing draft, then disable widgets and confirm the reply remains readable.
