# OS-F16 · Scoped views: stock goals, Money measures, widgets in search and views from a request

Repo: `lemma` · Lane: roadmap · wave 13 · priority 1 · 🔒 needs two approvals: yes

## Current state

Not started. A bundle (Control, 21 Dec 2026, on Mayank's word): it replaces one PR per member, so one builder session builds a whole chain at once instead of waiting for each parent to merge. Mayank: "I would suggest fusing dependencies into one build so that everything is built all at once". It is the plan's thin release "Scoped views" (`plan/wave13/Lemma-Unified-Execution.md`, Thin releases and fallback).

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F16 Scoped views: stock goals, Money measures, widgets in search and views from a request` and its body starts with `Task: OS-F16 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F16.

1. [OS-L100](OS-L100.md) · Connect stock forecasts to personal goals 🔒
2. [OS-L102](OS-L102.md) · Expose scoped Money measures to shared widgets 🔒
3. [OS-L90](OS-L90.md) · Show approved widgets directly in search results 🔒
4. [OS-L103](OS-L103.md) · Offer a few views for a plain-language request 🔒

Needs from outside the bundle that are not done on 21 Dec 2026: OS-L98 (built in OS-F13), OS-L76 (open, lemma #2222), OS-L75 (open, lemma #2215), OS-L99 (built in OS-F13), OS-L101 (built in OS-F13), OS-L86 (built in OS-F12), OS-L79 (built in OS-F17), OS-L80 (built in OS-F17), OS-L89 (built in OS-F15). Every other need of a member is done. The foreman computes the live list from the members; BOARD.md shows it.

## Done

Done = every member's Done, Tests and Out of scope lines, exactly as each member spec states them. The member specs are the authority; nothing is copied here, so nothing can drift. A missing member Done line or test blocks the whole bundle, as for any task (RULES.md rows 2 and 4).

Evidence for the bundle as a whole, recorded in `docs/current/OS-F16.md`: A forecast correction, unit-safe calculations, text parity, two separate grants and instant revocation. With the bundle's features off: Built-in Money views and authorised plain text stay available.

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F16.md`. `scope` and the gate enforce exactly that union (board/tasks.json).

## Order

1. **OS-L100.** Stock forecasts and the personal-use goal. It also needs OS-L76.
2. **OS-L102.** Scoped Money measures on OS-L99 and OS-L101. It also needs OS-L75.
3. **OS-L90.** Widgets in search results on the shared view host. It also needs OS-L79 and OS-L80.
4. **OS-L103.** Views from a plain request, and the flag `moneyWidgetProposals`, on the three members above and OS-L89's request screen.

## Starting before those needs merge

When BOARD.md offers a stacked start, follow the order's stack line exactly (roles/BUILDER.md): start from the base branches it names, build against a need's spec for what its branch does not contain yet, and keep those calls behind one small adapter per need so the real code replaces them in one place. Never post Ready or add `ready` while a base is unmerged. Once every base has merged, take the base branch your order names (no rebase, no force-push), replace the adapters and re-run the tests. A member whose need has no code yet is built last.

## Flags

This bundle registers `moneyWidgetProposals` (OS-L103). Each is default off and `true` in `betaDefaults`, one isolated block in `src/flags.ts` per member, exactly as the member spec says. A member that registers no flag gates on the flags its own **Flags** line names.

## Focused tests

One line in the PR body: the union of the members' lines, in member order. Each selector is a literal tracked path.

`Focused tests: tests/unit/money-files/stock-goal.test.ts, tests/e2e/money-files/stock-goal.spec.ts, tests/mcp/sql/os-l100-usage.mjs, tests/unit/money-files/measures.test.ts, tests/e2e/money-files/measures.spec.ts, tests/mcp/money-measures.test.ts, tests/unit/search/action-widget.test.tsx, tests/unit/widgets/search-slot.test.ts, tests/mcp/sql/os-l90-placement.mjs, tests/unit/money-files/widget-choices.test.ts, tests/e2e/money-files/widget-choices.spec.ts`

## How to build this bundle

- A builder session lasts at most 6 hours (Mayank, 21 Dec 2026). Build the members in order. Commit and push when each member is complete, with its tests passing, so a later session never redoes it. Push work in progress at least once an hour as well: a PR with no push for an hour is offered to a continuation.
- If the session will end before the bundle is done: push, and write the hand-off note in the PR body naming the members that are complete, the member in progress, what is left in it and any failing test. The continuation finishes the rest in this same PR. Never split the bundle and never open a second PR.
- One or more commits per member, each message starting with the member ID (for example `OS-L100: …`). Every commit carries one `Agent: <your name>` trailer.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write `docs/current/<member>.md` for each member and `docs/current/OS-F16.md` for the bundle's evidence.
- A file several members change (`src/flags.ts`, `src/features/search/**`, `contracts/manifest.json`, `src/contracts/index.ts`) still gets one isolated block per member, in member order, so a reviewer can follow each part.
- `plan/wave13/UI.md` and `plan/wave13/acceptance-vectors.json` apply to every member as its spec says.
- Post Ready only when every member is complete.
- Review: the integration review reads this PR against every member spec and REVIEW.md. A blocking finding in any member blocks the bundle.

Scope: `docs/current/OS-F16.md`

Dependencies: none

## Owner check after merge

Log one serving and undo it, add one widget from a request in your own words, see a chart in a search result, and revoke its access; the view must disappear at once.

Each member's own check:

- OS-L100: Log one serving, undo it and compare stock, goal and spend.
- OS-L102: Remove the grant and verify that a pinned chart and its text are hidden.
- OS-L90: Inspect a day, switch to the table, revoke the source and confirm the data disappears from both.
- OS-L103: Ask for a daily limit. Compare three views, change the target and undo the layout.
