# BF6 · Companion landing: B34 and B35 🔒

Repo: `lemma-browser` · Lane: bugs (open scope) · 🔒 needs two approvals: yes (B34 and B35 are 🔒)

## Current state

A landing bundle (Mayank, 9 Dec 2026). B35 (#36, head 33d695e) is stacked on an older B34. B34 (#34, head 3425e0a) has 10 commits that B35 lacks, and B35 is 9 commits behind main. B34's last full-e2e (run 48337985088, head 3425e0a) failed 15 device tests:
- **Its own, 7:** `testB34CompanionModes`, `testB34GeckoJpegRedaction`, `testB34HandOffPinsAfterActivityRecreation`, `testB34LateHandOffPinsToTheOriginalPage`, `testB34OnlyHttpsPageChipsReachTheFakeRelay`, `testB34PickingDrawingAndAnotherTabStayLocal`, `testB34SendUsesCurrentHttpsContextAfterChatOpenFails`.
- **Probably B34 against main's shell, 3:** `testB28HistoryAndSystemBack`, `testB18AnswerArrivingInFullscreenAppearsAfterExit`, `testB30GeckoContextMenusAndOwnerActions`.
- **Fixed elsewhere, 5:** the B40 trio (BB45, on main), the B24 payment flake (BB42, in BF5), and `testFullscreenRotationWithThePersonalBrowser`. That last one is new: check it.
B35 was approved twice on an earlier head; its last review rounds were about the docked Companion (specs/B35.md).

### Control note (10 Dec 2026 08:20 UTC)

BF5 has merged. On head eb1ef32 (main merged in), full-e2e run 48497275667 attempt 2 ran all 211 tests; 3 failed:
- `FixtureTest#testB18AnswerArrivingInFullscreenAppearsAfterExit` (failed before BF5 too)
- `FixtureTest#testB35DrawnCaptureRedactsBeforeEncoding` (failed before BF5 too)
- `FixtureTest#testB39MiniDownloadUsesPickerAndSharedLibrary` (new since BF5: B39's mini download now runs through BF5's shared picker and Library flow)
Fix the cause of each one, run e2e-check on those three, then one full run, and post Ready on the head whose full run finished green.

## Specification

Done:
- Branch `task/BF6-companion-landing` from current `main`. Merge with `git merge --no-ff` in this order: B34 #34 head, then B35 #36 head. Keep every commit: no rebase, squash, cherry-pick, history rewrite or force-push. Resolve conflicts so both sides' behaviour survives.
- Fix B34's failing device tests from the real cause, and anything else the bundle's full-e2e shows. Each member spec's Done lines still hold (specs/B34.md, specs/B35.md).
- **BF5 lands first.** Post Ready only on a head that contains BF5's merge commit. If BF5 has not merged when you are otherwise done, push and say so in the PR body (`Waiting for base: BF5`). Once it merges, merge `main` once and post Ready.
- The unit-lint job's commands pass locally, and the bundle's `full-e2e` is green in CI.
- PR title `BF6 Companion landing: B34 and B35 🔒`, body line 1 `Task: BF6 · Agent: <name>`. The body lists each conflict, each fix and the test that proves it. Write the note `docs/current/BF6.md`. Commits after the merges start with `B34:`, `B35:` or `BF6:` and carry `Agent: <name>`.
Tests: the unit-lint job's commands. Device tests run in CI.
Scope: open (bugs lane): the members' files and whatever the fixes need. Never .github/**, ci/** or scripts/ci/**.
Not: new features; refactors; skipping, retrying, quarantining or loosening tests; workflow or CI-script changes.

## Review

Two approvals (🔒). Review three things:
- the merge resolutions;
- B34's fixes;
- B35's commits since its last approved head.
Rubric: REVIEW.md.
