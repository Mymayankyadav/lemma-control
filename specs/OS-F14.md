# OS-F14 · Files into Study and Money: a path from sources, a payment and a balance

Repo: `lemma` · Lane: roadmap · wave 13 · priority 1 · 🔒 needs two approvals: yes

## Current state

Not started. A bundle (Control, 21 Dec 2026, on Mayank's word): it replaces one PR per member, so one builder session builds a whole chain at once instead of waiting for each parent to merge. Mayank: "I would suggest fusing dependencies into one build so that everything is built all at once". It is the core half of the plan's thin release "Shared files" (`plan/wave13/Lemma-Unified-Execution.md`, Thin releases and fallback); the workflow input (OS-L96) is built in OS-F15 and the Android share in A49.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F14 Files into Study and Money: a path from sources, a payment and a balance` and its body starts with `Task: OS-F14 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F14.

1. [OS-L95](OS-L95.md) · Start one study path from selected sources
2. [OS-L97](OS-L97.md) · Review a payment or check a balance 🔒

Needs from outside the bundle that are not done on 21 Dec 2026: OS-L94 (built in OS-F12), OS-L98 (built in OS-F13). Every other need of a member is done. The foreman computes the live list from the members; BOARD.md shows it.

## Done

Done = every member's Done, Tests and Out of scope lines, exactly as each member spec states them. The member specs are the authority; nothing is copied here, so nothing can drift. A missing member Done line or test blocks the whole bundle, as for any task (RULES.md rows 2 and 4).

Evidence for the bundle as a whole, recorded in `docs/current/OS-F14.md`: One path or expense from shared files, a separate balance observation, and permission loss handled without losing the draft. With the bundle's features off: Manual entry and the existing source upload stay available, and a selected file can be revoked.

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F14.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

## Order

1. **OS-L95.** New path from the selected sources. It needs only OS-L94's intake.
2. **OS-L97.** Review payment and Check balance, and the flag `moneyEvidence`. It needs OS-L94's intake and OS-L98's Money root for the return path.

## Starting before those needs merge

When BOARD.md offers a stacked start, follow the order's stack line exactly (roles/BUILDER.md): start from the base branches it names, build against a need's spec for what its branch does not contain yet, and keep those calls behind one small adapter per need so the real code replaces them in one place. Never post Ready or add `ready` while a base is unmerged. Once every base has merged, take the base branch your order names (no rebase, no force-push), replace the adapters and re-run the tests. A member whose need has no code yet is built last.

## Flags

This bundle registers `moneyEvidence` (OS-L97). Each is default off and `true` in `betaDefaults`, one isolated block in `src/flags.ts` per member, exactly as the member spec says. A member that registers no flag gates on the flags its own **Flags** line names.

## Focused tests

One line in the PR body: the union of the members' lines, in member order. Each selector is a literal tracked path.

`Focused tests: tests/unit/money-files/new-path.test.ts, tests/e2e/money-files/new-path.spec.ts, tests/unit/money-files/money-evidence.test.ts, tests/e2e/money-files/money-evidence.spec.ts, tests/mcp/sql/os-l97-observations.mjs`

## How to build this bundle

- A builder session lasts at most 6 hours (Mayank, 21 Dec 2026). Build the members in order. Commit and push when each member is complete, with its tests passing, so a later session never redoes it. Push work in progress at least once an hour as well: a PR with no push for an hour is offered to a continuation.
- If the session will end before the bundle is done: push, and write the hand-off note in the PR body naming the members that are complete, the member in progress, what is left in it and any failing test. The continuation finishes the rest in this same PR. Never split the bundle and never open a second PR.
- One or more commits per member, each message starting with the member ID (for example `OS-L95: …`). Every commit carries one `Agent: <your name>` trailer.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write `docs/current/<member>.md` for each member and `docs/current/OS-F14.md` for the bundle's evidence.
- A file several members change (`src/flags.ts`, `src/features/search/**`, `contracts/manifest.json`, `src/contracts/index.ts`) still gets one isolated block per member, in member order, so a reviewer can follow each part.
- `plan/wave13/UI.md` and `plan/wave13/acceptance-vectors.json` apply to every member as its spec says.
- Post Ready only when every member is complete.
- Review: the integration review reads this PR against every member spec and REVIEW.md. A blocking finding in any member blocks the bundle.

Scope: `docs/current/OS-F14.md`

Dependencies: none

## Owner check after merge

Start one path from two files, review one payment screenshot and save one balance observation; check that the same payment cannot be saved twice.

Each member's own check:

- OS-L95: Create from two sources and retry only the failed source.
- OS-L97: Import the same payment twice, then a balance. Verify one expense and zero new income.
