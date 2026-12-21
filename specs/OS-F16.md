# OS-F16 · Scoped views, the reviewed run and the check of the whole bar

Repo: `lemma` · Lane: roadmap · wave 13 · priority 1 · 🔒 needs two approvals: yes

## Current state

Not started. A fused build in a stack (the join of both lines, level 4 of line A; Control, 21 Dec 2026, on Mayank's word). It replaces one PR per member, and it starts on the branch of the build below instead of waiting for that build to merge. Mayank: "I would suggest fusing dependencies into one build so that everything is built all at once". It is the plan's thin release "Scoped views" (OS-L100, OS-L102, OS-L90, OS-L103), the reviewed run of "Hosted planning and Drive" (OS-L91) and the core check of the whole bar (OS-L93) (`plan/wave13/Lemma-Unified-Execution.md`, Thin releases and fallback). It is the one build that needs both stacks: wave 13 below it and wave 12 beside it.

## Stack

This section decides where the build starts, what it merges and when it lands. Where the stacked-start line of a prompt or an order differs (it was written for PRs against `main`), follow this section; where it says `main`, read `integration/lemma`. Rule: RULES.md row 20, a task that builds on another branches from it and lands after it. Mayank, 21 Dec 2026: "See once I start the agent everything has to built we can't wait for some other things to get merged we can stack the pr so that building one build the other one the stack rather than waiting for merge". The whole stack, with every branch: `plan/wave13/STACK.md`.

- **Start now.** Do not wait for OS-F14 to be finished, Ready or landed. `task/OS-F14-files-plans` exists from the minute OS-F14's PR is open, even while it holds one commit. If it does not exist, OS-F14 has not been claimed: take OS-F14 first.
- **Branch**: exactly `task/OS-F16-scoped-views`, started from `task/OS-F14-files-plans` (`git fetch origin task/OS-F14-files-plans`, then branch from `FETCH_HEAD`).
- **PR**: open it within 10 minutes against `task/OS-F14-files-plans`. Not against `main`, and not against `integration/lemma` until the build below has landed.
- **What the base does not hold yet**: build against the member specs of the builds below, exactly as written, and keep those calls behind one small adapter per need. Replace each adapter with the real code when it arrives. A member whose need has no code yet is built last.
- **Keep the base in**: whenever `task/OS-F14-files-plans` has new commits, and before you stop, merge it (`git fetch origin task/OS-F14-files-plans && git merge FETCH_HEAD`; no rebase, no force-push). The preview needs this branch to contain its base's current head.
- **Also merge (this build only)**: line B and OS-L74, which this branch's base does not carry. Merge `task/OS-L76-goal-rules` now (lemma #2222: OS-L75, OS-L73, OS-L78 and OS-L76), `task/OS-F15-shared-views-goals` as soon as it exists (OS-F15, which sits on that branch) and `task/OS-L74-history-routines` (OS-L74, lemma #2216) before OS-L91, each with `git fetch origin <branch> && git merge FETCH_HEAD`, and again when they move. Never merge them into a build below this one.
- **Checks while stacked**: `scope` and `fast-gate` are skipped on a PR whose base is a task branch. `preview-scope` compares the changed paths with the base, so until line B and OS-L74 have landed and reached this branch through its base it lists their files as outside Scope, and `core-preview` does not run. That report is expected for this build and for those files only. Run the focused tests locally on every member and record the commands and results in the PR body.
- **When the bundle is complete and the base is still a task branch**: push, add the line `Waiting for base: #<PR of the build below>` to the PR body and go on to the next build in `plan/wave13/STACK.md`. No `ready` label and no Ready yet.
- **Landing**: when the build below has landed in `integration/lemma`, retarget this PR to `integration/lemma` (GitHub does it by itself if the lower branch was deleted), merge `origin/integration/lemma` into the branch (no rebase, no force-push), remove the `Waiting for base` line, re-run the focused tests, push, then add `ready` and post Ready. A continuation does this if your session has ended. For this build OS-F13, OS-F15 and OS-L74 must have landed first. OS-F14 does not land on its own: its commits are already in this branch and land with this PR (Mayank, 21 Dec 2026), so retarget and merge once OS-F13 has landed.

## What this task is

One builder builds every member below in this one PR, in this order, with no merge between them. The PR is titled `OS-F16 Scoped views, the reviewed run and the check of the whole bar` and its body starts with `Task: OS-F16 · Agent: <your name>`. Never open a PR for a single member: `scope` and the gate know the members only through OS-F16.

1. [OS-L100](OS-L100.md) · Connect stock forecasts to personal goals 🔒
2. [OS-L102](OS-L102.md) · Expose scoped Money measures to shared widgets 🔒
3. [OS-L90](OS-L90.md) · Show approved widgets directly in search results 🔒
4. [OS-L103](OS-L103.md) · Offer a few views for a plain-language request 🔒
5. [OS-L91](OS-L91.md) · Resolve saved routines and launch a reviewed Drive run 🔒
6. [OS-L93](OS-L93.md) · Verify the bar across entry points and failure states

Also landing in this PR (Mayank, 21 Dec 2026): [OS-F14](OS-F14.md) with OS-L95, OS-L96, OS-L97, OS-L89 and OS-L92. They were built in lemma #2238, one level below, and their focused tests run with this PR's.

Needs from outside the bundle that have not landed on 21 Dec 2026: OS-L98 (built in OS-F13), OS-L76 (open, lemma #2222), OS-L75 (open, lemma #2215), OS-L99 (built in OS-F13), OS-L101 (built in OS-F13), OS-L86 (built in OS-F12), OS-L79 (built in OS-F15), OS-L80 (built in OS-F15), OS-L89 (built in OS-F14), OS-L73 (open, lemma #2218), OS-L74 (open, lemma #2216), OS-L96 (built in OS-F14), OS-L87 (built in OS-F12), OS-L88 (built in OS-F12), OS-L92 (built in OS-F14). Every other need of a member is done. None of them is waited for: the **Stack** section says which branch carries each. The foreman computes the live list from the members; BOARD.md shows it.

## Done

Done = every member's Done, Tests and Out of scope lines, exactly as each member spec states them. The member specs are the authority; nothing is copied here, so nothing can drift. A missing member Done line or test blocks the whole bundle, as for any task (RULES.md rows 2 and 4).

Evidence for the bundle as a whole, recorded in `docs/current/OS-F16.md`: A forecast correction, unit-safe calculations, text parity, two separate grants and instant revocation; one reviewed run with approval denial, resume, stop, a stale version and no repeated checkout; and OS-L93's journeys with the wave-13 flags off and on. With the bundle's features off: Built-in Money views and authorised plain text stay available, and local actions remain.

Paths: this PR may change the union of the members' Scopes, plus `docs/current/<member>.md` for each member and `docs/current/OS-F16.md`. `scope`, the preview and the gate enforce exactly that union (board/tasks.json).

## Order

1. **OS-L100.** Stock forecasts and the personal-use goal, on OS-L98 (OS-F13). It also needs OS-L76 (line B).
2. **OS-L102.** Scoped Money measures on OS-L99 and OS-L101 (OS-F13). It also needs OS-L75 (line B).
3. **OS-L90.** Widgets in search results on the shared view host. It needs OS-L86 (OS-F12) and OS-L79 and OS-L80 (OS-F15, line B).
4. **OS-L103.** Views from a plain request, and the flag `moneyWidgetProposals`, on the three members above and OS-L89's request screen (OS-F14).
5. **OS-L91.** Saved routines and one reviewed run, re-checking inputs through OS-L96 (OS-F14). It also needs OS-L73 (line B) and OS-L74 (lemma #2216).
6. **OS-L93.** Last: the journeys, fixtures and redacted evidence for the whole bar, with the flags off and on. A failure in this bundle's own code is fixed here with a test. A failure in a build below is filed as a bug with exact steps, as OS-L93 says, and is not fixed in this PR.

## Flags

This bundle registers `moneyWidgetProposals` (OS-L103). Each is default off and `true` in `betaDefaults`, one isolated block in `src/flags.ts` per member, exactly as the member spec says. A member that registers no flag gates on the flags its own **Flags** line names.

## Focused tests

The PR body carries exactly one `Focused tests:` line from the first push. A path that is not in the pushed tree fails the preview of this PR and of every PR above it, so the line starts as `Focused tests: tests/unit/flags.test.ts` (a test that exists today) and grows as each test file is pushed. When the bundle is complete the line is the union of the members' lines, in member order. Each selector is a literal tracked path.

`Focused tests: tests/unit/money-files/stock-goal.test.ts, tests/e2e/money-files/stock-goal.spec.ts, tests/mcp/sql/os-l100-usage.mjs, tests/unit/money-files/measures.test.ts, tests/e2e/money-files/measures.spec.ts, tests/mcp/money-measures.test.ts, tests/unit/search/action-widget.test.tsx, tests/unit/widgets/search-slot.test.ts, tests/mcp/sql/os-l90-placement.mjs, tests/unit/money-files/widget-choices.test.ts, tests/e2e/money-files/widget-choices.spec.ts, tests/unit/search/action-workflow.test.tsx, tests/unit/workflows/os-l73-runs.test.tsx, tests/unit/search/action-journey.test.tsx, tests/unit/v7/search-privacy.test.tsx`

## How to build this bundle

- A builder session lasts at most 6 hours (Mayank, 21 Dec 2026). Build the members in order. Commit and push when each member is complete, with its tests passing, so a later session never redoes it. Push work in progress at least once an hour as well: a PR with no push for an hour is offered to a continuation.
- When this bundle is complete, do not wait for it to land: take the next build in `plan/wave13/STACK.md`.
- If the session will end before the bundle is done: push, and write the hand-off note in the PR body naming the members that are complete, the member in progress, what is left in it and any failing test. The continuation finishes the rest in this same PR. Never split the bundle and never open a second PR.
- One or more commits per member, each message starting with the member ID (for example `OS-L100: …`). Every commit carries one `Agent: <your name>` trailer.
- The PR body has one section per member: how each Done line is met and which tests prove it.
- Write `docs/current/<member>.md` for each member and `docs/current/OS-F16.md` for the bundle's evidence.
- A file several members change (`src/flags.ts`, `src/features/search/**`, `contracts/manifest.json`, `src/contracts/index.ts`) still gets one isolated block per member, in member order, so a reviewer can follow each part. The same files change in the builds below: when a merge of the base conflicts there, keep both sides' blocks.
- `plan/wave13/UI.md` and `plan/wave13/acceptance-vectors.json` apply to every member as its spec says.
- Post Ready only when every member is complete and the **Stack** section's landing step is done.
- Review: the integration review reads this PR against every member spec and REVIEW.md. A blocking finding in any member blocks the bundle.

Scope: `docs/current/OS-F16.md`

Dependencies: none

## Owner check after merge

Log one serving and undo it, add one widget from a request in your own words, see a chart in a search result and revoke its access (the view must disappear at once); then start one reviewed run and stop it.

Each member's own check:

- OS-L100: Log one serving, undo it and compare stock, goal and spend.
- OS-L102: Remove the grant and verify that a pinned chart and its text are hidden.
- OS-L90: Inspect a day, switch to the table, revoke the source and confirm the data disappears from both.
- OS-L103: Ask for a daily limit. Compare three views, change the target and undo the layout.
- OS-L91: Open one saved routine, return from the run page and stop it. Confirm no second run or order.
- OS-L93: Compare the old route and the bar for the same three requests. Report unnecessary steps or surprises.
