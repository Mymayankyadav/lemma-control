# OS-F14 · Files into Study, workflows and Money, and agent plans with active pickup

Repo: `lemma` · Lane: roadmap · wave 13 · priority 1 · 🔒 needs two approvals: yes

## Current state

Not started. A fused build in a stack (line A, level 3; Control, 21 Dec 2026, on Mayank's word). It replaces one PR per member, and it starts on the branch of the build below instead of waiting for that build to merge. Mayank: "I would suggest fusing dependencies into one build so that everything is built all at once". It is the core part of the plan's thin release "Shared files" (OS-L95, OS-L96, OS-L97) and the first half of "Hosted planning and Drive" (OS-L89, OS-L92) (`plan/wave13/Lemma-Unified-Execution.md`, Thin releases and fallback). The reviewed run (OS-L91) is built in OS-F16, the Android share in A49 and the native hand-off in A48.

## Stack

This section decides where the build starts, what it merges and when it lands. Where the stacked-start line of a prompt or an order differs (it was written for PRs against `main`), follow this section; where it says `main`, read `integration/lemma`. Rule: RULES.md row 20, a task that builds on another branches from it and lands after it. Mayank, 21 Dec 2026: "See once I start the agent everything has to built we can't wait for some other things to get merged we can stack the pr so that building one build the other one the stack rather than waiting for merge". The whole stack, with every branch: `plan/wave13/STACK.md`.

- **Start now.** Do not wait for OS-F13 to be finished, Ready or landed. `task/OS-F13-money-home` exists from the minute OS-F13's PR is open, even while it holds one commit. If it does not exist, OS-F13 has not been claimed: take OS-F13 first.
- **Branch**: exactly `task/OS-F14-files-plans`, started from `task/OS-F13-money-home` (`git fetch origin task/OS-F13-money-home`, then branch from `FETCH_HEAD`).
- **PR**: open it within 10 minutes against `task/OS-F13-money-home`. Not against `main`, and not against `integration/lemma` until the build below has landed.
- **What the base does not hold yet**: build against the member specs of the builds below, exactly as written, and keep those calls behind one small adapter per need. Replace each adapter with the real code when it arrives. A member whose need has no code yet is built last.
- **Keep the base in**: whenever `task/OS-F13-money-home` has new commits, and before you stop, merge it (`git fetch origin task/OS-F13-money-home && git merge FETCH_HEAD`; no rebase, no force-push). The preview needs this branch to contain its base's current head.
- **Checks while stacked**: `scope` and `fast-gate` are skipped on a PR whose base is a task branch. `preview-scope` checks that the changed paths, compared with the base, are inside this bundle's Scope, and `core-preview` runs the focused tests of every level of the stack on the pushed head. Keep both green.
- **When the bundle is complete and the base is still a task branch**: push, add the line `Waiting for base: #<PR of the build below>` to the PR body and go on to the next build in `plan/wave13/STACK.md`. No `ready` label and no Ready yet.
- **Landing**: when the build below has landed in `integration/lemma`, retarget this PR to `integration/lemma` (GitHub does it by itself if the lower branch was deleted), merge `origin/integration/lemma` into the branch (no rebase, no force-push), remove the `Waiting for base` line, re-run the focused tests, push, then add `ready` and post Ready. A continuation does this if your session has ended.
- **Above this build**: OS-F16 starts from `task/OS-F14-files-plans`. Push early and often so it can.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F14 Files into Study, workflows and Money, and agent plans with active pickup` and its body starts with `Task: OS-F14 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F14.

1. [OS-L95](OS-L95.md) · Start one study path from selected sources
2. [OS-L96](OS-L96.md) · Bind a task file to a workflow input 🔒
3. [OS-L97](OS-L97.md) · Review a payment or check a balance 🔒
4. [OS-L89](OS-L89.md) · Request a scoped plan from Codex or Claude Code 🔒
5. [OS-L92](OS-L92.md) · Connect an available agent session for faster pickup 🔒

Needs from outside the bundle that have not landed on 21 Dec 2026: OS-L94 (built in OS-F12), OS-L98 (built in OS-F13), OS-L85 (built in OS-F12). Every other need of a member is done. None of them is waited for: the **Stack** section says which branch carries each. The foreman computes the live list from the members; BOARD.md shows it.

## Done

Done = every member's Done, Tests and Out of scope lines, exactly as each member spec states them. The member specs are the authority; nothing is copied here, so nothing can drift. A missing member Done line or test blocks the whole bundle, as for any task (RULES.md rows 2 and 4).

Evidence for the bundle as a whole, recorded in `docs/current/OS-F14.md`: One path or expense from shared files, a separate balance observation, permission loss handled without losing the draft, one file bound to a workflow input with its access review, and one request planned, edited and cancelled, with pickup tested by installation. With the bundle's features off: Manual entry and the existing source upload stay available, a selected file can be revoked, local actions remain, a plan can be edited by hand, and an unverified pickup mode is not shown.

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F14.md`. `scope`, the preview and the gate enforce exactly that union (board/tasks.json).

## Order

1. **OS-L95.** New path from the selected sources. It needs only OS-L94's intake (OS-F12).
2. **OS-L96.** Bind a task file to a workflow input, with its access review. It needs OS-L94's intake.
3. **OS-L97.** Review payment and Check balance, and the flag `moneyEvidence`. It needs OS-L94's intake and OS-L98's Money root (OS-F13) for the return path.
4. **OS-L89.** The request, waiting and plan screens, and the flag `actionBarAgents`, on OS-L85's registry (OS-F12).
5. **OS-L92.** Active pickup, only on an installation where a live probe passed. A missing proof keeps the mode off and is recorded; it does not block the bundle.

## Flags

This bundle registers `moneyEvidence` (OS-L97) and `actionBarAgents` (OS-L89). Each is default off and `true` in `betaDefaults`, one isolated block in `src/flags.ts` per member, exactly as the member spec says. A member that registers no flag gates on the flags its own **Flags** line names.

## Focused tests

The PR body carries exactly one `Focused tests:` line from the first push. A path that is not in the pushed tree fails the preview of this PR and of every PR above it, so the line starts as `Focused tests: tests/unit/flags.test.ts` (a test that exists today) and grows as each test file is pushed. When the bundle is complete the line is the union of the members' lines, in member order. Each selector is a literal tracked path.

`Focused tests: tests/unit/money-files/new-path.test.ts, tests/e2e/money-files/new-path.spec.ts, tests/unit/money-files/drive-input.test.ts, tests/e2e/money-files/drive-input.spec.ts, tests/unit/money-files/money-evidence.test.ts, tests/e2e/money-files/money-evidence.spec.ts, tests/mcp/sql/os-l97-observations.mjs, tests/unit/search/action-proposal.test.ts, tests/mcp/life/action-proposal.test.mjs, tests/mcp/sql/os-l89-proposal.mjs, tests/unit/search/action-pickup.test.ts, tests/mcp/life/action-pickup.test.mjs, tests/mcp/sql/os-l92-pickup.mjs`

## How to build this bundle

- A builder session lasts at most 6 hours (Mayank, 21 Dec 2026). Build the members in order. Commit and push when each member is complete, with its tests passing, so a later session never redoes it. Push work in progress at least once an hour as well: a PR with no push for an hour is offered to a continuation.
- When this bundle is complete, do not wait for it to land: take the next build in `plan/wave13/STACK.md`.
- If the session will end before the bundle is done: push, and write the hand-off note in the PR body naming the members that are complete, the member in progress, what is left in it and any failing test. The continuation finishes the rest in this same PR. Never split the bundle and never open a second PR.
- One or more commits per member, each message starting with the member ID (for example `OS-L95: …`). Every commit carries one `Agent: <your name>` trailer.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write `docs/current/<member>.md` for each member and `docs/current/OS-F14.md` for the bundle's evidence.
- A file several members change (`src/flags.ts`, `src/features/search/**`, `contracts/manifest.json`, `src/contracts/index.ts`) still gets one isolated block per member, in member order, so a reviewer can follow each part. The same files change in the builds below: when a merge of the base conflicts there, keep both sides' blocks.
- `plan/wave13/UI.md` and `plan/wave13/acceptance-vectors.json` apply to every member as its spec says.
- Post Ready only when every member is complete and the **Stack** section's landing step is done.
- Review: the integration review reads this PR against every member spec and REVIEW.md. A blocking finding in any member blocks the bundle.

Scope: `docs/current/OS-F14.md`

Dependencies: none

## Owner check after merge

Start one path from two files, review one payment screenshot, save one balance observation and bind a file to a routine's input; then send one request to a workspace and cancel another, and check that nothing was sent before `Send request`.

Each member's own check:

- OS-L95: Create from two sources and retry only the failed source.
- OS-L96: Select the wrong input, correct it, then revoke before the next read.
- OS-L97: Import the same payment twice, then a balance. Verify one expense and zero new income.
- OS-L89: Inspect exactly what the chosen workspace will receive. Cancel and verify a late answer cannot navigate.
- OS-L92: Disconnect the workspace while a question waits and finish a local action without losing the request.
