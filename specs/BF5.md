# BF5 · Wave 8 landing: B31, B32, B36, B37, B39, BB42, BB43 🔒

Repo: `lemma-browser` · Lane: bugs (open scope) · 🔒 needs two approvals: yes (B36 and B37 are 🔒)

## Current state

A landing bundle (Mayank, 9 Dec 2026). Seven PRs are built and mostly reviewed, but each one is tested alone on its own head. Each merge then made the others stale, and twice a merge broke main for everyone (B30 with B40, issue #45). This PR lands them together: one merge of main, one combined full-e2e, one review of the combination. The member PRs stay open, untouched, until this PR is open. Then Control closes them with a link here and keeps their branches.

| # | Member | PR | Head to merge | Last approved head | Its last full-e2e |
|---|---|---|---|---|---|
| 1 | BB42 · B24 payment handover race (bug #42) | #44 | 6b34def | not reviewed | failed only on the B40 trio (fixed on main by BB45) |
| 2 | BB43 · B30 bookmark star and snackbar Edit (bug #43) | #46 | 0a76d1e | not reviewed | failed only on the B40 trio |
| 3 | B39 · Mini browser view kit | #32 | 48a08fb | cae8c85 | B40 trio, and APK size on a Gradle download 403 (infra) |
| 4 | B32 · Site information and permissions | #30 | fce0ddc | 8fc6e47 | B40 trio, and the #48 "Loading page" group |
| 5 | B36 · Save options for media 🔒 | #37 | 0c7b78b | 0c7b78b (twice) | emulator download failed, no tests ran (infra) |
| 6 | B31 · Page tools | #35 | 71c11f3 | 71c11f3 | its own `testB29PrivateDirectOpenRetainsTabsAlongsideNativeHome` and `testB29PrivateLockLabelsAndStateAtTwoHundredPercent` (run 48338529767) |
| 7 | B37 · Where is this image from 🔒 | #38 | 3ff8540 | a23dc97 | not run: `unit-lint` and `pr-gate` fail on 3ff8540 |

Control test-merged the heads onto main 84d1985. BB42, BB43 and B39 merge cleanly. `browser-shell/tabs/src/main/java/org/lemma/browser/shell/B29TabView.kt` conflicts for B32, B31 and B37. `sample/src/androidTest/java/org/lemma/browser/sample/B30MenuFixture.kt` conflicts for B36.

### Latest full-e2e (Control, 10 Dec 2026 01:40 UTC)

Head 0253c5a, run 48441512779: 44 of 190 tests finished, then the 45-minute step limit stopped the job.
- `FixtureTest#testB31NarrationControlsUseTheB9ServiceWithTheScreenOff` failed at FixtureTest.java:750, "Restore the browser window after screen-off narration". The keyguard was unlocked, but the narration window did not get focus back within 15 seconds. It passes alone in e2e-check, so state left by the 43 earlier tests matters.
- The next test, `testB31PinnedShortcutIntentsTargetTheBrowser`, then blocked for 37 minutes. Its unbounded calls are `getActivity()` (a synchronous start with no timeout) and `runOnMainSync`.
- Same shape on earlier heads: the next test blocks after one failure until the limit. On 8741f5a it was after the same narration test. On an earlier BF5 head, and in B31's own run 48338529767, it was after B31's two B29 private-tab tests.

So one broken test hides the other 145, and each try costs about an hour. Required before the next Ready:
1. Find why focus does not return, and fix it. Put `fixtureWindowState(...)` in the line 750 assertion message. Make the narration test's cleanup finish both narration tasks and wait for the catalogue window, even when an assertion fails.
2. Make sure a failed test cannot block the next one. A guard that fails a hung fixture test within a few minutes and reports `fixtureWindowState` is allowed. It shortens, not lengthens, a wait, so it is not a loosened test. It must live in the test sources, not in CI files.
3. Before Ready, run e2e-check with no `Emulator tests:` line (a full run) and post Ready only on a head whose run finished.

## Specification

Done:
- Branch `task/BF5-wave-8-landing` from current `main`. Merge each member's PR head with `git merge --no-ff`, in the order of the table, so every member commit is kept. No rebase, squash, cherry-pick, history rewrite or force-push. If a member PR gets a newer head before your Ready, merge that too.
- Resolve every conflict so both sides' behaviour survives and every member test is kept.
- Fix what the combination breaks. Fix B31's two B29 private-tab tests and B37's `unit-lint` failure. Fix anything else the bundle's full-e2e shows. Each member spec's Done lines still hold.
- The unit-lint job's commands pass locally, and the bundle's `full-e2e` is green in CI.
- PR title `BF5 Wave 8 landing: B31, B32, B36, B37, B39, BB42, BB43 🔒`, body line 1 `Task: BF5 · Agent: <name>`. The body lists:
  - the members with their PR numbers;
  - each conflict and how you resolved it;
  - each fix, with the test that proves it;
  - the lines `Fixes #42` and `Fixes #43`.
  Write the note `docs/current/BF5.md`. Each member keeps its own `docs/current/<member>.md`.
- Commits after the merges start with the member ID they fix, or `BF5:` for integration work, and carry `Agent: <name>`.
Tests: the unit-lint job's commands. Device tests run in CI.
Scope: open (bugs lane): the members' files and whatever the integration fixes need. Never .github/**, ci/** or scripts/ci/**.
Not: new features; refactors; skipping, retrying, quarantining or loosening tests (no longer timeouts, no removed assertions); workflow or CI-script changes; changing what a member does beyond a fix named above.

## Review

Two approvals (🔒). Review three things:
- the merge resolutions;
- the fix commits after the merges;
- each member's commits after its last approved head in the table.
BB42 and BB43 have never been reviewed, so review them in full against specs/BB42.md and specs/BB43.md. A head already approved needs no second review where the merge left it unchanged. Rubric: REVIEW.md.
