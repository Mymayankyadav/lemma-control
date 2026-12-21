# The build stack: waves 12 and 13

Control, 21 Dec 2026, on Mayank's word. Mayank: "See once I start the agent everything has to built we can't wait for some other things to get merged we can stack the pr so that building one build the other one the stack rather than waiting for merge". Before that: "I would suggest fusing dependencies into one build so that everything is built all at once".

This file is the run sheet for the builders: what to build, in which order, on which branch and against which PR base. Each build's spec repeats its own part in a **Stack** section. Where the stacked-start line of a prompt or an order differs (it was written for PRs against `main`), the spec and this file decide.

## The two rules

1. **Building never waits for a merge.** A build starts on the branch of the build below it as soon as that branch exists. It does not wait for the build below to be finished, Ready or landed. What the lower branch does not hold yet is built against the lower build's member specs, exactly as written, behind one small adapter per need, and the adapter is replaced when the code arrives.
2. **Landing is separate and goes bottom-up.** A build posts Ready only when the build below it has landed in `integration/<repo>` and its own PR has been retargeted there and has merged it. Landing never holds the next build back: a finished stacked build gets the line `Waiting for base: #<PR>` in its PR body and its builder moves on.

The rule in force is RULES.md row 20: a task that builds on another branches from it and lands after it. Core's `preview-scope` and `core-preview` checks already test a PR whose base is a task branch, as they do today on lemma #2218, #2207 and #2222.

## Core: two lines and one join

```
integration/lemma
 |
 |-- Line A, wave 13 (needs nothing that has not landed)
 |      OS-F12  ->  OS-F13  ->  OS-F14  ->  OS-F16 (join)  ->  OS-L104 (last)
 |
 |-- Line B, wave 12 (the open stack, continued)
 |      OS-L75 #2215  ->  OS-L73 #2218  ->  OS-L78 #2207  ->  OS-L76 #2222  ->  OS-F15
 |
 `-- alone on integration/lemma:  OS-L74 #2216,  OS-L84 #2220
```

| Step | Build | Members, in build order | Branch (exact name) | PR base | Also merges |
| --- | --- | --- | --- | --- | --- |
| A1 | [OS-F12](../../specs/OS-F12.md) · Local action bar: typed actions, file intake, the bar, focus and capture | OS-L85, OS-L94, OS-L86, OS-L87, OS-L88 | `task/OS-F12-action-bar` | `integration/lemma` | — |
| A2 | [OS-F13](../../specs/OS-F13.md) · Money home, account terms and explanations | OS-L98, OS-L101, OS-L99 | `task/OS-F13-money-home` | `task/OS-F12-action-bar` | — |
| A3 | [OS-F14](../../specs/OS-F14.md) · Files into Study, workflows and Money, and agent plans with active pickup | OS-L95, OS-L96, OS-L97, OS-L89, OS-L92 | `task/OS-F14-files-plans` | `task/OS-F13-money-home` | — |
| B5 | [OS-F15](../../specs/OS-F15.md) · Shared views, widget proposals, Tutor components, and goals and habits in Progress | OS-L79, OS-L80, OS-L82, OS-L83, OS-L77, OS-L81 | `task/OS-F15-shared-views-goals` | `task/OS-L76-goal-rules` | — |
| A4 | [OS-F16](../../specs/OS-F16.md) · Scoped views, the reviewed run and the check of the whole bar | OS-L100, OS-L102, OS-L90, OS-L103, OS-L91, OS-L93 | `task/OS-F16-scoped-views` | `task/OS-F14-files-plans` | `task/OS-L76-goal-rules` now, `task/OS-F15-shared-views-goals` when it exists, `task/OS-L74-history-routines` before OS-L91 |
| A5 | [OS-L104](../../specs/OS-L104.md) · Verify the combined Android and core release | (single task) | `task/OS-L104-<short name>` | `task/OS-F16-scoped-views` | — |

Why two lines. A PR has one base, and the preview compares each PR's changed paths with that base, so every level sits on exactly one branch. Line A needs nothing from wave 12, so the action bar, Money home, and files and plans can land even if line B is held up. OS-F16 is the only build that needs both lines: it sits on line A and merges line B and OS-L74 into its own branch. Until those have landed, its `preview-scope` lists their files as outside Scope. That report is expected for OS-F16 and for no other build.

The 24 unstarted core tasks are in the five bundles. OS-L104 stays a single task. Nothing else in core is new.

## Android

| Step | Task | Branch from and PR base | Builds against |
| --- | --- | --- | --- |
| C1 | [A49](../../specs/A49.md) · Route Android shares to the selected draft | `integration/lemma-android` | OS-L94: the contract in `specs/OS-L94.md`, then the fixture OS-F12's PR pushes in `docs/current/OS-L94.md` |
| C2 | [A48](../../specs/A48.md) · Connect the search handoff to the visible Drive session | `task/A43-resume-notifications` (A43, lemma-android #110, on A42 #109) | OS-L91: the contract in `specs/OS-L91.md`, then the fixture OS-F16's PR pushes |

A core branch is never merged into Android. Each Android PR lists the core head it used (`Built against: lemma #<PR> @ <sha>`) and re-checks the landed contract before Ready. Their board rows no longer wait for the core task: A49 needs A23 (done), A48 needs A42, A43 and B56.

## Order of work

An open PR is the claim. Take the first build in this list that has no open PR, open its PR within 10 minutes, and build it. When it is complete, take the next one; do not wait for it to land. A build may be taken as soon as the build below it has an open PR.

1. **The six open wave-12 PRs**, by their builders or a continuation: #2215, #2218, #2207 and #2222 bottom-up, then #2216 and #2220. They are built; what is left is landing work (the landing steps below).
2. **OS-F12** (A1). Push OS-L94's fixture early: A49 builds against it.
3. **OS-F15** (B5), on #2222's branch.
4. **OS-F13** (A2).
5. **A49** (C1), in lemma-android.
6. **OS-F14** (A3).
7. **A48** (C2), in lemma-android.
8. **OS-F16** (A4), the join.
9. **OS-L104** (A5), last.

One builder works down the list. Several builders each take the next free build, so lines A and B and Android are built at the same time.

## While a stacked build is open

- **Checks.** On a PR whose base is a task branch, `scope` and `fast-gate` are skipped. `preview-scope` checks the changed paths against the build's Scope and `core-preview` runs the focused tests of every level below on the pushed head. Keep both green (OS-F16: see above).
- **Keep the base in.** Whenever the base branch has new commits, and before you stop, merge it into your branch (`git fetch origin <base> && git merge FETCH_HEAD`). No rebase, no force-push. The preview fails on a branch that does not contain its base's current head.
- **One `Focused tests:` line from the first push.** A path that is not in the pushed tree, or a missing line, fails the preview of that PR and of every PR above it. Start with `Focused tests: tests/unit/flags.test.ts` and add each test file when it is pushed.
- **Shared files** (`src/flags.ts`, `src/features/search/**`, `contracts/manifest.json`, `src/contracts/index.ts`): one isolated block per member. When a merge of the base conflicts there, keep both sides' blocks.
- **Sessions last at most 6 hours.** Push every finished member at once and work in progress at least hourly. If the session will end first, write the hand-off note in the PR body (members complete, member in progress, what is left, any failing test). A continuation finishes in the same PR.
- **Finished while the base is still a task branch:** push, add `Waiting for base: #<PR below>` to the PR body, take the next build. No `ready` label, no Ready.

## Landing, level by level

1. The bottom PR of a line (base `integration/lemma`) lands the usual way: gate, three focused runs, the `ready` label and the two-line Ready comment on the same head (RULES.md row 10).
2. When it has landed, the PR above it is retargeted to `integration/lemma` (GitHub does this by itself if the lower branch was deleted), merges `origin/integration/lemma` (no rebase, no force-push), removes its `Waiting for base` line, re-runs its focused tests and pushes. Then `ready` and Ready.
3. Each PR above that one merges its own base again, so its preview stays green.
4. Repeat up the line. OS-F14 lands inside OS-F16's PR (Mayank, 21 Dec 2026), after OS-F13, OS-F15 and OS-L74. OS-L104 lands last.

A builder whose session has ended does not have to come back: the foreman offers the PR to a continuation, which does these steps.

## Limits

- **20 open PRs in core.** `scope` counts every open PR whose first line is not `Agent: ci` and fails on any PR checked while more than 20 are open. 14 were open when this was written; the five bundles make 19. OS-L104 opens only when fewer than 20 are open. Before opening any core PR, count: at 20, push your branch without a PR and write `NOTE FOR CONTROL: core is at 20 open PRs` in the Control Center.
- **12 levels.** The preview follows a stack down for at most 12 levels. The deepest PR here is level 5.
- **One PR per build.** Never a PR for a single member of a bundle, and never a second PR for a build.

## What still comes after a landing

Only these wait for a merge, by their nature. Everything else is built without one.

- Every Ready comment (rule 2 above).
- OS-L104's evidence: its Done 2 is recorded against the final integration heads of core and Android. Its journeys and fixtures are written in the stack.
- A49's and A48's re-check of the landed core contract.
- Each owner check after merge.
