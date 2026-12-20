# OS-F13 · Money home, account terms and explanations

Repo: `lemma` · Lane: roadmap · wave 13 · priority 1 · 🔒 needs two approvals: yes

## Current state

Not started. A bundle (Control, 21 Dec 2026, on Mayank's word): it replaces one PR per member, so one builder session builds a whole chain at once instead of waiting for each parent to merge. Mayank: "I would suggest fusing dependencies into one build so that everything is built all at once". It is the plan's thin release "Money home and explanations" (`plan/wave13/Lemma-Unified-Execution.md`, Thin releases and fallback).

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F13 Money home, account terms and explanations` and its body starts with `Task: OS-F13 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F13.

1. [OS-L98](OS-L98.md) · Make Money a rearrangeable workspace
2. [OS-L101](OS-L101.md) · Version account terms and interest estimates 🔒
3. [OS-L99](OS-L99.md) · Explain available cash, investments and deposits 🔒

Needs from outside the bundle: none that is open. Every need of every member is done, so this bundle can start as soon as BOARD.md lists it.

## Done

Done = every member's Done, Tests and Out of scope lines, exactly as each member spec states them. The member specs are the authority; nothing is copied here, so nothing can drift. A missing member Done line or test blocks the whole bundle, as for any task (RULES.md rows 2 and 4).

Evidence for the bundle as a whole, recorded in `docs/current/OS-F13.md`: Edit and undo layout, distinguish liquid and locked amounts, stale sources and a dated revision. With the bundle's features off: The original Money overview, routes and records stay as they are.

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F13.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

## Order

1. **OS-L98.** Money home, Edit workspace and Add widget, and the flag `moneyWorkspace`.
2. **OS-L101.** Versioned terms and interest estimates, and the flag `moneyTerms`. It does not need OS-L98. Build it before OS-L99 so the calculation work in `Interest.tsx` lands before the display adapters.
3. **OS-L99.** Available this week, Investments and Deposits on OS-L98's workspace; `Interest due` opens OS-L101's Check terms.

## Flags

This bundle registers `moneyWorkspace` (OS-L98) and `moneyTerms` (OS-L101). Each is default off and `true` in `betaDefaults`, one isolated block in `src/flags.ts` per member, exactly as the member spec says. A member that registers no flag gates on the flags its own **Flags** line names.

## Focused tests

One line in the PR body: the union of the members' lines, in member order. Each selector is a literal tracked path.

`Focused tests: tests/unit/money-files/workspace.test.ts, tests/e2e/money-files/workspace.spec.ts, tests/unit/money-files/bank-terms.test.ts, tests/e2e/money-files/bank-terms.spec.ts, tests/mcp/sql/os-l101-terms.mjs, tests/unit/money-files/money-views.test.ts, tests/e2e/money-files/money-views.spec.ts`

## How to build this bundle

- A builder session lasts at most 6 hours (Mayank, 21 Dec 2026). Build the members in order. Commit and push when each member is complete, with its tests passing, so a later session never redoes it. Push work in progress at least once an hour as well: a PR with no push for an hour is offered to a continuation.
- If the session will end before the bundle is done: push, and write the hand-off note in the PR body naming the members that are complete, the member in progress, what is left in it and any failing test. The continuation finishes the rest in this same PR. Never split the bundle and never open a second PR.
- One or more commits per member, each message starting with the member ID (for example `OS-L98: …`). Every commit carries one `Agent: <your name>` trailer.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write `docs/current/<member>.md` for each member and `docs/current/OS-F13.md` for the bundle's evidence.
- A file several members change (`src/flags.ts`, `src/features/search/**`, `contracts/manifest.json`, `src/contracts/index.ts`) still gets one isolated block per member, in member order, so a reviewer can follow each part.
- `plan/wave13/UI.md` and `plan/wave13/acceptance-vectors.json` apply to every member as its spec says.
- Post Ready only when every member is complete.
- Review: the integration review reads this PR against every member spec and REVIEW.md. A blocking finding in any member blocks the bundle.

Scope: `docs/current/OS-F13.md`

Dependencies: none

## Owner check after merge

Reorder Money home and undo it, open Available this week and follow each row to its source, and check one account's terms; then turn `moneyWorkspace` off and open an old Money link.

Each member's own check:

- OS-L98: Move Inventory to the top, hide it and find the original stock history from All tools.
- OS-L101: Compare old and revised estimates. Confirm no Money entry was created.
- OS-L99: Open the cash calculation and verify that maturing principal is still excluded.
