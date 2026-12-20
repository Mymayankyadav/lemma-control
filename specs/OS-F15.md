# OS-F15 · Shared views, widget proposals, Tutor components, and goals and habits in Progress

Repo: `lemma` · Lane: roadmap · wave 12 · priority 1 · 🔒 needs two approvals: yes

## Current state

Not started. A fused build in a stack (line B, level 5; Control, 21 Dec 2026, on Mayank's word). It replaces one PR per member, and it starts on the branch of the build below instead of waiting for that build to merge. Mayank: "I would suggest fusing dependencies into one build so that everything is built all at once". It fuses the six wave-12 core tasks that had not started: the shared renderer, agent-proposed widgets, both Checkpoint Tutor tasks, and goals and habits in Progress with their connections (`plan/wave12/`).

## Stack

This section decides where the build starts, what it merges and when it lands. Where the stacked-start line of a prompt or an order differs (it was written for PRs against `main`), follow this section; where it says `main`, read `integration/lemma`. Rule: RULES.md row 20, a task that builds on another branches from it and lands after it. Mayank, 21 Dec 2026: "See once I start the agent everything has to built we can't wait for some other things to get merged we can stack the pr so that building one build the other one the stack rather than waiting for merge". The whole stack, with every branch: `plan/wave13/STACK.md`.

- **Start now.** Do not wait for OS-L76 to be finished, Ready or landed. `task/OS-L76-goal-rules` exists today: it is the branch of OS-L76 (lemma #2222), the top of the open wave-12 stack, and it carries OS-L75, OS-L73, OS-L78 and OS-L76.
- **Branch**: exactly `task/OS-F15-shared-views-goals`, started from `task/OS-L76-goal-rules` (`git fetch origin task/OS-L76-goal-rules`, then branch from `FETCH_HEAD`).
- **PR**: open it within 10 minutes against `task/OS-L76-goal-rules`. Not against `main`, and not against `integration/lemma` until the build below has landed.
- **What the base does not hold yet**: build against the member specs of the builds below, exactly as written, and keep those calls behind one small adapter per need. Replace each adapter with the real code when it arrives. A member whose need has no code yet is built last.
- **Keep the base in**: whenever `task/OS-L76-goal-rules` has new commits, and before you stop, merge it (`git fetch origin task/OS-L76-goal-rules && git merge FETCH_HEAD`; no rebase, no force-push). The preview needs this branch to contain its base's current head.
- **Checks while stacked**: `scope` and `fast-gate` are skipped on a PR whose base is a task branch. `preview-scope` checks that the changed paths, compared with the base, are inside this bundle's Scope, and `core-preview` runs the focused tests of every level of the stack on the pushed head. Keep both green.
- **When the bundle is complete and the base is still a task branch**: push, add the line `Waiting for base: #<PR of the build below>` to the PR body and go on to the next build in `plan/wave13/STACK.md`. No `ready` label and no Ready yet.
- **Landing**: when the build below has landed in `integration/lemma`, retarget this PR to `integration/lemma` (GitHub does it by itself if the lower branch was deleted), merge `origin/integration/lemma` into the branch (no rebase, no force-push), remove the `Waiting for base` line, re-run the focused tests, push, then add `ready` and post Ready. A continuation does this if your session has ended.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F15 Shared views, widget proposals, Tutor components, and goals and habits in Progress` and its body starts with `Task: OS-F15 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F15.

1. [OS-L79](OS-L79.md) · Render shared views for goals, runs and Tutor 🔒
2. [OS-L80](OS-L80.md) · Let an agent propose, test and revise widgets 🔒
3. [OS-L82](OS-L82.md) · Attach a versioned widget to a Checkpoint Tutor reply 🔒
4. [OS-L83](OS-L83.md) · Render interactive components inside Checkpoint Tutor 🔒
5. [OS-L77](OS-L77.md) · Ship Goals and habits in Progress
6. [OS-L81](OS-L81.md) · Connect habits, workflow results and optional views 🔒

Needs from outside the bundle that have not landed on 21 Dec 2026: OS-L78 (open, lemma #2207), OS-L75 (open, lemma #2215), OS-L76 (open, lemma #2222), OS-L73 (open, lemma #2218). Every other need of a member is done. None of them is waited for: the **Stack** section says which branch carries each. The foreman computes the live list from the members; BOARD.md shows it.

## Done

Done = every member's Done, Tests and Out of scope lines, exactly as each member spec states them. The member specs are the authority; nothing is copied here, so nothing can drift. A missing member Done line or test blocks the whole bundle, as for any task (RULES.md rows 2 and 4).

Evidence for the bundle as a whole, recorded in `docs/current/OS-F15.md`: One layout tree rendered in the three hosts, one proposed widget tested and revised, one versioned widget attached to a Tutor reply and used inside it with its text equivalent, one goal created, met and corrected in Progress, and one workflow result and one optional view linked to a habit. With the bundle's features off: Goals, runs and Tutor replies keep their plain text and built-in views, Progress stays as it is, and habits work without a workflow or a custom view.

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F15.md`. `scope`, the preview and the gate enforce exactly that union (board/tasks.json).

## Order

1. **OS-L79.** The shared renderer for goals, runs and Tutor. It needs OS-L78 and OS-L75, both in the base.
2. **OS-L80.** Agent-proposed widgets on OS-L79. It also needs OS-L76, in the base.
3. **OS-L82.** A versioned widget attached to a Checkpoint Tutor reply, on OS-L80, and the flag `tutorWidgets`.
4. **OS-L83.** Interactive components inside Checkpoint Tutor, on OS-L82 and OS-L79.
5. **OS-L77.** Goals and habits in Progress. It needs OS-L76, in the base. It does not need the four members above, so a second subagent can build it beside them.
6. **OS-L81.** Habits connected to workflow results and optional views, on OS-L77 and OS-L80. It also needs OS-L73, in the base.

## Flags

OS-L82 registers `tutorWidgets`. The other members gate on the wave-12 flags their specs name (`habitGoals`, `customViews`, `workflows`), which the base already registers. Every flag is default off and `true` in `betaDefaults`.

## Focused tests

The PR body carries exactly one `Focused tests:` line from the first push. A path that is not in the pushed tree fails the preview of this PR and of every PR above it, so the line starts as `Focused tests: tests/unit/flags.test.ts` (a test that exists today) and grows as each test file is pushed. When the bundle is complete the line lists every test this PR adds or extends for its members. Each selector is a literal tracked path that core's runner accepts (vitest `tests/unit/**`, node `tests/mcp/**/*.test.mjs`, SQL runners `tests/mcp/sql/<name>.mjs`, deno `tests/mcp/**/*.test.ts`, Playwright `tests/e2e/**/*.spec.ts`).

## How to build this bundle

- A builder session lasts at most 6 hours (Mayank, 21 Dec 2026). Build the members in order. Commit and push when each member is complete, with its tests passing, so a later session never redoes it. Push work in progress at least once an hour as well: a PR with no push for an hour is offered to a continuation.
- When this bundle is complete, do not wait for it to land: take the next build in `plan/wave13/STACK.md`.
- If the session will end before the bundle is done: push, and write the hand-off note in the PR body naming the members that are complete, the member in progress, what is left in it and any failing test. The continuation finishes the rest in this same PR. Never split the bundle and never open a second PR.
- One or more commits per member, each message starting with the member ID (for example `OS-L79: …`). Every commit carries one `Agent: <your name>` trailer.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write `docs/current/<member>.md` for each member and `docs/current/OS-F15.md` for the bundle's evidence.
- A file several members change (`src/flags.ts`, `src/features/search/**`, `contracts/manifest.json`, `src/contracts/index.ts`) still gets one isolated block per member, in member order, so a reviewer can follow each part. The same files change in the builds below: when a merge of the base conflicts there, keep both sides' blocks.
- Post Ready only when every member is complete and the **Stack** section's landing step is done.
- Review: the integration review reads this PR against every member spec and REVIEW.md. A blocking finding in any member blocks the bundle.

Scope: `docs/current/OS-F15.md`

Dependencies: none

## Owner check after merge

Open one goal view, approve one proposed widget after reading what it may read, and use one component inside a Tutor reply; then create one goal, log against it, correct yesterday's entry and link one routine's result to the habit.

Each member's own check:

- OS-L79: see the member spec
- OS-L80: see the member spec
- OS-L82: see the member spec
- OS-L83: Open a checkpoint, adjust a value, add it to an existing draft, then disable widgets and confirm the reply remains readable.
- OS-L77: Create a goal in Progress, correct a day, inspect its explanation and hide it from Today.
- OS-L81: Attach one view to a goal and one to a run. Remove both and confirm history and controls remain.
