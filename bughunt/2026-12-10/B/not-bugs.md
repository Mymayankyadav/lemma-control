# Known issues, passing controls and unconfirmed leads

This file separates existing issues and intentional behavior from newly confirmed findings. None of the entries below contributes to the severity counts in REPORT.md.

## Existing or documented issues excluded as new findings

| Existing reference | Why it was excluded or distinguished |
| --- | --- |
| Core #2110 | Existing OS-L30 parser gaps. Reproducing the documented inputs would not be a new bug. |
| Core #2108 | Interactive-figure large-offset/tiny-step, missed-pole and drag/coincident-point cases already described by the issue and OS-L31. |
| Core #2107, #2100, #2087, #2086 | Documented Reader original-layer, search/navigation, PDF selection/attribution, position and reference-overlay defects. B-009 is separately measured large-text chrome clipping; B-034 uses a real canonically equivalent Hindi search token with offset controls. |
| Core #2101 | Existing planner/new-tab/exam/nested-anchor/answer cases. |
| Core #2092 | Existing long-selection truncation and read-along stop/Undo race. |
| Core #2106 | Broad visual/style umbrella. New layout findings require their own concrete geometry and usable-control evidence rather than a preference difference. |
| Core #2050 | Backend checkpoint-source Undo issue, outside this chat’s implementation scope. |
| Core #1750, #1748 | Known failed Calendar drag and failed deadline refresh. The reported new Calendar date-edit, suggestion receipt and Hide cases use different successful writes and observable paths. |
| Core #1760 | Known review-hub eligibility/quota issue. |
| Core #1876 | Existing stale/cancelled old-head S1 evidence. B-013 loses concurrent current observations; B-036 retains an incident after the same run/head succeeds on rerun. |
| Core #1921, #2069 | Existing migration gate/deploy and main incident/revert context. A refusal to delete already-applied migrations is intentional. |
| Core #2077 | Existing concurrent Money classification-version replacement issue documented by OS-F6/OS-L54. |
| Core #2078 and OS-L56 known gaps | Life authorization-revision revocation, archived Exam grants, interrupted no-service-worker navigation, active Money grants beyond the bounded snapshot, and named Money-grant search limitations already documented. |
| N239 | Known same-text/photo reply retirement, incoming Money chooser unmount and encoded-link/retry cases. |
| N165 historical fixes | Earlier ordinary-time subsecond preservation (#1414), Calendar drag DST (#1415), canonical Focus/Progress exclusions (#1421), and a following review round after the prior run ended (#1416) are already repaired. The new repeated-hour editor, new-block default, other effort projections and interleaved/paused exact-receipt cases were tested separately. |

The original issue bodies and URLs are retained in evidence/known-issues. A full refresh at 08:25:08 UTC (13:55:08 IST) found 71 open core bug issues, down from 76, and still zero control bug issues. Issues #2086, #2089, #2090, #2093 and #2094 had closed as completed; their bug labels remained. No issue was added, and all 71 shared titles and full bodies were unchanged. Both snapshots and the separately read closure metadata are preserved. Source notes are pinned by the same commit as the audited application. A candidate that merely reproduced one of these entries was not filed as new.

## Checked controls that behaved correctly

- Ordinary Reader navigation mounts visits under navigation identity. Reading progress enters the persistent queue before transport. A failed immediate request alone does not establish lost progress; 15 existing reader save/retry/session cases passed.
- Reader labels activate their intentionally hidden radio controls. A direct Playwright check call being intercepted on the hidden input was a test interaction error; label activation works. B-009 reports clipped/overlapping text, not a nonexistent click failure.
- With fonts loaded, normal-size Reader chrome fits the checked viewports. The enlarged-text failure survives loaded fonts and an independent browser measurement.
- Reader PDF find/native range checks pass for ordinary exact text and existing keyboard behavior. Canonically equivalent matching must preserve original UTF-16 offsets; the proposed B-034 regression includes split DOM runs, repeated words and emoji rather than testing only normalized strings.
- Time-log edits on unambiguous days retain the original instants and subminute precision. The DST fold bug needs the repeated local clock occurrence; a title-only edit of an existing Calendar block already preserves endpoints.
- Canonical effective-interval Focus/Progress accounting correctly unions overlaps and removes saved exclusions. The reported errors are in other projections or in omitted projection fields, not a claim that the canonical routine itself is broken.
- Ordinary task saves persist before closing. A transient task-write failure preserves the editor draft and can be retried; B-045 isolates the stale-version rejection path. The remote writer’s committed task fields remain intact.
- An unchanged Source Reader refresh preserves a draft, and a changed refresh outside edit mode correctly updates displayed saved text. B-020 needs an active dirty edit and a changed background response.
- Close Day bulk moves recover when the first write fails before any item commits. B-023 requires partial success followed by a later error and retry with stale revisions.
- Same-day/same-page async controls complete normally. Tests that leave a round entirely, stay in the original view, or wait for a newly selected date’s data distinguish the actual stale-receipt conditions.
- The opt-in wide LibrarySplit remounts the selected Card detail and prevents the cross-card note association in B-053. The default wide layout and narrow layout both retain the affected component. The split control does not make the default wide path safe.
- An adjacent unfinished checkpoint really can be the next checkpoint’s prerequisite. B-055 uses the authoritative stored parent graph and passing adjacent-parent controls to separate that valid explanation from a positional guess on a branching path.
- Foreman merging while checks are pending is intentional and already tested. A merging label alone is not a finding; reported mismatches show why no valid merge or corrective order can follow.
- Manual done overrides and the updated stack-depth setting are intentional. The latest current instructions take precedence over older one-level descriptions in SPEC. A timed dependency without a completion date correctly keeps waiting.
- Bundle members inherit completion from an actual remembered merged bundle; ordinary member dependencies work. B-043 isolates a valid manually dated bundle completion with a delayed member need.
- Uninterrupted main failure produces a single alert; a genuine green recovery followed by a new failure correctly begins another episode. B-035 isolates incomplete or unavailable reads being mistaken for recovery.
- Non-idempotent POSTs are not blindly retried by the core JavaScript gh.mjs helper. B-014 concerns the separate foreman Python client.
- Core merge calls supply the checked PR head SHA to the merge API, so a branch change is not silently substituted in the reviewed calls. Ruleset refusals remain refusals; no bypass was used or proposed.
- Main batching intentionally counts queued/running/completed noncancelled full runs and may wait below the merge/time thresholds. Dispatch on main can cover a newer descendant after the initial read; that observation alone does not prove a missed test or wrong merge.
- The deploy-incident policy intentionally uses the latest relevant completed deployment behavior documented in CURRENT.md. A considered no-op deployment case was not filed as a new bug.
- Automatic reverts stop when the culprit range touches deployed migrations, when a revert would conflict, or when the failing head itself is a revert. A green descendant can leave no older range to revert; that alone is protective behavior, not wrong-PR selection.

## Harness observations, not application defects

The initial browser download endpoint returned HTTP 403. Local Chromium 158 was supplied separately and the reported browser cases then ran against loopback services. Initial shared-dependency Vite denial and missing-font responses were corrected in the disposable harness, without changing product source or lowering assertions. Cold reader boot timeouts were rerun using a warmed local fixture server; three PDF/keyboard controls and twelve V8 reader cases passed. One large concurrent unit run had worker-start resource errors; affected tests were rerun with one worker. Later combined runs exposed asynchronous fixture-readiness gaps and a one-second wait deadline in a positive control. Those waits were corrected, the affected fixtures were rechecked against their pinned baseline failures and individual patches, and the final combined run passed all 208 tests. These initial harness failures are not counted as product bugs.

## Unconfirmed leads / limits, not filed findings

- **Unconfirmed operational impact:** the revert helper can match a parent item ID against a child heading with the same prefix. A direct function probe reproduces that string-level mistake. We did not establish a permitted ordinary split/revert history that leaves the necessary ambiguous NEXT.md layout after the Git reversions. Deeper new sub-items are expressly disallowed by the current scope gate. This is excluded from the filed count and is not evidence that the CLI reverted the wrong commit. The probe output is preserved in evidence/unconfirmed.
- A general Reader memory-leak suspicion was not confirmed. Source inspection found disposal/cancellation guards; no long-running heap profile was completed. This does not establish absence of leaks on every rendering path.
- More complicated revert-history and simultaneous remote main-ref scenarios were reviewed but did not yield a confirmed wrong-PR revert. Live GitHub consistency and scheduling were outside this local audit.
- Full offline reconciliation, browser service-worker upgrades, very large PDFs, physical-device focus/keyboard behavior and every external-provider integration remain unverified. They are coverage limits, not passing results.

Where a concrete suspicion could not be confirmed, it remains explicitly Unconfirmed here and is excluded from the confirmed findings count.
