# OS-F12 · Local action bar: typed actions, file intake, the bar, focus and capture

Repo: `lemma` · Lane: roadmap · wave 13 · priority 1 · 🔒 needs two approvals: yes

## Current state

Not started. A fused build in a stack (line A, level 1; Control, 21 Dec 2026, on Mayank's word). It replaces one PR per member, and it starts on the branch of the build below instead of waiting for that build to merge. Mayank: "I would suggest fusing dependencies into one build so that everything is built all at once". It is the plan's thin release "Local action bar" (`plan/wave13/Lemma-Unified-Execution.md`, Thin releases and fallback).

## Stack

This section decides where the build starts, what it merges and when it lands. Where the stacked-start line of a prompt or an order differs (it was written for PRs against `main`), follow this section; where it says `main`, read `integration/lemma`. Rule: RULES.md row 20, a task that builds on another branches from it and lands after it. Mayank, 21 Dec 2026: "See once I start the agent everything has to built we can't wait for some other things to get merged we can stack the pr so that building one build the other one the stack rather than waiting for merge". The whole stack, with every branch: `plan/wave13/STACK.md`.

- **Start now.** Every need of every member is done. This is the bottom of line A.
- **Branch**: exactly `task/OS-F12-action-bar`, from `integration/lemma`.
- **PR**: open it within 10 minutes against `integration/lemma`. OS-F13 is built on this branch from that moment, so push each finished piece at once and at least once an hour.
- **Checks**: a normal task PR. Pushes without the `ready` label run `scope` only; the gate and the three focused runs start with `ready`.
- **Landing**: add `ready` and post Ready when every member is complete. Nothing is below this build, so it lands first and the builds above follow it.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F12 Local action bar: typed actions, file intake, the bar, focus and capture` and its body starts with `Task: OS-F12 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F12.

1. [OS-L85](OS-L85.md) · Register typed actions and safe destinations 🔒
2. [OS-L94](OS-L94.md) · Bring files into the Lemma bar and capture 🔒
3. [OS-L86](OS-L86.md) · Extend the existing Lemma bar with one next action
4. [OS-L87](OS-L87.md) · Start one focus timer and open the right checkpoint 🔒
5. [OS-L88](OS-L88.md) · Capture notes and tasks in place 🔒

Needs from outside the bundle: none that is open. Every need of every member is done, so this bundle starts as soon as BOARD.md lists it.

## Done

Done = every member's Done, Tests and Out of scope lines, exactly as each member spec states them. The member specs are the authority; nothing is copied here, so nothing can drift. A missing member Done line or test blocks the whole bundle, as for any task (RULES.md rows 2 and 4).

Evidence for the bundle as a whole, recorded in `docs/current/OS-F12.md`: Find and open, one timer, a retained attachment and one editable capture across Back and retry. With the bundle's features off: Existing Search, Quick Capture and slash commands stay as they are.

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F12.md`. `scope`, the preview and the gate enforce exactly that union (board/tasks.json).

## Order

1. **OS-L85.** The registry, matcher and result types, and the flag `actionBar`. Every later member adds one adapter to it and does not reshape its types.
2. **OS-L94.** The file intake, the attachment row and `Use files in…`, and the flag `fileIntake`. It is independent of OS-L85 apart from its one mount in `src/features/search/**`. Push its fixture in `docs/current/OS-L94.md` as soon as the contract is fixed: A49 builds against it in lemma-android.
3. **OS-L86.** The bar's layout on OS-L85's results.
4. **OS-L87.** The focus action on OS-L86's card: one timer, then the checkpoint.
5. **OS-L88.** Capture in place on OS-L86's card, with OS-L94's chips and the one adapter from file references to capture.

## Flags

This bundle registers `actionBar` (OS-L85) and `fileIntake` (OS-L94). Each is default off and `true` in `betaDefaults`, one isolated block in `src/flags.ts` per member, exactly as the member spec says. A member that registers no flag gates on the flags its own **Flags** line names.

## Focused tests

The PR body carries exactly one `Focused tests:` line from the first push. A path that is not in the pushed tree fails the preview of this PR and of every PR above it, so the line starts as `Focused tests: tests/unit/flags.test.ts` (a test that exists today) and grows as each test file is pushed. When the bundle is complete the line is the union of the members' lines, in member order. Each selector is a literal tracked path.

`Focused tests: tests/unit/search/action-registry.test.ts, tests/unit/flags.test.ts, tests/unit/money-files/intake.test.ts, tests/e2e/money-files/intake.spec.ts, tests/unit/search/action-bar.test.tsx, tests/unit/v7/search-privacy.test.tsx, tests/unit/search/action-focus.test.tsx, tests/unit/search/action-capture.test.tsx, tests/mcp/sql/os-l88-note-undo.mjs`

## How to build this bundle

- A builder session lasts at most 6 hours (Mayank, 21 Dec 2026). Build the members in order. Commit and push when each member is complete, with its tests passing, so a later session never redoes it. Push work in progress at least once an hour as well: a PR with no push for an hour is offered to a continuation.
- When this bundle is complete, do not wait for it to land: take the next build in `plan/wave13/STACK.md`.
- If the session will end before the bundle is done: push, and write the hand-off note in the PR body naming the members that are complete, the member in progress, what is left in it and any failing test. The continuation finishes the rest in this same PR. Never split the bundle and never open a second PR.
- One or more commits per member, each message starting with the member ID (for example `OS-L85: …`). Every commit carries one `Agent: <your name>` trailer.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write `docs/current/<member>.md` for each member and `docs/current/OS-F12.md` for the bundle's evidence.
- A file several members change (`src/flags.ts`, `src/features/search/**`, `contracts/manifest.json`, `src/contracts/index.ts`) still gets one isolated block per member, in member order, so a reviewer can follow each part. The same files change in the builds below: when a merge of the base conflicts there, keep both sides' blocks.
- `plan/wave13/UI.md` and `plan/wave13/acceptance-vectors.json` apply to every member as its spec says.
- Post Ready only when every member is complete and the **Stack** section's landing step is done.
- Review: the integration review reads this PR against every member spec and REVIEW.md. A blocking finding in any member blocks the bundle.

Scope: `docs/current/OS-F12.md`

Dependencies: none

## Owner check after merge

Search for a path and open it, start one focus timer from the bar, and save one note with a file attached; then turn `actionBar` and `fileIntake` off and see today's Search and Quick Capture.

Each member's own check:

- OS-L85: Resolve a path from Search. Rename it and verify a fresh lookup before opening.
- OS-L94: Attach two files, remove one and return with the original request intact.
- OS-L86: Open Search from Today, follow a result and press Back. Verify the same query, selected row and cursor.
- OS-L87: Start a 25-minute session on Topology. Check the linked checkpoint, return, and confirm there is only one active timer.
- OS-L88: Edit a note, save, undo, then try a task. Check that no duplicate item appears.
