# Coverage

This audit targets the two pinned snapshots listed in REPORT.md. It combines source review, repository instructions and current notes, synthetic application fixtures, local browser runs, and isolated foreman/CI executions. “Checked” describes the named paths and scenarios; it does not mean that every line or possible interleaving in that area was exercised.

## Checked with executable evidence

| Area | What was exercised | Findings / evidence |
| --- | --- | --- |
| Review actions and navigation | Actual mounted review rounds; delayed grade, retry, Skip, Leave and Resume; switching rounds; leaving the Review hub or results while Start/Review more is pending; delayed Card Review now admission | B-019; independent router and durable-run fixtures |
| Review scheduling | Actual FSRS next-state persistence after delayed Again/Good answers, study-day rollover, current and legacy paths, restored queues and immutable retry payloads | B-054 |
| Restored review queues | Supported rollback route from a cold entry; three versioned items read through the real live adapter against synthetic storage; Again requeue, Undo and Results Go over the missed; subsequent stale-version submissions versus normal distinct-card completion, an unversioned queue matching the reminder RPC shape, and a competing version change in the local fixture | B-056 |
| Review statistics and history | Live-shaped aggregate response through the actual adapter; raw-data and empty controls; interleaved and paused saved runs; exact receipt identities; review count, recall and duration | B-033, B-038. Two B-033 backend-contract consumers remain unfixed by the optional patch. |
| Time-log intervals | Owner versus device zone; repeated DST hour; unchanged reflection edits; intervals crossing week/day boundaries; overlaps; excluded timer spans; V6 and V7 entry paths | B-005, B-010, B-011; actual DemoStudyApi saved records |
| Time-log export | Actual CSV Blob creation and filenames while a new week is loading or has failed; reverse navigation and a Los Angeles owner with a UTC device; V6 failure behavior | B-048 |
| Calendar creation and edits | DST folds and spring gaps; explicit repeated-hour slot; saved exclusions; overnight date changes across month and zone boundaries; duplicate association names and sentinel labels | B-006, B-007, B-022, B-044 |
| Calendar suggestions and overdue actions | Single and bulk delayed receipts; Undo before/after a date change; actual calendar persistence; day-scoped Hide until tomorrow; explicit triage link; timed deadline reschedule and Undo | B-042, B-046, B-047 |
| Day plans and Close Day | Current and rollback layouts; draft retention through unrelated writes; duplicate task labels; partial bulk success and stale revision retry; effective focus; route changes and delayed close receipt/timer; timed task moves; historical practice events | B-021–B-024, B-027, B-047, B-051 |
| Forms and conflict handling | Pending proposal, task, practice and tutor-note writes; Source Reader background refresh; task stale-version rejection against a second writer; transient transport failures; normal success controls | B-015, B-020, B-045 |
| Card note association and mutation outcomes | Retained card routes at narrow and default wide layouts versus the opt-in keyed desktop split; actual saved tutor-note ownership; acknowledged Practice writes followed by failed list refresh; Void advancing the topic version while Manage retains a stale one | B-052, B-053 |
| Today, Progress and goals | Effective focus in projections, complete goal-specific date windows, boundary-spanning goal effort, pagination in Progress and supported V7 Settings, unavailable goal reads, owner-day transitions, Card due actions and Week elapsed-time totals after Retry | B-028, B-039, B-041, B-050 |
| Project prerequisites | Real stored branching graphs; nonadjacent and later-in-display unmet parents; adjacent-parent and demonstrated-parent controls; rendered blocker explanation | B-055 |
| Completed-path forecasts | Actual Today and Project views with fully completed paths; future, past and absent targets; unfinished and empty-plan controls | B-057 |
| Practice | Owner-day labels, foreground/refetch across midnight, UTC versus civil practice date, legacy device-zone input, historical per-day distinct-topic counts with later and voided events | B-050, B-051 |
| Reader layout and text | Local Chromium at 320/360/390/1180 CSS pixels; normal and 200% app text; loaded fonts; visible text rectangles; Hindi canonical-equivalent search; original UTF-16 range mapping; actual PDF text extraction; escaped currency in LaTeX download | B-004, B-009, B-034 |
| Reader ordinary controls | Existing progress retry and session tests; entry integration; warmed PDF find/keyboard cases; 12 V8 Reader toolbar, Ask, returned-answer, Contents, Marks, find and legacy redirect cases | Logs in evidence/baseline-and-combined. These controls are not findings. |
| Foreman inventory and failure recovery | Open/closed PR pagination; partial read outages; recent reverts; durable order recovery after failed checkpoint; uncertain POST acknowledgments; actual collect/compute/plan/apply and complete CLI ticks | B-001, B-008, B-014, B-017 |
| Foreman signal interpretation | Ready grammar; edited positive signals; approval signature and supersession; comparison against the actual core merge gate; current-head and authentic reviewer controls | B-003, B-012, B-016, B-018 |
| Foreman queues, stacks and ownership | Base merge after prereview; take-main order lifetime; unanswered specification question; manual prompts, full-repository limits, persistent crew and temporary chat claims; between-poll completion; dated bundle dependencies | B-025, B-026, B-030–B-032, B-040, B-043 |
| Foreman main health | Missing configured workflow beyond first 100 results; API-unavailable observations; timer/alert continuity; true recovery; pending and unrelated workflow controls | B-035 |
| CI selection and signatures | Recursive E2E inventory and actual Playwright discovery; real successful JUnit output containing XML-like stdout; calibration/incident implications | B-002, B-029 |
| CI incidents and shared state | Separate local CLI writers, deterministic stale-write interleavings, same-head successful reruns, partial failures, missing/unknown run checks, pagination, bootstrap and abandoned-ticket controls | B-013, B-036 |
| CI full-suite dispatch | Actual approve and e2e-plan CLIs under fast and queued worker orderings, denied dispatch and retry, v4 signals, merge after all required shard results | B-037 |
| CI chat-session registry | Separate ordinary writers and successful acknowledgments, serial controls, simultaneous first use, repeated sweep snapshots and reversed timestamps | B-049 |

## Read and partly exercised

The complete required documentation corpus was read: lemma AGENTS.md and CURRENT.md, all 375 text files and 13 PNGs in docs/current, and lemma-control RULES.md and foreman/SPEC.md. The file-level hash and reader ledger is in evidence/document-review.json. Open bug issues were checked for known overlaps; the initial snapshot contains 76 core and zero control issues. The full refresh at 08:25:08 UTC (13:55:08 IST) found 71 core and zero control issues. All five removed issues were separately verified closed, no issue was added, and all 71 shared titles and bodies were byte-identical. Both snapshots and their delta are preserved.

The board files were loaded through the actual YAML/configuration and bundle expansion functions. Scope generation, dependency priority, manual completion, bundle inheritance, timed needs and task rendering received targeted review. We did not exhaustively generate every possible graph of cyclic or invalid board input.

All scripts/ci modules were included in the source search and review. Head-pinned merge calls, main batching, migration-protected reverts, bookkeeping conflict resolution, check selection, session handling and deployment incident handling received targeted inspection and existing affected-test coverage. The confirmed cases use local synthetic API responses. There was no full GitHub Actions runner or live GitHub consistency test.

Reader progress and retry persistence were checked through existing local suites and source identity/disposal guards. Browser checks covered the named reader interactions and fixtures. Long-duration heap profiling, every possible PDF producer, very large scanned/OCR books, cross-device reader synchronization and every screen-reader/browser pairing were not covered comprehensively.

The core src tree was searched for repeated faulty patterns after each discovery. This expanded several findings across supported current and rollback layouts and across related consumers. Broad existing study tests were also run. The first broad invocation exited nonzero because nine Calendar cases inherited an unintended local-auth configuration and one planner worker failed to start; the isolated standard-environment rerun passed those nine Calendar and 28 planner tests. These are harness/resource observations, not counted product bugs. Existing focused results and the final combined-patch results are reported separately; no whole-repository clean test run is claimed.

## Not reached or deliberately outside scope

- No production database, deployed Lemma app, real user account, phone, or production calendar/mail/provider was contacted by the reproductions. LiveAdapter tests use local synthetic responses, and durable demo APIs use synthetic records.
- Physical Android behavior, lemma-android and lemma-browser implementation, native bridges under real device lifecycle pressure, KVM/device tests and backend/database correctness belong to the other hunts. Only those repositories’ main SHAs were recorded here.
- Offline/reconnect coverage is targeted. It includes delayed/rejected writes, version conflicts, retry queues and retained local drafts; it is not a full multi-tab or multi-device conflict campaign for every feature.
- We did not run full end-to-end suites for Money, OAuth, device permissions, provider integration, Gmail, sign-in/out, data deletion, all Settings panes, handwriting, Atlas, Tutor and exams. Relevant source contracts/current notes were read; this must not be interpreted as browser acceptance for those entire features.
- Public assets, index.html and vite.config.ts were reviewed where they affect boot, local fonts, layout, testing and routing. There was no complete asset-by-asset visual audit, PWA installation/update test across browser engines, or offline service-worker upgrade matrix.
- No sustained performance or memory benchmark was used to establish huge-input limits. The targeted Hindi PDF fixture, real text extraction, original-offset checks and text-size geometry do not establish performance for gigabyte documents.
- The optional distributed-registry patches were tested against a deterministic local REST service. GitHub’s real visibility, concurrent write and abandoned-job semantics remain deployment assumptions. Their validation notes describe manual-ticket cleanup and duplicate-bootstrap limits.
- Two B-033 subcases still need bounded backend aggregation contracts: full selected-range owner-civil checkpoint bins and an arithmetic duration mean. Their exact failing regressions remain in unresolved-tests/B-033 and are not represented as fixed.

## Interpreting the evidence

Every filed finding has an executable baseline failure or exact mounted/CLI reproduction, an independently checked adverse case, and relevant passing controls. A successful local patch test demonstrates the tested suggestion, not that a production fix has been deployed. Per-finding logs and regression-manifest.json give exact commands and counts without adding overlapping suites into a misleading total.
