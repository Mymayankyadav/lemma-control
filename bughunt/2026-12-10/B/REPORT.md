# Lemma bug hunt B — core web app and foreman

**Final report.**

57 confirmed findings in the pinned snapshots: **4 Critical, 44 High, 9 Medium, 0 Low**. All 57 have a local failing test or exact reproduction and independent verification. 42 concern core; 15 concern the foreman/control repository.

Investigation began **10 December 2026, 11:19:54 IST** and this report was assembled **10 December 2026, 14:20:18 IST** (180.4 minutes). The requested minimum is 180 minutes. Diagnose, Fix and Verify worked in parallel throughout the investigation; Root challenged additional CI/foreman cases, ran local controls and assembled the evidence.

## Pinned main commits

| Repository | Main SHA recorded before investigation | Scope here |
| --- | --- | --- |
| lemma | [`92641b5c3a0bdf8a592fa05d369b86c34cb6f99c`](https://github.com/Mymayankyadav/lemma/commit/92641b5c3a0bdf8a592fa05d369b86c34cb6f99c) | Audited |
| lemma-control | [`1a705e8824066f513e2a38373edf887c696d4e5b`](https://github.com/Mymayankyadav/lemma-control/commit/1a705e8824066f513e2a38373edf887c696d4e5b) | Audited |
| lemma-android | [`b3631c9497b4f4c33e2672f702c3845f6a6fb3d7`](https://github.com/Mymayankyadav/lemma-android/commit/b3631c9497b4f4c33e2672f702c3845f6a6fb3d7) | Reference SHA only; implementation belongs to hunts A/C |
| lemma-browser | [`84d1985825f166663a29b7611155a3c671776d01`](https://github.com/Mymayankyadav/lemma-browser/commit/84d1985825f166663a29b7611155a3c671776d01) | Reference SHA only; implementation belongs to hunts A/C |

The two audited checkouts remain clean at these SHAs. Patches were applied only to disposable local validation copies. Later changes to main do not change the meaning of a file/line citation in this report.

## Scope

- lemma: src/**, index.html, public/**, vite.config.ts and scripts/ci/**.
- lemma-control: foreman/** and board/**.
- Required instructions, CURRENT.md, all docs/current content and open bug issues were read. The current-doc ledger covers 375 text files and 13 images. The initial 76-core/0-control open-bug snapshot was refreshed at 13:55:08 IST: 71 core, zero control, no new or edited issues, and five verified closures.
- All runtime data is synthetic. Reproductions use local demo persistence, mounted components, local Chromium or loopback/in-process service fixtures. No production database, deployed service, real account or actual GitHub mutation was used.
- No PR, issue or comment was opened. The only external writes requested for this work are the progress and final ZIP uploads.

## Severity and confidence

| Severity | Confirmed | Likely | Unconfirmed |
| --- | ---: | ---: | ---: |
| Critical | 4 | 0 | 0 |
| High | 44 | 0 | 0 |
| Medium | 9 | 0 | 0 |
| Low | 0 | 0 | 0 |

Critical is used here for silent loss of accepted, unsaved input. It does **not** assert deletion of committed database records. High includes wrong stored associations/times, incorrect visible results and harmful or stuck board/CI actions. Medium covers the narrower edge cases described in their reports. The counts are finding families: closely related repeated implementations are grouped with separately proven paths, rather than counted again for each screen. Unconfirmed leads and explicit coverage limits are retained separately in not-bugs.md and coverage.md, outside these counts.

## Top 10 findings

These are ranked for review by input loss, persisted associations/schedules, direct study impact and pipeline disruption. The ranking is not an estimate of production frequency.

| Rank | Finding | Severity | Demonstrated impact |
| ---: | --- | --- | --- |
| 1 | [B-015](findings/B-015.md) | Critical | Successful older save receipts remove newer input accepted by proposal, task, practice and card-note editors. The later text is absent from both the saved record and the dismissed/cleared editor. |
| 2 | [B-020](findings/B-020.md) | Critical | A changed Source Reader background refresh closes an active editor and erases its unsaved transcription correction. |
| 3 | [B-045](findings/B-045.md) | Critical | A task version conflict dismisses the editor and its local draft, even though the competing committed version is correctly preserved. |
| 4 | [B-021](findings/B-021.md) | Critical | An unrelated Close Day action reloads the plan and wipes the next-day draft or chosen first task before the user closes the day. |
| 5 | [B-054](findings/B-054.md) | High | Review scheduling uses the time the question appeared instead of the answer time. A delayed Again/Good answer can save a due time already in the past while review history records the correct later answer time. |
| 6 | [B-053](findings/B-053.md) | High | A tutor-note question composed on card A survives ordinary navigation to B and is persisted on B. Both narrow and default wide unsplit layouts are affected; the opt-in keyed split is protected. |
| 7 | [B-013](findings/B-013.md) | High | Concurrent successful failure reports overwrite the shared signature registry, losing a PR context and suppressing the S1 incident that serialized reporting opens. |
| 8 | [B-014](findings/B-014.md) | High | The foreman retries a non-idempotent creation after a committed response is lost, leaving duplicate runnable orders or duplicate digest comments. |
| 9 | [B-033](findings/B-033.md) | High | Live aggregate-backed review/learning views show zero or unavailable completed activity. Two bounded backend aggregate contracts are still needed beyond the partial suggestion. |
| 10 | [B-019](findings/B-019.md) | High | A delayed review action changes the newly selected round or navigates to the previous round; delayed Start/Review more can also replace a route the user deliberately opened. |

Each linked finding supplies pinned file:line references, exact synthetic steps, expected and actual outcomes, controls, evidence, a regression command and a suggested correction.

## What the evidence establishes

The UI findings were driven through actual mounted components and normal user actions where practical. Assertions inspect the authoritative demo API or generated CSV/PDF text, rather than stopping at a toast. Slow writes, delayed acknowledgments, failed refreshes and route changes were controlled separately. Time-zone cases include UTC, America/New_York, America/Los_Angeles and Asia/Kathmandu; the DST cases retain the original instant and distinguish the two occurrences of repeated wall time.

Foreman findings exercise the actual collector, state engine, planner and writer. Important recovery and ownership cases use complete CLI ticks against a durable local service, including writes that commit before an acknowledgment is lost. The CI concurrency cases use separate processes and deliberate adverse write orderings; serial, empty, normal-response and completed-recovery controls demonstrate the expected behavior. No successful local fixture interaction is presented as evidence about GitHub’s real service consistency.

Reader checks include visible text rectangles at 320 px and 200% app text, real PDF text extraction with canonically equivalent Hindi, original DOM offset/range controls, and compilation of an actual escaped-currency LaTeX download. Ordinary PDF search/keyboard behavior and V8 reader controls were exercised as positive controls.

## Patch and test status

All 57 findings have portable test files under tests/B-###/. Numbered patch presence and individual red/green commands are recorded in evidence/regression-manifest.json. Each suggested patch targets its exact pinned baseline. Several overlap and require the documented semantic composition; they are not a blindly applicable sequence.

The final composition of all 42 core suggestions passed **208 portable unit tests in 68 files**, **92 directly affected existing tests in 14 files**, and a forced TypeScript project build. The combined 15 control suggestions passed **214 named tests**. B-009’s two Chromium layout scenarios passed separately. An independent composition of the overlapping review/path changes also passed 44 tests in ten files. The earlier broad integration checkpoint through B-049 passed 138 portable tests in 48 unit files and 703 directly affected feature tests in 137 files. Exact logs and composition details are in evidence/baseline-and-combined/core-validation.md and the control composition note. Those sets overlap and are deliberately not summed.

B-033 has a **partial** suggested fix. Review Hub and Close Day receive bounded correct reads, but two confirmed consumers still require a backend contract extension: a full selected-range owner-civil checkpoint aggregate and a bounded arithmetic mean of qualifying review durations. Their failing tests are kept in unresolved-tests/B-033 and remain explicitly unresolved after applying the suggestion.

B-013 and B-049 use serialized registry updates in their suggestions. Local multi-process tests pass, but these suggestions assume ordered visible comment tickets. A hard-killed manual writer can require ticket cleanup, simultaneous initial creation can leave extra empty closed registry issues, and historical populated duplicates need separate reconciliation. B-037 also documents treatment of a full-e2e label stranded by the older ordering. See each validation-notes.md before integrating.

Some baseline control runs initially hit a browser download restriction, local Vite/auth fixture mismatch or worker-start contention. The environment was corrected and affected controls rerun without lowering product assertions. These are disclosed in coverage.md/not-bugs.md; no whole-repository green run is claimed.

## Complete findings index

| ID | Severity | Repository | Finding |
| --- | --- | --- | --- |
| [B-001](findings/B-001.md) | High | lemma-control | Transient closed-PR listing failure issues a duplicate builder order |
| [B-002](findings/B-002.md) | High | lemma | Affected-test selection omits all nested Reader end-to-end tests |
| [B-003](findings/B-003.md) | High | lemma-control | Foreman accepts a Ready comment that the merge gate rejects |
| [B-004](findings/B-004.md) | Medium | lemma | Escaped currency dollars produce an invalid LaTeX download |
| [B-005](findings/B-005.md) | High | lemma | Unchanged saved interval can gain an hour in a daylight-saving fold |
| [B-006](findings/B-006.md) | Medium | lemma | Quick-add can select a time in the past in a daylight-saving fold |
| [B-007](findings/B-007.md) | High | lemma | Calendar totals ignore timer-reconciled excluded time |
| [B-008](findings/B-008.md) | High | lemma-control | Foreman ignores open PRs and recent reverts beyond the first 100 results |
| [B-009](findings/B-009.md) | Medium | lemma | Reader layer controls are clipped and toolbar labels overlap at 200% text size |
| [B-010](findings/B-010.md) | High | lemma | Time-log editor changes owner-zone times into browser-zone instants |
| [B-011](findings/B-011.md) | High | lemma | Weekly time log miscounts boundary-spanning and overlapping sessions |
| [B-012](findings/B-012.md) | High | lemma-control | Superseded or incorrectly signed approvals leave tasks stuck merging |
| [B-013](findings/B-013.md) | High | lemma | Concurrent failure reports overwrite the signature registry and suppress an incident |
| [B-014](findings/B-014.md) | High | lemma-control | An uncertain POST is retried and creates duplicate runnable orders |
| [B-015](findings/B-015.md) | Critical | lemma | Successful save receipts discard newer accepted edits |
| [B-016](findings/B-016.md) | High | lemma-control | Edited Ready and approval comments strand tasks in merging |
| [B-017](findings/B-017.md) | High | lemma-control | Recovering after a failed state checkpoint duplicates or leaves stale reviewer orders |
| [B-018](findings/B-018.md) | High | lemma | Valid reviewer orders beyond rank 300 are rejected by the merge gate |
| [B-019](findings/B-019.md) | High | lemma | Late review actions overwrite or navigate away from a newly opened round |
| [B-020](findings/B-020.md) | Critical | lemma | A background Source Reader refresh closes the editor and discards unsaved text |
| [B-021](findings/B-021.md) | Critical | lemma | Moving a loose end erases the Close Day draft and tomorrow’s selected first task |
| [B-022](findings/B-022.md) | High | lemma | Label-based pickers save the wrong task, path, project or subject ID |
| [B-023](findings/B-023.md) | High | lemma | A partly completed Move all retries with stale versions and cannot finish |
| [B-024](findings/B-024.md) | High | lemma | Close Day overstates study time by ignoring day boundaries and excluded spans |
| [B-025](findings/B-025.md) | High | lemma-control | A pre-approved stacked PR skips taking main and fresh review after its base merges |
| [B-026](findings/B-026.md) | High | lemma-control | An active take-main continuation is closed and reissued on every sweep |
| [B-027](findings/B-027.md) | High | lemma | Changing the Close Day date can close the previous day’s plan |
| [B-028](findings/B-028.md) | High | lemma | Today and Goals lose saved distraction exclusions and overstate completed focus |
| [B-029](findings/B-029.md) | Medium | lemma | XML in a successful test’s log becomes a false CI failure and quarantine |
| [B-030](findings/B-030.md) | High | lemma-control | Stacked pre-review suppresses an unresolved Spec question and orders another reviewer |
| [B-031](findings/B-031.md) | High | lemma-control | Stacked chat prompts omit required rework and offer new work over the PR limit |
| [B-032](findings/B-032.md) | High | lemma-control | Missed-order retries ignore the current chat handoff |
| [B-033](findings/B-033.md) | High | lemma | Period statistics treat bounded live aggregates as empty raw history |
| [B-034](findings/B-034.md) | Medium | lemma | Reader search misses canonically equivalent Hindi text in selectable PDFs |
| [B-035](findings/B-035.md) | High | lemma-control | Incomplete or failed main-health reads reset the foreman stall timer |
| [B-036](findings/B-036.md) | High | lemma | Successful reruns on unchanged PR heads leave resolved shared incidents open |
| [B-037](findings/B-037.md) | High | lemma | The requested full E2E rerun can start before its label and strand the PR |
| [B-038](findings/B-038.md) | High | lemma | Round results ignore durable receipt identities and count answers from other rounds |
| [B-039](findings/B-039.md) | High | lemma | Progress omits saved study outside its chart window when evaluating custom goals |
| [B-040](findings/B-040.md) | High | lemma-control | A chat that finishes an older PR between sweeps is held for two hours before review |
| [B-041](findings/B-041.md) | High | lemma | Goal lists hide saved goals or misreport failed reads as empty |
| [B-042](findings/B-042.md) | Medium | lemma | Calendar Undo or a late suggestion acknowledgement replaces the selected day’s suggestions |
| [B-043](findings/B-043.md) | Medium | lemma-control | A dated completed bundle never releases a time gate through its member |
| [B-044](findings/B-044.md) | High | lemma | Changing an overnight block’s date can turn one hour into 73 hours |
| [B-045](findings/B-045.md) | Critical | lemma | A task version conflict silently discards the unsaved task edit in both layouts |
| [B-046](findings/B-046.md) | Medium | lemma | Calendar’s Hide until tomorrow leaves the overdue prompt visible on the same day |
| [B-047](findings/B-047.md) | High | lemma | Rescheduling a timed deadline or task silently converts it to an all-day date |
| [B-048](findings/B-048.md) | High | lemma | Time log exports the previous week's saved records under the newly selected week's filename |
| [B-049](findings/B-049.md) | High | lemma | Concurrent session-registry writes erase active chat registrations |
| [B-050](findings/B-050.md) | High | lemma | Progress freezes its focus subtotal and Practice shows stale owner-date badges |
| [B-051](findings/B-051.md) | High | lemma | Later practice makes Close Day forget earlier recorded practice |
| [B-052](findings/B-052.md) | High | lemma | Practice treats a successful write as failed when refreshing the list fails |
| [B-053](findings/B-053.md) | High | lemma | A tutor-note draft can be saved against a different card after navigation |
| [B-054](findings/B-054.md) | High | lemma | Review schedules the next attempt from question display instead of the answer |
| [B-055](findings/B-055.md) | High | lemma | A locked path checkpoint names an unrelated neighbor as its prerequisite |
| [B-056](findings/B-056.md) | High | lemma | Restored reviews reuse the old card version after Again or Undo |
| [B-057](findings/B-057.md) | Medium | lemma | Completed paths still forecast a finish at a future target date |

## What was not reached

The hunt does not cover production behavior, physical Android devices, backend/database implementation outside the selected src consumers, or the other repositories’ code. It is not a full long-duration heap/performance campaign, all-browser accessibility audit, multi-device offline-reconciliation matrix, or complete browser acceptance run for Money, OAuth, providers, Atlas, Tutor, exams and every Settings pane. Large PDFs, service-worker upgrades and real GitHub failure/consistency semantics remain limited. coverage.md lists the exact checked, partial and unreached areas.

Known open issues and documented limitations are separated from new findings. Passing controls and unconfirmed leads are in not-bugs.md. This avoids treating a documented limitation, harness error or plausible code smell as a new confirmed defect.

## Reproduction and handoff

Use README.md for setup and patch composition. Copy only a finding’s tests into a disposable clean checkout, run the recorded baseline command, then apply its optional patch and rerun the same command. The numbered finding and findings.csv carry the exact source line at the recorded SHA; do not substitute a moving main-line number.

Progress archives were refreshed throughout the investigation. Exact upload times and sizes are recorded in evidence/progress-history.json. A few updates exceeded the 15-minute target during local resource contention or patch integration; the longest recorded interval was about 17 minutes. The final archive is named lemma-bugs-B.zip and is intended for Control to file the findings.
